#!/usr/bin/env node
// Static site builder. No dependencies. Usage: node tools/build.mjs
// Reads guide/chapters.json, guide/<chapter>/<lang>.md, site/i18n/<lang>.json, site/ladder.json and data/, and writes dist/.
// Environment: SITE_URL (public address of the site, no trailing slash), REPO_URL (address of the repository).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, render, inline, esc, plain } from './md.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SITE_URL = (process.env.SITE_URL || 'https://chaoyue0307.github.io/alzheimers-solutions').replace(/\/$/, '');
const REPO_URL = (process.env.REPO_URL || 'https://github.com/ChaoYue0307/alzheimers-solutions').replace(/\/$/, '');
const ORDER = ['zh-CN', 'en', 'ja', 'ko', 'de', 'fr', 'es', 'ru', 'pt-BR', 'hi'];
// Data files offered for download on the home page; each needs a description under data.files in every i18n file.
const DATA_FILES = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/manifest.json'), 'utf8')).files;

const read = (p) => fs.readFileSync(p, 'utf8');
const write = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const kb = (n) => (n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');

// ---------- load the guide and the languages ----------
const GUIDE = JSON.parse(read(path.join(ROOT, 'guide/chapters.json')));
const PARTS = GUIDE.parts, CHAPTERS = GUIDE.chapters;
const chFile = (l, slug) => path.join(ROOT, 'guide', slug, l + '.md');
const has = (l, slug) => fs.existsSync(chFile(l, slug));
const ONLY = process.env.LANGS ? process.env.LANGS.split(',') : null; // development: LANGS=zh-CN,en node tools/build.mjs
const langs = ORDER.filter((l) => (!ONLY || ONLY.includes(l)) && fs.existsSync(path.join(ROOT, 'site/i18n', l + '.json')) && CHAPTERS.some((c) => has(l, c.slug)));
if (!langs.length) throw new Error('No language has both an interface file (site/i18n/<lang>.json) and at least one chapter (guide/<chapter>/<lang>.md)');
const T = Object.fromEntries(langs.map((l) => [l, JSON.parse(read(path.join(ROOT, 'site/i18n', l + '.json')))]));
const ladder = JSON.parse(read(path.join(ROOT, 'site/ladder.json'))).items;
const css = read(path.join(ROOT, 'site/assets/site.css'));
const js = read(path.join(ROOT, 'site/assets/site.js'));
const warnings = [];

fs.rmSync(DIST, { recursive: true, force: true });

// ---------- helpers ----------
function headingIds(tokens) {
  // stable ids across languages: s{n} for the n-th h2 (0-based), s{n}-{m} for h3
  let n = -1, m = 0;
  const map = new Map();
  for (const tk of tokens) {
    if (tk.t !== 'h') continue;
    if (tk.level === 2) { n++; m = 0; map.set(tk, `s${n}`); }
    else if (tk.level === 3) { m++; map.set(tk, `s${Math.max(n, 0)}-${m}`); }
  }
  return map;
}

const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23101e2b'/%3E%3Cpath d='M7 24h18M7 18h18M7 12h18' stroke='%236aabf1' stroke-width='2.5' stroke-linecap='round'/%3E%3Cpath d='M7 6h18' stroke='%23fff' stroke-width='2.5' stroke-linecap='round' stroke-dasharray='2 4'/%3E%3C/svg%3E";

// pagePath is the path below the language folder: '' for the home page, '<chapter>/' for a chapter.
// If a language has no such chapter, its switcher link goes to that language's home page.
function langSwitcher(cur, rel, slug) {
  return `<nav class="langs" aria-label="${esc(T[cur].nav.languages)}"><ul>` + langs.map((l) => {
    const href = `${rel}${l}/${slug && has(l, slug) ? slug + '/' : ''}`;
    return `<li><a href="${href}" lang="${l}" hreflang="${l}"${l === cur ? ' aria-current="true"' : ''}>${esc(T[l].native)}</a></li>`;
  }).join('') + `</ul></nav>`;
}

function head(l, title, desc, rel, slug, type) {
  const pagePath = slug ? slug + '/' : '';
  const pageLangs = langs.filter((x) => !slug || has(x, slug));
  const alts = pageLangs.map((x) => `<link rel="alternate" hreflang="${x}" href="${SITE_URL}/${x}/${pagePath}">`).join('\n') +
    `\n<link rel="alternate" hreflang="x-default" href="${SITE_URL}/">`;
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${FAVICON}">
<link rel="canonical" href="${SITE_URL}/${l}/${pagePath}">
${alts}
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="${l.replace('-', '_')}">
<meta property="og:image" content="${SITE_URL}/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${rel}assets/site.css">
<script src="${rel}assets/site.js" defer></script>
</head>`;
}

function topbar(l, rel, active, slug) {
  const t = T[l];
  const base = `${rel}${l}/`;
  return `<a class="skip" href="#main">${esc(t.nav.skip)}</a>
<header class="top">
  <div class="wrap top-row">
    <a class="brand" href="${base}">${esc(t.site.short)}</a>
    <nav class="main-nav" aria-label="Main">
      <a href="${base}"${active === 'home' ? ' aria-current="page"' : ''}>${esc(t.nav.overview)}</a>
      <a href="${base}#guide"${active === 'chapter' ? ' aria-current="page"' : ''}>${esc(t.nav.chapters)}</a>
      <a href="${base}#data">${esc(t.nav.data)}</a>
      <a href="${REPO_URL}">${esc(t.nav.source)}</a>
    </nav>
  </div>
  <div class="wrap">${langSwitcher(l, rel, slug)}</div>
</header>
<aside class="notice" role="note"><div class="wrap"><span class="notice-mark" aria-hidden="true">!</span><p>${esc(t.banner)}</p></div></aside>`;
}

function footer(l) {
  const t = T[l];
  return `<footer class="foot"><div class="wrap"><p>${esc(t.footer.version)}</p><p>${esc(t.footer.license)} ${esc(t.footer.disclaimer)}</p><p><a href="${REPO_URL}">${REPO_URL.replace('https://', '')}</a></p></div></footer>`;
}

const chInfo = (l, slug) => {
  const info = T[l].chapters?.list?.[slug];
  if (!info) throw new Error(`missing chapters.list.${slug} in site/i18n/${l}.json`);
  return info;
};

// ---------- ladder (semantic HTML, no images); shown on the chapter that has the "ladder" feature ----------
function ladderHtml(l) {
  const t = T[l], lt = t.ladder;
  const rungs = [];
  for (let r = 10; r >= 1; r--) {
    const items = ladder.filter((i) => i.rung === r).sort((a, b) => a.tier - b.tier);
    const unreached = r >= 8 && !items.length;
    const chips = items.map((i) => {
      const name = lt.names[i.id];
      if (!name) throw new Error(`missing ladder name "${i.id}" in ${l}`);
      return `<li class="chip t${i.tier}"><span class="mark" aria-hidden="true"></span><span class="nm">${esc(name)}</span>${i.label ? `<span class="rng">${esc(i.label)}</span>` : ''}</li>`;
    }).join('');
    const body = unreached
      ? `<p class="none">${r === 9 ? esc(lt.empty) : '<span class="sr">' + esc(lt.empty) + '</span>'}</p>`
      : chips ? `<ul class="chips">${chips}</ul>` : '';
    rungs.push(`<li class="rung${unreached ? ' unreached' : ''}${items.length ? ' has' : ''}" value="${r}"><span class="num" aria-label="${esc(lt.col_score)} ${r}">${r}</span>${body}</li>`);
  }
  const rows = [...ladder].sort((a, b) => b.rung - a.rung || a.tier - b.tier).map((i) =>
    `<tr><td>${esc(lt.names[i.id])}</td><td>${esc(i.label || String(i.rung))}</td><td>${esc(lt.tiers[i.tier])}</td></tr>`).join('');
  return `<section class="ladder" aria-labelledby="ladder-h">
  <h2 id="ladder-h">${esc(lt.title)}</h2>
  <p class="intro">${esc(lt.intro)}</p>
  <ol class="rungs" reversed>${rungs.join('')}</ol>
  <ul class="legend" aria-label="${esc(lt.col_group)}">${[1, 2, 3].map((n) => `<li><span class="mark t${n}" aria-hidden="true"></span>${esc(lt.tiers[n])}</li>`).join('')}</ul>
  <p class="caption">${esc(lt.caption)}</p>
  <p class="caption">${esc(lt.refuted)}</p>
  <details class="as-table"><summary>${esc(lt.table_toggle)}</summary>
    <div class="table-wrap" tabindex="0" role="region" aria-label="${esc(lt.title)}"><table><thead><tr><th scope="col">${esc(lt.col_candidate)}</th><th scope="col">${esc(lt.col_score)}</th><th scope="col">${esc(lt.col_group)}</th></tr></thead><tbody>${rows}</tbody></table></div>
  </details>
</section>`;
}

// ---------- home page blocks ----------
function startHtml(l) {
  const s = T[l].start;
  if (!s) return '';
  const li = (slug) => has(l, slug) ? `<li><a href="${slug}/">${esc(chInfo(l, slug).title)}</a></li>` : `<li class="soon">${esc(chInfo(l, slug).title)}</li>`;
  return `<section class="start" id="start" aria-labelledby="start-h"><h2 id="start-h">${esc(s.h2)}</h2>
<p class="intro">${esc(s.intro)}</p>
<ul class="who">${s.items.map((it) => `<li><p class="q">${esc(it.q)}</p><ul class="go">${it.chapters.map(li).join('')}</ul></li>`).join('')}</ul>
</section>`;
}

function chaptersHtml(l) {
  const c = T[l].chapters;
  const parts = PARTS.map((p) => ({ p, items: CHAPTERS.filter((ch) => ch.part === p) })).filter((x) => x.items.length);
  return `<section class="guide" id="guide" aria-labelledby="guide-h"><h2 id="guide-h">${esc(c.h2)}</h2>
<p class="intro">${esc(c.intro)}</p>
${parts.map(({ p, items }) => {
    if (!c.parts[p]) throw new Error(`missing chapters.parts.${p} in site/i18n/${l}.json`);
    return `<div class="part"><h3>${esc(c.parts[p])}</h3><ul class="chlist">${items.map((ch) => {
      const info = chInfo(l, ch.slug);
      return has(l, ch.slug)
        ? `<li class="ch"><a class="ch-title" href="${ch.slug}/">${esc(info.title)}</a><span class="ch-blurb">${esc(info.blurb)}</span></li>`
        : `<li class="ch soon"><span class="ch-title">${esc(info.title)}</span><span class="ch-blurb">${esc(info.blurb)}</span><span class="ch-status">${esc(c.soon)}</span></li>`;
    }).join('')}</ul></div>`;
  }).join('\n')}
</section>`;
}

function bottomHtml(l) {
  const b = T[l].bottom;
  if (!b) return '';
  return `<section class="bottom" id="bottom" aria-labelledby="bottom-h"><h2 id="bottom-h">${esc(b.h2)}</h2>
${b.intro ? `<p class="intro">${esc(b.intro)}</p>` : ''}
<ol>${b.items.map((x) => `<li>${inline(x)}</li>`).join('')}</ol>
</section>`;
}

// ---------- pages ----------
const bodiesSeen = {};
for (const l of langs) {
  const t = T[l];

  // ---- home
  const dataRows = DATA_FILES.map((f) => {
    const size = fs.statSync(path.join(ROOT, 'data', f)).size;
    if (!t.data.files[f]) throw new Error(`missing data.files["${f}"] in site/i18n/${l}.json`);
    return `<tr><td><a href="../data/${f}" download>${esc(f)}</a><span class="size">${kb(size)}</span></td><td>${esc(t.data.files[f])}</td></tr>`;
  }).join('');
  const home = `${head(l, t.site.title, t.site.description, '../', '', 'website')}
<body class="home">
${topbar(l, '../', 'home', '')}
<main id="main">
<section class="hero"><div class="wrap">
  <h1>${esc(t.hero.h1)}</h1>
  <p class="lede">${esc(t.hero.lede)}</p>
  <p class="actions"><a class="btn primary" href="#guide">${esc(t.hero.cta_chapters)}</a><a class="btn" href="#data">${esc(t.hero.cta_data)}</a></p>
</div></section>
<div class="wrap prose-block">
${startHtml(l)}
${chaptersHtml(l)}
${bottomHtml(l)}
<section class="data" id="data" aria-labelledby="data-h"><h2 id="data-h">${esc(t.data.h2)}</h2>
<p>${esc(t.data.p)}</p>
<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(t.data.h2)}"><table><thead><tr><th scope="col">${esc(t.data.col_file)}</th><th scope="col">${esc(t.data.col_what)}</th></tr></thead><tbody>${dataRows}</tbody></table></div>
</section>

<section class="method" aria-labelledby="method-h"><h2 id="method-h">${esc(t.method.h2)}</h2>
${t.method.intro ? `<p>${esc(t.method.intro)}</p>` : ''}
<ol class="steps">${t.method.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
<h3>${esc(t.method.limits_h3)}</h3>
<ul>${t.method.limits.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
</section>

<section class="open" aria-labelledby="open-h"><h2 id="open-h">${esc(t.open.h2)}</h2>
<p>${esc(t.open.p)}</p>
<p class="actions"><a class="btn primary" href="${REPO_URL}/issues">${esc(t.open.issues)}</a><a class="btn" href="${REPO_URL}">${esc(t.open.repo)}</a></p>
</section>
</div>
</main>
${footer(l)}
</body></html>`;
  write(path.join(DIST, l, 'index.html'), home);

  // ---- chapters
  const avail = CHAPTERS.filter((c) => has(l, c.slug));
  for (const ch of avail) {
    const md = read(chFile(l, ch.slug));
    const tokens = parse(md);
    const h1 = tokens.find((x) => x.t === 'h' && x.level === 1);
    if (!h1) throw new Error(`guide/${ch.slug}/${l}.md has no level-1 heading`);
    const title = plain(h1.text);
    if (title !== chInfo(l, ch.slug).title) warnings.push(`title of guide/${ch.slug}/${l}.md ("${title}") differs from chapters.list.${ch.slug}.title ("${chInfo(l, ch.slug).title}")`);
    const ids = headingIds(tokens);
    const opts = { headingId: (tk) => ids.get(tk) || null };
    const toc = tokens.filter((x) => x.t === 'h' && (x.level === 2 || x.level === 3)).map((x) =>
      `<li class="l${x.level}"><a href="#${ids.get(x)}">${inline(plain(x.text))}</a></li>`).join('');
    const idx = avail.indexOf(ch);
    const prev = avail[idx - 1], next = avail[idx + 1];
    const note = l === 'zh-CN' ? t.chapter.original_note : t.chapter.translated_note;
    const bodyTokens = tokens.filter((x) => !(x.t === 'h' && x.level === 1));
    const all = `<details class="allch" open><summary>${esc(t.chapter.all)}</summary><ol>${CHAPTERS.map((c) => has(l, c.slug)
      ? `<li><a href="../${c.slug}/"${c.slug === ch.slug ? ' aria-current="page"' : ''}>${esc(chInfo(l, c.slug).title)}</a></li>`
      : `<li class="soon">${esc(chInfo(l, c.slug).title)}</li>`).join('')}</ol></details>`;
    const pn = (prev || next) ? `<nav class="pn" aria-label="${esc(t.chapter.all)}">${prev ? `<a class="prev" href="../${prev.slug}/" rel="prev"><span>${esc(t.chapter.prev)}</span>${esc(chInfo(l, prev.slug).title)}</a>` : '<span></span>'}${next ? `<a class="next" href="../${next.slug}/" rel="next"><span>${esc(t.chapter.next)}</span>${esc(chInfo(l, next.slug).title)}</a>` : '<span></span>'}</nav>` : '';
    const page = `${head(l, `${title} | ${t.site.short}`, chInfo(l, ch.slug).blurb, '../../', ch.slug, 'article')}
<body class="chapter" data-chapter="${ch.slug}">
${topbar(l, '../../', 'chapter', ch.slug)}
<main id="main" class="wrap rep-grid">
  <nav class="toc" aria-label="${esc(t.chapter.toc)}">${all}<details open><summary>${esc(t.chapter.toc)}</summary><ol>${toc}</ol></details></nav>
  <article class="prose">
    <p class="crumb"><a href="../#guide">${esc(t.chapter.home)}</a></p>
    <h1>${inline(title)}</h1>
    <p class="note">${esc(note)}</p>
    ${(ch.features || []).includes('ladder') ? ladderHtml(l) : ''}
    ${render(bodyTokens, opts)}
    ${pn}
    <p class="totop"><a href="#main">${esc(t.chapter.top)}</a> · <a href="../../guide/${ch.slug}/${l}.md">${esc(t.chapter.source_md)}</a></p>
  </article>
</main>
${footer(l)}
</body></html>`;
    write(path.join(DIST, l, ch.slug, 'index.html'), page);
    write(path.join(DIST, 'guide', ch.slug, l + '.md'), md);
    (bodiesSeen[ch.slug] ||= []).push(l);
  }
}
for (const c of CHAPTERS) if (!bodiesSeen[c.slug]) warnings.push(`chapter "${c.slug}" has no text in any language yet (shown as "in preparation")`);

// ---------- root chooser ----------
const EN = T.en || T[langs[0]];
const rootHtml = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(EN.site.title)}</title>
<meta name="description" content="${esc(EN.site.description)}">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${FAVICON}">
<link rel="canonical" href="${SITE_URL}/">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(EN.site.title)}">
<meta property="og:description" content="${esc(EN.site.description)}">
<meta property="og:image" content="${SITE_URL}/assets/og.png">
<meta name="twitter:card" content="summary_large_image">
${langs.map((x) => `<link rel="alternate" hreflang="${x}" href="${SITE_URL}/${x}/">`).join('\n')}
<link rel="stylesheet" href="assets/site.css">
<script>window.__LANGS=${JSON.stringify(langs)};</script>
<script src="assets/site.js" defer></script>
</head><body class="root"><main id="main" class="wrap">
<h1>${esc(EN.site.title)}</h1>
<p class="lede">${esc(EN.hero.h1)}</p>
<ul class="rootlangs">${langs.map((x) => `<li><a href="${x}/" lang="${x}" hreflang="${x}">${esc(T[x].native)}</a></li>`).join('')}</ul>
<p class="notice-inline">${esc(EN.banner)}</p>
</main></body></html>`;
write(path.join(DIST, 'index.html'), rootHtml);
// 404.html is served for any missing address at any depth, so every link in it must be absolute from the site's base path
// (the part of SITE_URL after the host: "/alzheimers-solutions" on a GitHub project page, "" on a custom domain).
const BASE = new URL(SITE_URL).pathname.replace(/\/$/, '');
write(path.join(DIST, '404.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>404 · ${esc(EN.site.title)}</title>
<meta name="robots" content="noindex">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${FAVICON}">
<link rel="stylesheet" href="${BASE}/assets/site.css">
</head><body class="root"><main id="main" class="wrap">
<h1>404 · Page not found · 页面不存在</h1>
<p class="lede">This address does not exist. Choose a language to start again. · 这个地址不存在，请选择语言重新开始。</p>
<ul class="rootlangs">${langs.map((x) => `<li><a href="${BASE}/${x}/" lang="${x}" hreflang="${x}">${esc(T[x].native)}</a></li>`).join('')}</ul>
<p class="notice-inline">${esc(EN.banner)}</p>
</main></body></html>`);
write(path.join(DIST, 'assets/site.css'), css);
write(path.join(DIST, 'assets/site.js'), js);
fs.copyFileSync(path.join(ROOT, 'site/assets/og.png'), path.join(DIST, 'assets/og.png'));

// ---------- data + misc ----------
for (const f of DATA_FILES) { fs.mkdirSync(path.dirname(path.join(DIST, 'data', f)), { recursive: true }); fs.copyFileSync(path.join(ROOT, 'data', f), path.join(DIST, 'data', f)); }
const urls = ['', ...langs.flatMap((l) => [`${l}/`, ...CHAPTERS.filter((c) => has(l, c.slug)).map((c) => `${l}/${c.slug}/`)])];
write(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE_URL}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
write(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
write(path.join(DIST, '.nojekyll'), '');
console.log(`built ${langs.length} language(s): ${langs.join(', ')}; ${urls.length - 1} pages -> dist/`);
for (const w of warnings) console.log('warning: ' + w);
