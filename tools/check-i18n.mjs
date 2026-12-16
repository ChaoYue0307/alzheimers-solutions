#!/usr/bin/env node
// Checks that every site/i18n/<lang>.json has exactly the keys, nesting and array lengths of the English master
// (site/i18n/en.json), that "lang" matches the file name, that the chapter slugs in "start" are the same, and reports
// numbers that differ from the English text. Usage: node tools/check-i18n.mjs [lang ...]
// Structure problems fail (exit 1); number differences are warnings.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'site/i18n');
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const load = (l) => JSON.parse(fs.readFileSync(path.join(DIR, l + '.json'), 'utf8'));
const master = load('en');
const langs = fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).filter((l) => l !== 'en' && (!only.length || only.includes(l)));
const MAY_BE_EMPTY = new Set(['chapter.translated_note']); // empty on the Chinese page, which is the original

const digits = (s) => {
  const bag = new Map();
  // only numbers of three or more digits (counts, years, doses): small numbers are often spelled out or reordered in other languages
  for (const t of (s.replace(/(?<=\d)[,\s  ](?=\d{3}\b)/g, '').match(/\d+(?:\.\d+)?/g) || [])) if (t.replace(/\D/g, '').length >= 3) bag.set(t, (bag.get(t) || 0) + 1);
  return bag;
};
const diff = (a, b) => [...a].filter(([k, n]) => n > (b.get(k) || 0)).map(([k]) => k);

function walk(a, b, p, fails, warns) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) { fails.push(`${p}: should be an array`); return; }
    if (a.length !== b.length) fails.push(`${p}: ${b.length} items, expected ${a.length}`);
    a.forEach((x, i) => { if (i < b.length) walk(x, b[i], `${p}[${i}]`, fails, warns); });
    return;
  }
  if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object' || Array.isArray(b)) { fails.push(`${p || '(root)'}: should be an object`); return; }
    for (const k of Object.keys(a)) if (!(k in b)) fails.push(`${p ? p + '.' : ''}${k}: missing`);
    for (const k of Object.keys(b)) if (!(k in a)) fails.push(`${p ? p + '.' : ''}${k}: extra key`);
    for (const k of Object.keys(a)) if (k in b) walk(a[k], b[k], p ? `${p}.${k}` : k, fails, warns);
    return;
  }
  if (typeof a === 'string') {
    if (typeof b !== 'string') { fails.push(`${p}: should be a string`); return; }
    if (!b.trim() && a.trim() && !MAY_BE_EMPTY.has(p)) fails.push(`${p}: empty`);
    const m = diff(digits(a), digits(b)), x = diff(digits(b), digits(a));
    if (m.length || x.length) warns.push(`${p}: numbers missing [${m.join(' ')}] extra [${x.join(' ')}]`);
  }
}

let failed = false;
for (const l of langs) {
  const d = load(l), fails = [], warns = [];
  walk(master, d, '', fails, warns);
  if (d.lang !== l) fails.push(`"lang" is "${d.lang}", expected "${l}"`);
  const slugs = (j) => JSON.stringify((j.start?.items || []).map((i) => i.chapters));
  if (slugs(master) !== slugs(d)) fails.push('start.items[].chapters differ from the English master (they are chapter slugs and must not be translated)');
  console.log(`[${l}] ${fails.length ? fails.length + ' problem(s)' : 'keys match en.json'}${warns.length ? `, ${warns.length} number warning(s)` : ''}`);
  for (const f of fails) console.log('  FAIL: ' + f);
  for (const w of warns) console.log('  note: ' + w);
  if (fails.length) failed = true;
}
if (!langs.length) console.log('no translations to check');
process.exit(failed ? 1 : 0);
