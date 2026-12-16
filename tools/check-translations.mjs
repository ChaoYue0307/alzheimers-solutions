#!/usr/bin/env node
// Checks that every translation of every chapter keeps the structure of the Chinese original and reports
// numbers/identifiers that differ. Usage: node tools/check-translations.mjs [--strict] [--complete] [--chapter=slug] [lang ...]
// Structure problems (headings, tables, source tags) always fail. Number differences are warnings unless --strict.
// --complete also fails when a chapter that exists in Chinese is missing in one of the site's languages.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from './md.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const strict = args.includes('--strict');
const complete = args.includes('--complete');
const onlyChapter = (args.find((a) => a.startsWith('--chapter=')) || '').slice(10);
const only = args.filter((a) => !a.startsWith('--'));
const SRC = 'zh-CN';
const SITE_LANGS = ['zh-CN', 'en', 'ja', 'ko', 'de', 'fr', 'es', 'ru', 'pt-BR', 'hi'];

const GUIDE = JSON.parse(fs.readFileSync(path.join(ROOT, 'guide/chapters.json'), 'utf8'));
const slugs = GUIDE.chapters.map((c) => c.slug).filter((s) => (!onlyChapter || s === onlyChapter) && fs.existsSync(path.join(ROOT, 'guide', s, SRC + '.md')));
const read = (slug, l) => fs.readFileSync(path.join(ROOT, 'guide', slug, l + '.md'), 'utf8');

function shape(md) {
  const tk = parse(md);
  return {
    h: tk.filter((x) => x.t === 'h').map((x) => x.level).join(''),
    tables: tk.filter((x) => x.t === 'table').map((x) => `${x.head.length}x${x.rows.length}`),
    ragged: tk.filter((x) => x.t === 'table').reduce((n, x) => n + x.rows.filter((r) => r.length !== x.head.length).length, 0),
    lists: tk.filter((x) => x.t === 'list').length,
    quotes: tk.filter((x) => x.t === 'quote').length,
    hrs: tk.filter((x) => x.t === 'hr').length,
  };
}
/**
 * Make numbers comparable across languages:
 *  - spaces used as thousands separators ("130 000", NBSP, narrow NBSP, thin space) are removed;
 *  - East Asian myriad units are expanded: 13万 / 1.41億 / 1억 4,100만 -> plain integers.
 */
function normalise(text) {
  let s = text;
  s = s.replace(/(?<![\d.,])(\d{1,3}(?:[ \u00a0\u202f\u2009]\d{3})+)(?!\d)/g, (m) => m.replace(/[ \u00a0\u202f\u2009]/g, ''));
  const num = (x) => parseFloat(x.replace(/,/g, ''));
  const N = '(\\d[\\d,]*(?:\\.\\d+)?)';
  s = s.replace(new RegExp(`${N}\\s*[億亿억](?!제)\\s*${N}\\s*[万萬만]`, 'g'), (_, a, b) => String(Math.round(num(a) * 1e8 + num(b) * 1e4)));
  s = s.replace(new RegExp(`${N}\\s*[億亿억](?!제)`, 'g'), (_, a) => String(Math.round(num(a) * 1e8)));
  s = s.replace(new RegExp(`${N}\\s*[万萬만]`, 'g'), (_, a) => String(Math.round(num(a) * 1e4)));
  return s;
}
function numbers(md) {
  // language-independent: strip separators, keep tokens of 3+ digits (ids, years, decimals, thousands)
  const m = normalise(md.replace(/\[S\d+\]/g, '')).match(/\d[\d.,]*\d|\d/g) || [];
  const bag = new Map();
  for (const t of m) { const k = t.replace(/[.,]/g, ''); if (k.length >= 3) bag.set(k, (bag.get(k) || 0) + 1); }
  return bag;
}
const diffBags = (a, b) => {
  const out = [];
  for (const [k, n] of a) { const d = n - (b.get(k) || 0); if (d > 0) out.push(`${k}${d > 1 ? '×' + d : ''}`); }
  return out;
};
/** Line-by-line comparison; translations are expected to keep the source's line layout. */
function lineDiffs(srcMd, md) {
  const a = srcMd.split('\n'), b = md.split('\n');
  if (a.length !== b.length) return { sameLayout: false, a: a.length, b: b.length, rows: [], tagRows: [] };
  const rows = [], tagRows = [];
  const tags = (s) => (s.match(/\[S\d+\]/g) || []).join('');
  for (let i = 0; i < a.length; i++) {
    const missing = diffBags(numbers(a[i]), numbers(b[i])), extra = diffBags(numbers(b[i]), numbers(a[i]));
    if (missing.length || extra.length) rows.push({ line: i + 1, missing, extra });
    if (tags(a[i]) !== tags(b[i])) tagRows.push(i + 1);
  }
  return { sameLayout: true, rows, tagRows };
}

let failed = false;
let checked = 0;
for (const slug of slugs) {
  const src = read(slug, SRC), ss = shape(src), sn = numbers(src);
  const have = fs.readdirSync(path.join(ROOT, 'guide', slug)).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
  const langs = have.filter((l) => l !== SRC && (!only.length || only.includes(l)));
  const absent = SITE_LANGS.filter((l) => !have.includes(l));
  console.log(`\n=== ${slug} (${src.split('\n').length} lines in ${SRC})${absent.length ? `; missing in: ${absent.join(', ')}` : ''}`);
  if (complete && absent.length && !only.length) failed = true;
  for (const l of langs) {
    checked++;
    const md = read(slug, l), s = shape(md), n = numbers(md);
    const problems = [];
    if (s.h !== ss.h) problems.push(`heading structure differs (src ${ss.h.length} headings, ${l} ${s.h.length})`);
    if (s.tables.join() !== ss.tables.join()) problems.push(`table shapes differ\n    src: ${ss.tables.join(' ')}\n    ${l}: ${s.tables.join(' ')}`);
    if (s.ragged) problems.push(`${s.ragged} table row(s) with the wrong number of cells`);
    if (s.quotes !== ss.quotes) problems.push(`blockquote count ${s.quotes} vs ${ss.quotes}`);
    const missing = diffBags(sn, n), extra = diffBags(n, sn);
    console.log(`[${l}] headings ${s.h.length}/${ss.h.length}, tables ${s.tables.length}/${ss.tables.length}, lists ${s.lists}/${ss.lists}, numbers only in ${SRC}: ${missing.length}, only in ${l}: ${extra.length}`);
    if (missing.length) console.log(`  numbers in ${SRC} but not in ${l}: ${missing.join(' ')}`);
    if (extra.length) console.log(`  numbers in ${l} but not in ${SRC}: ${extra.join(' ')}`);
    const ld = lineDiffs(src, md);
    if (!ld.sameLayout) console.log(`  note: ${l} has ${ld.b} lines, ${SRC} has ${ld.a}; per-line number comparison skipped`);
    else {
      if (ld.tagRows.length) problems.push(`source tags [S#] differ from the original on line(s) ${ld.tagRows.join(', ')}`);
      if (ld.rows.length) {
        console.log(`  ${ld.rows.length} line(s) whose numbers differ (line: missing from ${l} | extra in ${l}):`);
        for (const r of ld.rows) console.log(`    ${r.line}: ${r.missing.join(' ') || '-'} | ${r.extra.join(' ') || '-'}`);
      } else console.log('  every line carries the same numbers as the source');
    }
    for (const p of problems) console.log('  FAIL: ' + p);
    if (problems.length || (strict && (missing.length || extra.length))) failed = true;
  }
}
if (!checked) console.log('no translations to check');
process.exit(failed ? 1 : 0);
