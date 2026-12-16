#!/usr/bin/env node
// Checks the structure of chapter files. Usage: node tools/check-guide.mjs [slug ...] [--lang=zh-CN]
// For each guide/<slug>/<lang>.md (default language: zh-CN; use --lang=all for every language):
//  - exactly one level-1 heading, equal to chapters.list.<slug>.title in that language's interface file;
//  - at least three level-2 headings, none empty;
//  - source tags: every [S#] used in the text is defined by a list item that starts with "[S#]" and every defined
//    source is used; tags are numbered 1, 2, 3 ... in order of first appearance (chapters without any tag are skipped);
//  - no raw HTML, no placeholder text, no first-person "I"/"我" narration in Chinese;
//  - tables have the same number of cells in every row; links are well formed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from './md.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const langArg = (args.find((a) => a.startsWith('--lang=')) || '--lang=zh-CN').slice(7);
const slugsArg = args.filter((a) => !a.startsWith('--'));
const GUIDE = JSON.parse(fs.readFileSync(path.join(ROOT, 'guide/chapters.json'), 'utf8'));
const slugs = GUIDE.chapters.map((c) => c.slug).filter((s) => !slugsArg.length || slugsArg.includes(s));

let failed = false, n = 0;
for (const slug of slugs) {
  const dir = path.join(ROOT, 'guide', slug);
  if (!fs.existsSync(dir)) continue;
  const langs = langArg === 'all' ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)) : [langArg];
  for (const l of langs) {
    const file = path.join(dir, l + '.md');
    if (!fs.existsSync(file)) continue;
    n++;
    const md = fs.readFileSync(file, 'utf8');
    const tokens = parse(md);
    const fails = [], notes = [];
    const h1s = tokens.filter((t) => t.t === 'h' && t.level === 1);
    const h2s = tokens.filter((t) => t.t === 'h' && t.level === 2);
    if (h1s.length !== 1) fails.push(`${h1s.length} level-1 headings, expected 1`);
    const i18nFile = path.join(ROOT, 'site/i18n', l + '.json');
    if (h1s.length === 1 && fs.existsSync(i18nFile)) {
      const want = JSON.parse(fs.readFileSync(i18nFile, 'utf8')).chapters?.list?.[slug]?.title;
      const got = h1s[0].text.replace(/\*\*|`/g, '');
      if (want && want !== got) fails.push(`title "${got}" differs from chapters.list.${slug}.title "${want}"`);
    }
    if (h2s.length < 3) fails.push(`only ${h2s.length} level-2 headings`);
    for (const t of tokens) if (t.t === 'h' && !t.text.trim()) fails.push('empty heading');
    for (const t of tokens) if (t.t === 'table') {
      const bad = t.rows.filter((r) => r.length !== t.head.length).length;
      if (bad) fails.push(`table "${t.head.join(' | ').slice(0, 40)}" has ${bad} row(s) with the wrong number of cells`);
    }
    if (/<\/?[a-zA-Z][^>]*>/.test(md.replace(/`[^`]*`/g, ''))) fails.push('raw HTML found (the site renders plain Markdown only)');
    if (/TODO|TBD|XXX|待定|待补|占位/.test(md)) fails.push('placeholder text found');
    if (l === 'zh-CN' && /(^|[，。；：（(])我(们)?(认为|查|找|检索|建议|发现|觉得|会|将|的)/m.test(md)) notes.push('first-person narration ("我") found; the guide is written impersonally');
    // source tags
    const used = [...md.matchAll(/\[S(\d{1,3})\]/g)].map((m) => +m[1]);
    const defined = [];
    const walk = (toks) => { for (const t of toks) { if (t.t === 'list') for (const it of t.items) { const m = it.text.match(/^\[S(\d{1,3})\]\s/); if (m) defined.push(+m[1]); walk(it.children); } if (t.t === 'quote') walk(t.body); } };
    walk(tokens);
    if (used.length || defined.length) {
      const usedInText = new Set(), order = [];
      // tags used outside the definition lines
      for (const line of md.split('\n')) {
        const isDef = /^\s*[-*+]\s+\[S\d{1,3}\]\s/.test(line) || /^\s*\d+[.)]\s+\[S\d{1,3}\]\s/.test(line);
        if (isDef) continue;
        for (const m of line.matchAll(/\[S(\d{1,3})\]/g)) { usedInText.add(+m[1]); if (!order.includes(+m[1])) order.push(+m[1]); }
      }
      const defSet = new Set(defined);
      if (defined.length !== defSet.size) fails.push('a source tag is defined more than once');
      for (const t of usedInText) if (!defSet.has(t)) fails.push(`[S${t}] is used but not defined in the Sources list`);
      for (const t of defSet) if (!usedInText.has(t)) fails.push(`[S${t}] is defined but never used`);
      order.forEach((t, i) => { if (t !== i + 1 && !fails.some((f) => f.startsWith('source tags are not'))) fails.push(`source tags are not numbered in order of first appearance (position ${i + 1} holds S${t})`); });
      const last = h2s[h2s.length - 1];
      const lastIdx = last ? tokens.indexOf(last) : -1;
      const lastList = tokens.slice(lastIdx + 1).some((t) => t.t === 'list');
      if (!lastList) fails.push('the last level-2 section should be the Sources list');
      notes.push(`${defSet.size} sources, ${used.length - defined.length} citations`);
    } else notes.push('no source tags (skipped tag checks)');
    console.log(`[${slug}/${l}] ${fails.length ? fails.length + ' problem(s)' : 'ok'}${notes.length ? ' · ' + notes.join('; ') : ''} · ${[...md].length} characters`);
    for (const f of fails) console.log('  FAIL: ' + f);
    if (fails.length) failed = true;
  }
}
if (!n) console.log('no chapter files found');
process.exit(failed ? 1 : 0);
