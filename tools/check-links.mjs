#!/usr/bin/env node
// Checks every internal link of the built site (default folder: dist/).
//   node tools/check-links.mjs [dist-folder]
// - href/src/srcset/content URLs that point into the site (relative, root-relative under the site's base path, or absolute
//   under SITE_URL) must resolve to a file in the folder; "/dir/" and "/dir" resolve to dir/index.html;
// - "#fragment" targets must exist as an id in the target page;
// - sitemap.xml locations and the Open Graph image must resolve;
// - external links (http/https elsewhere) are only listed by host, never fetched.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const SITE_URL = (process.env.SITE_URL || 'https://chaoyue0307.github.io/alzheimers-solutions').replace(/\/$/, '');
const BASE = new URL(SITE_URL).pathname.replace(/\/$/, '');
if (!fs.existsSync(DIST)) { console.error('no such folder: ' + DIST); process.exit(2); }

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(DIST);
const htmls = files.filter((f) => f.endsWith('.html'));
const idsOf = new Map();
const getIds = (f) => {
  if (!idsOf.has(f)) {
    const s = fs.readFileSync(f, 'utf8');
    idsOf.set(f, new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsOf.get(f);
};

const resolveToFile = (urlPath) => {
  // urlPath: path below the site root, decoded, no query/fragment, starts with "/"
  let p = path.join(DIST, urlPath);
  if (!p.startsWith(DIST)) return null;
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  if (fs.existsSync(p) && fs.statSync(p).isDirectory() && fs.existsSync(path.join(p, 'index.html'))) return path.join(p, 'index.html');
  return null;
};

let checked = 0;
const problems = [];
const external = new Map();
const rel = (f) => path.relative(DIST, f);

const check = (fromFile, raw, kind) => {
  const url = raw.trim();
  if (!url || /^(mailto:|tel:|javascript:|data:)/i.test(url)) return;
  let u;
  try { u = new URL(url, 'https://site.invalid' + BASE + '/' + path.relative(DIST, path.dirname(fromFile)).split(path.sep).join('/') + '/'); } catch { problems.push(`${rel(fromFile)}: malformed ${kind} "${raw}"`); return; }
  let inSite = false, pathname = u.pathname;
  if (u.origin === 'https://site.invalid') inSite = true;
  else if (u.origin + (BASE || '') === SITE_URL || (SITE_URL.startsWith(u.origin) && (u.pathname === BASE || u.pathname.startsWith(BASE + '/')))) inSite = true;
  else { external.set(u.host, (external.get(u.host) || 0) + 1); return; }
  checked++;
  if (BASE && !(pathname === BASE || pathname.startsWith(BASE + '/'))) { problems.push(`${rel(fromFile)}: ${kind} "${raw}" is outside the site base path ${BASE}`); return; }
  const sub = decodeURIComponent(pathname.slice(BASE.length) || '/');
  const target = resolveToFile(sub);
  if (!target) { problems.push(`${rel(fromFile)}: ${kind} "${raw}" -> ${sub} does not exist`); return; }
  if (u.hash && u.hash.length > 1 && target.endsWith('.html')) {
    const id = decodeURIComponent(u.hash.slice(1));
    if (!getIds(target).has(id)) problems.push(`${rel(fromFile)}: ${kind} "${raw}" -> #${id} not found in ${rel(target)}`);
  }
};

for (const f of htmls) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/\s(?:href|src)="([^"]*)"/g)) check(f, m[1].replace(/&amp;/g, '&'), 'link');
  for (const m of s.matchAll(/\ssrcset="([^"]*)"/g)) for (const part of m[1].split(',')) check(f, part.trim().split(/\s+/)[0], 'srcset');
  for (const m of s.matchAll(/<meta[^>]+(?:property|name)="(?:og:image|og:url|twitter:image)"[^>]+content="([^"]*)"/g)) check(f, m[1], 'meta');
  for (const m of s.matchAll(/<link[^>]+rel="(?:canonical|alternate)"[^>]+href="([^"]*)"/g)) check(f, m[1], 'link rel');
}
const sm = path.join(DIST, 'sitemap.xml');
if (fs.existsSync(sm)) for (const m of fs.readFileSync(sm, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) check(sm, m[1], 'sitemap');

console.log(`${htmls.length} pages, ${checked} internal links checked, ${[...external.values()].reduce((a, b) => a + b, 0)} external links not fetched (${external.size} hosts: ${[...external.keys()].sort().join(', ') || 'none'})`);
if (problems.length) {
  console.log(`${problems.length} problem(s):`);
  for (const p of [...new Set(problems)].slice(0, 80)) console.log('  FAIL: ' + p);
  process.exit(1);
}
console.log('no broken internal links');
