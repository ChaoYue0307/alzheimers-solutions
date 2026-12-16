// Minimal, dependency-free Markdown renderer for the subset used in the report:
// headings, paragraphs, bold/italic/code, links, ordered/unordered lists (nestable),
// tables, blockquotes, horizontal rules. All text is HTML-escaped.

export function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function inline(src) {
  const stash = [];
  const keep = (html) => `\u0000${stash.push(html) - 1}\u0000`;
  let s = src;
  // code spans first, so their content is left alone
  s = s.replace(/`([^`]+)`/g, (_, c) => keep(`<code>${esc(c)}</code>`));
  // links [text](url)
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|#[^\s)]*|[^\s)]+\.(?:md|csv|json))\)/g,
    (_, t, u) => keep(`<a href="${esc(u)}">${inline(t)}</a>`));
  // source references [S12]: a small link to the numbered entry in the chapter's source list
  s = s.replace(/\[S(\d{1,3})\]/g, (_, n) => keep(`<a class="ref" href="#S${n}">[${n}]</a>`));
  // bare URLs
  s = s.replace(/(^|[\s(（])(https?:\/\/[^\s)）<>]+)/g,
    (_, p, u) => p + keep(`<a href="${esc(u)}">${esc(u)}</a>`));
  s = esc(s);
  s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => stash[+i]);
}

const reHr = /^\s{0,3}(-{3,}|\*{3,}|_{3,})\s*$/;
const reHeading = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
const reTableSep = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;
const reUl = /^(\s*)[-*+]\s+(.*)$/;
const reOl = /^(\s*)(\d+)[.)]\s+(.*)$/;

function splitRow(line) {
  let t = line.trim();
  if (t.startsWith('|')) t = t.slice(1);
  if (t.endsWith('|')) t = t.slice(0, -1);
  const cells = [];
  let cur = '';
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '\\' && t[i + 1] === '|') { cur += '|'; i++; continue; }
    if (t[i] === '|') { cells.push(cur.trim()); cur = ''; continue; }
    cur += t[i];
  }
  cells.push(cur.trim());
  return cells;
}

/** Parse markdown into a flat list of block tokens (lists keep nested tokens). */
export function parse(md) {
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (reHr.test(line)) { out.push({ t: 'hr' }); i++; continue; }
    let m = line.match(reHeading);
    if (m) { out.push({ t: 'h', level: m[1].length, text: m[2] }); i++; continue; }
    if (line.trim().startsWith('|') && i + 1 < lines.length && reTableSep.test(lines[i + 1]) && lines[i + 1].includes('-')) {
      const head = splitRow(line);
      const rows = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(splitRow(lines[i])); i++; }
      out.push({ t: 'table', head, rows });
      continue;
    }
    if (/^\s{0,3}>/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s{0,3}>/.test(lines[i])) { buf.push(lines[i].replace(/^\s{0,3}>\s?/, '')); i++; }
      out.push({ t: 'quote', body: parse(buf.join('\n')) });
      continue;
    }
    if (reUl.test(line) || reOl.test(line)) {
      const { token, next } = parseList(lines, i);
      out.push(token); i = next; continue;
    }
    // paragraph
    const buf = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !reHr.test(lines[i]) && !reHeading.test(lines[i]) &&
           !/^\s{0,3}>/.test(lines[i]) && !reUl.test(lines[i]) && !reOl.test(lines[i]) &&
           !(lines[i].trim().startsWith('|') && i + 1 < lines.length && reTableSep.test(lines[i + 1]))) {
      buf.push(lines[i]); i++;
    }
    out.push({ t: 'p', text: buf.map((s) => s.trim()).join(' ') });
  }
  return out;
}

function parseList(lines, start) {
  const first = lines[start];
  const ordered = reOl.test(first) && !reUl.test(first);
  const baseIndent = first.match(/^(\s*)/)[1].length;
  const items = [];
  let i = start;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) {
      // a blank line continues the list only if the next non-blank line is a list item at >= baseIndent
      let j = i + 1; while (j < lines.length && !lines[j].trim()) j++;
      if (j < lines.length && (reUl.test(lines[j]) || reOl.test(lines[j])) && lines[j].match(/^(\s*)/)[1].length >= baseIndent) { i = j; continue; }
      break;
    }
    const mm = l.match(reUl) || l.match(reOl);
    const indent = l.match(/^(\s*)/)[1].length;
    if (mm && indent === baseIndent) {
      const text = (l.match(reUl) ? l.match(reUl)[2] : l.match(reOl)[3]);
      items.push({ text, children: [] });
      i++;
      continue;
    }
    if (mm && indent > baseIndent && items.length) {
      const { token, next } = parseList(lines, i);
      items[items.length - 1].children.push(token); i = next; continue;
    }
    if (indent > baseIndent && items.length) { items[items.length - 1].text += ' ' + l.trim(); i++; continue; }
    break;
  }
  return { token: { t: 'list', ordered, items }, next: i };
}

/** Render tokens to HTML. opts.headingId(token, index) -> id or null */
export function render(tokens, opts = {}) {
  return tokens.map((tk) => renderToken(tk, opts)).join('\n');
}

function renderToken(tk, opts) {
  switch (tk.t) {
    case 'hr': return '<hr>';
    case 'h': {
      const id = opts.headingId ? opts.headingId(tk) : null;
      const idAttr = id ? ` id="${id}"` : '';
      return `<h${tk.level}${idAttr}>${inline(tk.text)}</h${tk.level}>`;
    }
    case 'p': return `<p>${inline(tk.text)}</p>`;
    case 'quote': return `<blockquote>${render(tk.body, opts)}</blockquote>`;
    case 'list': {
      const tag = tk.ordered ? 'ol' : 'ul';
      return `<${tag}>${tk.items.map((it) => {
        const src = it.text.match(/^\[S(\d{1,3})\]\s*(.*)$/s);
        const kids = it.children.map((c) => renderToken(c, opts)).join('');
        return src
          ? `<li id="S${src[1]}" class="src"><span class="srcn">[${src[1]}]</span> ${inline(src[2])}${kids}</li>`
          : `<li>${inline(it.text)}${kids}</li>`;
      }).join('')}</${tag}>`;
    }
    case 'table': {
      const th = tk.head.map((c) => `<th scope="col">${inline(c)}</th>`).join('');
      const body = tk.rows.map((r) => `<tr>${tk.head.map((_, k) => `<td>${inline(r[k] ?? '')}</td>`).join('')}</tr>`).join('');
      return `<div class="table-wrap" tabindex="0" role="region" aria-label="table"><table><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>`;
    }
    default: return '';
  }
}

/** Plain text of a heading/paragraph (strip simple markup) */
export function plain(s) { return s.replace(/\*\*|`/g, ''); }
