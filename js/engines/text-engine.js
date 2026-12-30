function modeForText(id) {
  if (id.includes('markdown')) return 'markdown';
  if (id.includes('diff')) return 'diff';
  if (id.includes('word') || id.includes('char') || id.includes('count') || id.includes('read')) return 'count';
  if (id.includes('lorem')) return 'lorem';
  if (id.includes('slug')) return 'slug';
  if (id.includes('redact') || id.includes('pii')) return 'redact';
  if (id.includes('find') || id.includes('replace')) return 'replace';
  return 'transform';
}

export function render(tool, init) {
  const custom = TX[tool.id];
  if (custom && custom.r) return custom.r(tool, init);
  const mode = modeForText(tool.id);
  if (mode === 'diff') {
    return `
      <div class="row-2">
        <div><label class="field-label">Original</label><textarea id="txA" class="textarea">line 1\nline 2\nline 3</textarea></div>
        <div><label class="field-label">Modified</label><textarea id="txB" class="textarea">line 1\nline 2 updated\nline 3\nline 4</textarea></div>
      </div>
      <div id="txSt" class="status-line"></div>
      <div id="txOut" class="preview-box diff-box"></div>
    `;
  }
  if (mode === 'markdown') {
    return `
      <label class="field-label">Markdown Input</label>
      <textarea id="txIn" class="textarea">${typeof init === 'string' ? init : '# Hello Tool Kraft\n\n- **100% Client-Side**\n- *Zero uploads*\n- Inline `code`'}</textarea>
      <div class="modal-actions"><button type="button" id="txCopy" class="btn btn-lavender">Copy HTML</button></div>
      <label class="field-label">Live Preview</label>
      <div id="txPrev" class="preview-box"></div>
    `;
  }
  if (mode === 'replace') {
    return `
      <div class="row-2">
        <div><label class="field-label">Find</label><input id="txF" class="input" value="foo" /></div>
        <div><label class="field-label">Replace</label><input id="txR" class="input" value="bar" /></div>
      </div>
      <label class="field-label">Text</label>
      <textarea id="txIn" class="textarea">Foo and foo in one sentence.</textarea>
      <div class="modal-actions"><button type="button" id="txCopy" class="btn btn-lavender">Copy Result</button></div>
      <textarea id="txOut" class="textarea" readonly></textarea>
    `;
  }
  return `
    <label class="field-label">Text Input</label>
    <textarea id="txIn" class="textarea">${typeof init === 'string' ? init : 'Tool Kraft runs 576 tools locally! Contact us at contact@toolkraft.cc.'}</textarea>
    <div class="modal-actions">
      <button type="button" class="btn btn-yellow" data-op="upper">UPPER</button>
      <button type="button" class="btn btn-white" data-op="lower">lower</button>
      <button type="button" class="btn btn-white" data-op="title">Title</button>
      <button type="button" class="btn btn-white" data-op="slug">Slug</button>
      <button type="button" class="btn btn-white" data-op="sort">Sort Lines</button>
      <button type="button" class="btn btn-white" data-op="dedupe">Dedupe</button>
      <button type="button" class="btn btn-white" data-op="reverse">Reverse</button>
      <button type="button" class="btn btn-white" data-op="redact">Redact PII</button>
      <button type="button" class="btn btn-white" data-op="lorem">Lorem</button>
      <button type="button" id="txCopy" class="btn btn-lavender">Copy</button>
    </div>
    <div id="txStats" class="stat-grid"></div>
    <label class="field-label">Output</label>
    <textarea id="txOut" class="textarea" readonly></textarea>
  `;
}

export function mount(el, tool, { copyText, escapeHtml }) {
  const custom = TX[tool.id];
  if (custom && custom.m) return custom.m(el, tool, { copyText, escapeHtml });
  const mode = modeForText(tool.id);
  if (mode === 'diff') {
    const a = el.querySelector('#txA'), b = el.querySelector('#txB'), st = el.querySelector('#txSt'), out = el.querySelector('#txOut');
    const run = () => {
      const la = a.value.split('\n'), lb = b.value.split('\n'), max = Math.max(la.length, lb.length);
      let add = 0, rem = 0, html = [];
      for (let i = 0; i < max; i++) {
        if (la[i] === lb[i]) html.push(`<div>  ${escapeHtml(la[i] ?? '')}</div>`);
        else {
          if (la[i] !== undefined) { rem++; html.push(`<div class="diff-rem">- ${escapeHtml(la[i])}</div>`); }
          if (lb[i] !== undefined) { add++; html.push(`<div class="diff-add">+ ${escapeHtml(lb[i])}</div>`); }
        }
      }
      st.innerHTML = `<span class="badge-pass">+${add}</span> <span class="badge-fail">-${rem}</span>`;
      out.innerHTML = html.join('');
    };
    a.oninput = b.oninput = run; run(); return;
  }
  if (mode === 'markdown') {
    const inp = el.querySelector('#txIn'), prev = el.querySelector('#txPrev');
    const run = () => {
      prev.innerHTML = escapeHtml(inp.value)
        .replace(/^### (.+)$/gm, '<h4>$1</h4>').replace(/^## (.+)$/gm, '<h3>$1</h3>').replace(/^# (.+)$/gm, '<h2>$1</h2>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code>$1</code>').replace(/^- (.+)$/gm, '<li>$1</li>').replace(/\n/g, '<br/>');
    };
    inp.oninput = run; el.querySelector('#txCopy').onclick = () => copyText(prev.innerHTML); run(); return;
  }
  if (mode === 'replace') {
    const f = el.querySelector('#txF'), r = el.querySelector('#txR'), inp = el.querySelector('#txIn'), out = el.querySelector('#txOut');
    const run = () => {
      if (!f.value) { out.value = inp.value; return; }
      out.value = inp.value.replace(new RegExp(f.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), r.value);
    };
    [f, r, inp].forEach((n) => n.addEventListener('input', run));
    el.querySelector('#txCopy').onclick = () => copyText(out.value); run(); return;
  }

  const inp = el.querySelector('#txIn'), out = el.querySelector('#txOut'), stats = el.querySelector('#txStats');
  const updateStats = () => {
    const t = inp.value;
    const words = t.trim() ? t.trim().split(/\s+/).length : 0;
    stats.innerHTML = `
      <div class="stat-box"><span>Words</span><strong>${words}</strong></div>
      <div class="stat-box"><span>Chars</span><strong>${t.length}</strong></div>
      <div class="stat-box"><span>Lines</span><strong>${t ? t.split(/\r?\n/).length : 0}</strong></div>
    `;
  };
  const applyOp = (op) => {
    const v = inp.value;
    if (op === 'upper') out.value = v.toUpperCase();
    else if (op === 'lower') out.value = v.toLowerCase();
    else if (op === 'title') out.value = v.replace(/\b\w+/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());
    else if (op === 'slug') out.value = v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    else if (op === 'sort') out.value = v.split(/\r?\n/).sort((a, b) => a.localeCompare(b)).join('\n');
    else if (op === 'dedupe') out.value = [...new Set(v.split(/\r?\n/))].join('\n');
    else if (op === 'reverse') out.value = [...v].reverse().join('');
    else if (op === 'redact') out.value = v.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[EMAIL]').replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, '[IP]');
    else if (op === 'lorem') out.value = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.\n\nUt enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';
    updateStats();
  };
  el.querySelectorAll('[data-op]').forEach((b) => { b.onclick = () => applyOp(b.dataset.op); });
  inp.oninput = updateStats;
  el.querySelector('#txCopy').onclick = () => copyText(out.value);
  const defaultOp = mode === 'slug' ? 'slug' : mode === 'redact' ? 'redact' : mode === 'lorem' ? 'lorem' : 'upper';
  applyOp(defaultOp);
}

/* ==========================================================================
   Per-tool implementations for ids that previously fell through to the
   generic case-transform UI. Checked before the legacy mode dispatch.
   ========================================================================== */
const TX = {};
const txArea = (id, label, val = '') =>
  `<label class="field-label">${label}</label><textarea id="${id}" class="textarea">${String(val).replace(/</g, '&lt;')}</textarea>`;
const txOut = '<label class="field-label">Output</label><textarea id="txOut" class="textarea" readonly></textarea>';
const txCopy = '<div class="modal-actions"><button type="button" id="txCopy" class="btn btn-lavender">Copy Output</button></div>';
const txSt = '<div id="txStats" class="stat-grid"></div>';

function txWire(el, tool, { copyText }, run) {
  const inp = el.querySelector('#txIn'), out = el.querySelector('#txOut');
  const apply = () => { const r = run(inp.value); out.value = typeof r === 'string' ? r : r.text; if (r.stats) el.querySelector('#txStats').innerHTML = r.stats; };
  inp.addEventListener('input', apply);
  el.querySelector('#txCopy').onclick = () => copyText(out.value);
  apply();
}

/* --- Unicode text styles --- */
const MAP_LOWER_FROM = 'abcdefghijklmnopqrstuvwxyz';
function mapAlpha(str, upperBase, lowerBase, exceptionsUpper = {}, exceptionsLower = {}, digitsBase = 0) {
  const DIGITS = '0123456789';
  return [...str].map((ch) => {
    if (digitsBase) {
      const di = DIGITS.indexOf(ch);
      if (di >= 0) return String.fromCodePoint(digitsBase + di);
    }
    const u = MAP_LOWER_FROM.toUpperCase().indexOf(ch);
    if (u >= 0) return exceptionsUpper[ch] || String.fromCodePoint(upperBase + u);
    const l = MAP_LOWER_FROM.indexOf(ch);
    if (l >= 0) return exceptionsLower[ch] || String.fromCodePoint(lowerBase + l);
    return ch;
  }).join('');
}
const SMALL_CAPS = { a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ', s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ' };
const UPSIDE = { a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z', A: '∀', B: '𐐒', C: 'Ɔ', D: '◖', E: 'Ǝ', F: 'Ⅎ', G: '⅁', H: 'H', I: 'I', J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ', S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z', '.': '˙', ',': "'", '?': '¿', '!': '¡', "'": ',', '"': '„', '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<', '&': '⅋', '_': '‾' };
const fancyStyles = {
  'Bold': (s) => mapAlpha(s, 0x1D400, 0x1D41A, {}, {}, 0x1D7CE),
  'Italic': (s) => mapAlpha(s, 0x1D434, 0x1D44E, {}, { h: 'ℎ' }),
  'Bold Italic': (s) => mapAlpha(s, 0x1D468, 0x1D482, {}, { h: 'ℎ' }),
  'Script': (s) => mapAlpha(s, 0x1D49C, 0x1D4B6, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ' }, { e: 'ℯ', g: 'ℊ', o: 'ℴ' }),
  'Bold Script': (s) => mapAlpha(s, 0x1D4D0, 0x1D4EA),
  'Fraktur': (s) => mapAlpha(s, 0x1D504, 0x1D51E, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' }),
  'Double-Struck': (s) => mapAlpha(s, 0x1D538, 0x1D552, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }, {}, 0x1D7D8),
  'Sans Bold': (s) => mapAlpha(s, 0x1D5D4, 0x1D5EE, {}, {}, 0x1D7EC),
  'Monospace': (s) => mapAlpha(s, 0x1D670, 0x1D68A, {}, {}, 0x1D7F6),
  'Bubble': (s) => mapAlpha(s, 0x24B6, 0x24D0, {}, {}, 0x2460),
  'Small Caps': (s) => [...s.toLowerCase()].map((c) => SMALL_CAPS[c] || c).join(''),
  'Upside-Down': (s) => [...s].reverse().map((c) => UPSIDE[c] || c).join(''),
  'Strikethrough': (s) => [...s].join('\u0336') + (s ? '\u0336' : ''),
  'Underline': (s) => [...s].join('\u0332') + (s ? '\u0332' : '')
};

const fancyOut = (label, styles) => `
    ${txArea('txIn', 'Input Text', 'Tool Kraft')}
    <div id="txStats" class="preview-box" style="display:flex;flex-direction:column;gap:10px;text-align:left;"></div>
    ${txCopy}`;
function fancyMount(styles, showLabel = true) {
  return (el, tool, { copyText, escapeHtml }) => {
    const inp = el.querySelector('#txIn'), out = el.querySelector('#txOut'), prev = el.querySelector('#txStats');
    const run = () => {
      const v = inp.value;
      const parts = styles.map(([name, fn]) => {
        const res = v ? fn(v) : '';
        return showLabel
          ? `<div><span class="field-label">${name}</span><div style="word-break:break-all;">${res}</div></div>`
          : `<div style="word-break:break-all;">${res}</div>`;
      });
      prev.innerHTML = parts.join('');
      out.value = styles.map(([, fn]) => fn(v)).join('\n\n');
    };
    inp.addEventListener('input', run);
    el.querySelector('#txCopy').onclick = () => copyText(out.value);
    run();
  };
}
TX['fancy-text-generator'] = { r: () => fancyOut(), m: fancyMount(Object.entries(fancyStyles)) };
TX['bold-text-generator'] = { r: () => fancyOut(), m: fancyMount([['Sans Bold', fancyStyles['Sans Bold']], ['Bold', fancyStyles['Bold']], ['Bold Italic', fancyStyles['Bold Italic']], ['Bold Script', fancyStyles['Bold Script']]]) };
TX['italic-text-generator'] = { r: () => fancyOut(), m: fancyMount([['Italic', fancyStyles['Italic']], ['Bold Italic', fancyStyles['Bold Italic']], ['Script', fancyStyles['Script']]]) };
TX['cursive-text-generator'] = { r: () => fancyOut(), m: fancyMount([['Script', fancyStyles['Script']], ['Bold Script', fancyStyles['Bold Script']]]) };
TX['strikethrough-text'] = { r: () => fancyOut(), m: fancyMount([['Strikethrough', fancyStyles['Strikethrough']], ['Underline', fancyStyles['Underline']]]) };
TX['upside-down-text'] = { r: () => fancyOut(), m: fancyMount([['Upside-Down', fancyStyles['Upside-Down']]]) };
TX['small-caps-text'] = { r: () => fancyOut(), m: fancyMount([['Small Caps', fancyStyles['Small Caps']]]) };
TX['bubble-text'] = { r: () => fancyOut(), m: fancyMount([['Bubble (circled)', fancyStyles['Bubble']], ['Double-Struck', fancyStyles['Double-Struck']], ['Monospace', fancyStyles['Monospace']]]) };
TX['fancy-to-plain-text'] = {
  r: () => `${txArea('txIn', 'Fancy Unicode Text', '𝓣𝓸𝓸𝓵 𝓚𝓻𝓪𝓯𝓽 — Ⓑⓤⓑⓑⓛⓔ')}${txOut}${txCopy}`,
  m: (el, tool, ctx) => txWire(el, tool, ctx, (v) => v.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2000-\u200b\u00a0]/g, ' ').trim())
};

/* --- Extraction family --- */
const EXTRACT_PATTERNS = {
  'extract-urls': /https?:\/\/[^\s<>"')\]]+/gi,
  'extract-emails': /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
  'extract-hashtags': /#[A-Za-z0-9_]+/g,
  'extract-mentions': /@[A-Za-z0-9_.]+/g,
  'extract-numbers': /-?\d+(?:\.\d+)?/g,
  'extract-phone-numbers': /(?:\+\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)[\s.-]?)?\d{2,4}[\s.-]?\d{3,4}[\s.-]?\d{0,4}/g
};
const extractRender = (label) => `${txArea('txIn', label, 'Email me at hi@toolkraft.cc or visit https://toolkraft.cc — call +1 555 010 2993. Tags: #local #tools @toolkraft, 2026 units cost 12.50 each.')}${txOut}${txCopy}`;
function extractMount(key, dedupeHint) {
  return (el, tool, ctx) => txWire(el, tool, ctx, (v) => {
    const re = new RegExp(EXTRACT_PATTERNS[key].source, key === 'extract-numbers' ? 'g' : 'gi');
    let found = v.match(re) || [];
    if (key === 'extract-phone-numbers') found = found.map((s) => s.trim()).filter((s) => s.replace(/\D/g, '').length >= 7);
    const uniq = [...new Set(found)];
    return {
      text: uniq.join('\n'),
      stats: boxes([['Found', found.length], ['Unique', uniq.length]])
    };
  });
}
for (const k of Object.keys(EXTRACT_PATTERNS)) {
  const labels = {
    'extract-urls': 'Text to scan for URLs', 'extract-emails': 'Text to scan for email addresses',
    'extract-hashtags': 'Text to scan for #hashtags', 'extract-mentions': 'Text to scan for @mentions',
    'extract-numbers': 'Text to scan for numbers', 'extract-phone-numbers': 'Text to scan for phone numbers'
  };
  TX[k] = { r: () => extractRender(labels[k]), m: extractMount(k) };
}

/* --- Cleanup family --- */
const CLEAN_OPS = {
  'text-cleaner': { label: 'Clean (spaces, quotes, invisible chars)', run: (v) => v.replace(/[\u200b-\u200f\u2028\u2029\u2060\ufeff]/g, '').replace(/[ \t]+/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim() },
  'trim-whitespace': { label: 'Trim each line', run: (v) => v.split('\n').map((l) => l.trim()).join('\n').replace(/^\n+|\n+$/g, '') },
  'remove-extra-spaces': { label: 'Collapse spaces', run: (v) => v.replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').trim() },
  'strip-html-tags': { label: 'Strip HTML tags', run: (v) => v.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\n{3,}/g, '\n\n').trim() },
  'smart-quotes': { label: 'Straighten curly quotes', run: (v) => v.replace(/[\u2018\u2019\u201b\u2032]/g, "'").replace(/[\u201c\u201d\u201e\u2033]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\u2026/g, '...').replace(/\u00a0/g, ' ') },
  'duplicate-word-finder': { label: 'Find duplicated words', run: (v) => {
    const seen = new Map(); let prev = '';
    for (const w of v.split(/\s+/)) {
      const key = w.toLowerCase().replace(/[^a-z0-9']/g, '');
      if (key && key === prev) seen.set(key, (seen.get(key) || 0) + 1);
      prev = key;
    }
    const list = [...seen.entries()];
    return { text: list.length ? list.map(([w, n]) => `${w} (x${n})`).join('\n') : 'No duplicated words in a row.', stats: boxes([['Duplicated words', list.length]]) };
  } },
  'repeated-phrase-finder': { label: 'Find repeated 3+ word phrases', run: (v) => {
    const words = v.toLowerCase().replace(/[^a-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean);
    const counts = new Map();
    for (let n = 5; n >= 3; n--) {
      for (let i = 0; i + n <= words.length; i++) {
        const ph = words.slice(i, i + n).join(' ');
        counts.set(ph, (counts.get(ph) || 0) + 1);
      }
    }
    const reps = [...counts.entries()].filter(([, n]) => n > 1).filter(([ph, n]) => ![...counts.keys()].some((o) => o !== ph && o.includes(ph) && counts.get(o) >= n)).sort((a, b) => b[1] - a[1]).slice(0, 20);
    return { text: reps.length ? reps.map(([ph, n]) => `${n}×  ${ph}`).join('\n') : 'No repeated phrases of 3+ words.', stats: boxes([['Repeated phrases', reps.length]]) };
  } },
  'whitespace-visualizer': { label: '', run: (v) => v }
};
for (const [k, op] of Object.entries(CLEAN_OPS)) {
  if (k === 'whitespace-visualizer') continue;
  TX[k] = {
    r: () => `${txArea('txIn', 'Input Text', 'Paste  your   text  here —  it  gets cleaned locally.')}${txOut}${txCopy}${txSt}`,
    m: (el, tool, ctx) => txWire(el, tool, ctx, (v) => {
      const res = op.run(v);
      return { text: typeof res === 'string' ? res : res.text, stats: boxes([['Before', v.length + ' chars'], ['After', (typeof res === 'string' ? res : res.text).length + ' chars']]) };
    })
  };
}
TX['whitespace-visualizer'] = {
  r: () => `${txArea('txIn', 'Input Text', 'Show every space and tab.')}${txOut}${txCopy}`,
  m: (el, tool, ctx) => txWire(el, tool, ctx, (v) => v.replace(/ /g, '·').replace(/\t/g, '→\t').replace(/\n/g, '¶\n'))
};

/* --- Lines family --- */
const LINE_OPS = {
  'sort-lines': { run: (lines) => [...lines].sort((a, b) => a.localeCompare(b)) },
  'reverse-lines': { run: (lines) => [...lines].reverse() },
  'remove-empty-lines': { run: (lines) => lines.filter((l) => l.trim()) },
  'shuffle-lines': { run: (lines) => { const a = [...lines]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } },
  'remove-duplicate-lines': { run: (lines) => [...new Set(lines)] },
  'line-numbers': { run: (lines) => lines.map((l, i) => `${i + 1}. ${l}`) }
};
for (const [k, op] of Object.entries(LINE_OPS)) {
  TX[k] = {
    r: () => `${txArea('txIn', 'Lines (one per line)', 'banana\napple\ncherry\napple\nbanana')}${txOut}${txCopy}${txSt}`,
    m: (el, tool, ctx) => txWire(el, tool, ctx, (v) => {
      const lines = v.split('\n');
      const res = op.run(lines);
      return { text: res.join('\n'), stats: boxes([['Lines in', lines.length], ['Lines out', res.length]]) };
    })
  };
}

/* --- Case family (camelCase, snake_case, etc.) --- */
function wordsOf(v) {
  return v.replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(/[^A-Za-z0-9]+/).filter(Boolean);
}
const CASE_OPS = {
  'camel-case': { label: 'camelCase', run: (v) => wordsOf(v).map((w, i) => i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()).join('') },
  'pascal-case': { label: 'PascalCase', run: (v) => wordsOf(v).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join('') },
  'snake-case': { label: 'snake_case', run: (v) => wordsOf(v).map((w) => w.toLowerCase()).join('_') },
  'kebab-case': { label: 'kebab-case', run: (v) => wordsOf(v).map((w) => w.toLowerCase()).join('-') },
  'constant-case': { label: 'CONSTANT_CASE', run: (v) => wordsOf(v).map((w) => w.toUpperCase()).join('_') },
  'dot-case': { label: 'dot.case', run: (v) => wordsOf(v).map((w) => w.toLowerCase()).join('.') },
  'path-case': { label: 'path/case', run: (v) => wordsOf(v).map((w) => w.toLowerCase()).join('/') },
  'sentence-case': { label: 'Sentence case', run: (v) => v.toLowerCase().replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (m) => m.toUpperCase()) },
  'uppercase': { label: 'UPPERCASE', run: (v) => v.toUpperCase() },
  'lowercase': { label: 'lowercase', run: (v) => v.toLowerCase() },
  'title-case': { label: 'Title Case', run: (v) => v.replace(/\b\w+/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase()) },
  'case-converter': { label: 'All formats', run: (v) => ['camelCase', 'PascalCase', 'snake_case', 'kebab-case', 'CONSTANT_CASE'].map((n) => n).join('\n') }
};
const CASE_IDS = ['case-converter', 'camel-case', 'pascal-case', 'snake-case', 'kebab-case', 'constant-case', 'dot-case', 'path-case', 'sentence-case', 'uppercase', 'lowercase', 'title-case'];
for (const id of CASE_IDS) {
  TX[id] = {
    r: () => `${txArea('txIn', 'Input Text', 'convert this text to any case you need')}${txOut}${txCopy}`,
    m: (el, tool, ctx) => {
      const inp = el.querySelector('#txIn'), out = el.querySelector('#txOut');
      const ops = id === 'case-converter' ? Object.entries(CASE_OPS).slice(0, 11) : [[id, CASE_OPS[id]]];
      const run = () => {
        out.value = ops.map(([k, op]) => (id === 'case-converter' ? op.label + ': ' : '') + op.run(inp.value)).join('\n');
      };
      inp.addEventListener('input', run);
      el.querySelector('#txCopy').onclick = () => ctx.copyText(out.value);
      run();
    }
  };
}

/* --- Analyzer --- */
TX['text-analyzer'] = {
  r: () => `${txArea('txIn', 'Text to analyze', 'Paste any text to see its reading statistics. The numbers update as you type.')}${txOut}${txCopy}${txSt}`,
  m: (el, tool, ctx) => txWire(el, tool, ctx, (v) => {
    const words = v.trim() ? v.trim().split(/\s+/) : [];
    const sentences = v.split(/[.!?]+/).filter((s) => s.trim()).length;
    const syl = words.reduce((p, w) => p + Math.max(1, (w.toLowerCase().match(/[aeiouy]+/g) || []).length), 0);
    const flesch = words.length && sentences ? Math.round(206.835 - 1.015 * (words.length / sentences) - 84.6 * (syl / words.length)) : 0;
    const top = {};
    for (const w of words) { const k = w.toLowerCase().replace(/[^a-z0-9']/g, ''); if (k.length > 3) top[k] = (top[k] || 0) + 1; }
    const topList = Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([w, n]) => `${w} ×${n}`).join(', ');
    return {
      text: `Top words: ${topList || '—'}\n\nReading time: ~${Math.max(1, Math.round(words.length / 200))} min · Speaking: ~${Math.max(1, Math.round(words.length / 130))} min`,
      stats: boxes([['Words', words.length], ['Characters', v.length], ['Sentences', sentences], ['Paragraphs', v.split(/\n\s*\n/).filter((p) => p.trim()).length], ['Avg word len', words.length ? (v.replace(/\s/g, '').length / words.length).toFixed(1) : 0], ['Flesch ease', flesch]])
    };
  })
};

/* --- LaTeX editor: live preview of common LaTeX constructs, .tex export,
       PDF via the browser print dialog (no TeX upload, runs locally). --- */
function latexToHtml(src) {
  let h = src
    .replace(/\\begin\{(verbatim|lstlisting)\}([\s\S]*?)\\end\{\1\}/g, (m, t, c) => `<pre>${c.replace(/</g, '&lt;')}</pre>`)
    .replace(/\\begin\{itemize\}([\s\S]*?)\\end\{itemize\}/g, (m, c) => '<ul>' + [...c.matchAll(/\\item\s+(.+)/g)].map((x) => `<li>${x[1]}</li>`).join('') + '</ul>')
    .replace(/\\begin\{enumerate\}([\s\S]*?)\\end\{enumerate\}/g, (m, c) => '<ol>' + [...c.matchAll(/\\item\s+(.+)/g)].map((x) => `<li>${x[1]}</li>`).join('') + '</ol>')
    .replace(/\\(sub)*section\{([^}]*)\}/g, (m, sub, t) => sub ? `<h3>${t}</h3>` : `<h2>${t}</h2>`)
    .replace(/\\title\{([^}]*)\}/g, '<h1>$1</h1>')
    .replace(/\\textbf\{([^{}]*)\}/g, '<strong>$1</strong>')
    .replace(/\\textit\{([^{}]*)\}/g, '<em>$1</em>')
    .replace(/\\emph\{([^{}]*)\}/g, '<em>$1</em>')
    .replace(/\\underline\{([^{}]*)\}/g, '<u>$1</u>')
    .replace(/\\texttt\{([^{}]*)\}/g, '<code>$1</code>')
    .replace(/\$\$([^$]+)\$\$/g, '<div style="text-align:center;font-family:serif;font-style:italic;">$1</div>')
    .replace(/\$([^$\n]+)\$/g, '<em style="font-family:serif;">$1</em>')
    .replace(/\\\\\s*$/gm, '<br/>')
    .replace(/\\%/g, '%').replace(/\\&/g, '&').replace(/(?<!\\)%.*$/gm, '');
  return h;
}
TX['latex-editor'] = {
  r: () => `
    ${txArea('txIn', 'LaTeX Source', '\\title{My Document}\n\\section{Introduction}\nThis is \\textbf{bold} and \\textit{italic} text with math $E = mc^2$.\n\\begin{itemize}\n  \\item First point\n  \\item Second point\n\\end{itemize}\n% comments are ignored in the preview')}
    <div class="modal-actions">
      <button type="button" id="txPrint" class="btn btn-yellow">Export PDF (via Print)</button>
      <button type="button" id="txDownload" class="btn btn-white">Download .tex</button>
      <button type="button" id="txCopy" class="btn btn-lavender">Copy Source</button>
    </div>
    <label class="field-label">Live Preview (common LaTeX constructs; the % comment is ignored)</label>
    <div id="txPrev" class="preview-box" style="min-height:120px;text-align:left;font-family:serif;line-height:1.6;"></div>
    <div id="txStats" class="status-line">Preview covers sectioning, emphasis, lists, math delimiters and verbatim. Full TeX typesetting is not performed in the browser.</div>`,
  m: (el, tool, { copyText, escapeHtml }) => {
    const inp = el.querySelector('#txIn'), prev = el.querySelector('#txPrev');
    const run = () => { prev.innerHTML = latexToHtml(inp.value); };
    inp.addEventListener('input', run);
    el.querySelector('#txCopy').onclick = () => copyText(inp.value);
    el.querySelector('#txDownload').onclick = () => {
      const url = URL.createObjectURL(new Blob([inp.value], { type: 'text/x-tex' }));
      const a = document.createElement('a'); a.href = url; a.download = 'document.tex'; a.click();
      URL.revokeObjectURL(url);
    };
    el.querySelector('#txPrint').onclick = () => {
      const w = window.open('', '_blank', 'width=760,height=640');
      if (w) {
        w.document.write(`<html><head><title>PDF export</title><style>body{font-family:'Georgia',serif;line-height:1.6;padding:40px;max-width:640px;margin:auto;}</style></head><body>${latexToHtml(inp.value)}</body></html>`);
        w.document.close(); setTimeout(() => w.print(), 200);
      }
    };
    run();
  }
};

const TEXT_ENGINE_CUSTOM = TX;

/* --- Late additions: markdown utility tools --- */
const mdHtmlInline = (src) => src
  .replace(/^### (.+)$/gm, '<h4>$1</h4>').replace(/^## (.+)$/gm, '<h3>$1</h3>').replace(/^# (.+)$/gm, '<h2>$1</h2>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>')
  .replace(/`([^`]+)`/g, '<code>$1</code>').replace(/^[-*] (.+)$/gm, '<li>$1</li>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
TX['markdown-to-html'] = {
  r: () => `${txArea('txIn', 'Markdown input', '# Title\n\nSome **bold** and *italic* text with a [link](https://toolkraft.cc).\n\n- item one\n- item two')}${txOut}${txCopy}${txSt}`,
  m: (el, tool, ctx) => txWire(el, tool, ctx, (v) => {
    const html = mdHtmlInline(v).replace(/(<li>[\s\S]*?<\/li>)(?![\s\S]*?<li>)/, '$1\n</ul>').replace(/(^|\n)((?!<)[^\n]+)/g, (m, p, t) => /\n/.test(m) ? m : m);
    const wrapped = html.replace(/(?:^|\n)((?:<li>[\s\S]*?<\/li>\n?)+)/g, '\n<ul>$1</ul>\n');
    return { text: wrapped.trim(), stats: boxes([['Markdown chars', v.length], ['HTML chars', wrapped.length]]) };
  })
};
TX['markdown-toc'] = {
  r: () => `${txArea('txIn', 'Markdown input', '# Install\n## Requirements\n## Usage\n### CLI flags\n### Config file\n# License')}${txOut}${txCopy}${txSt}`,
  m: (el, tool, ctx) => txWire(el, tool, ctx, (v) => {
    const heads = [...v.matchAll(/^(#{1,4})\s+(.+)$/gm)];
    const toc = heads.map(([, hashes, title]) => {
      const level = hashes.length;
      const anchor = title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
      return { level, title, anchor, plain: title };
    });
    return {
      text: toc.map((t) => `${'  '.repeat(t.level - 1)}- [${t.plain}](#${t.anchor})`).join('\n'),
      stats: boxes([['Headings', toc.length], ['Max depth', toc.length ? Math.max(...toc.map((t) => t.level)) : 0]])
    };
  })
};
TX['markdown-link-extractor'] = {
  r: () => `${txArea('txIn', 'Markdown input', 'See [the guide](https://toolkraft.cc/guides/) and [Merge PDF](/tools/pdf-merge/).\n\n![logo](/og-image.png)')}${txOut}${txCopy}${txSt}`,
  m: (el, tool, ctx) => txWire(el, tool, ctx, (v) => {
    const links = [...v.matchAll(/\[([^\]]*)\]\(([^)]+)\)/g)].map((m) => ({ text: m[1], url: m[2] }));
    const imgs = [...v.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)].map((m) => m[2]);
    return {
      text: links.map((l) => `${l.text || '(no text)'} → ${l.url}`).join('\n'),
      stats: boxes([['Links', links.length], ['Images', imgs.length]])
    };
  })
};
TX['markdown-diff'] = {
  r: () => `<div class="row-2">${txArea('txA2', 'Original markdown', '# Title\n\nSome **bold** text.\n\n- item one')}${txArea('txB2', 'Changed markdown', '# Title\n\nSome *bold-italic* text.\n\n- item one\n- item two')}</div>
    <div id="txStats" class="status-line"></div>
    <div id="txPrev2" class="preview-box" style="text-align:left;font-family:monospace;"></div>`,
  m: (el, tool, { copyText, escapeHtml }) => {
    const a = el.querySelector('#txA2'), b = el.querySelector('#txB2'), st = el.querySelector('#txStats'), prev = el.querySelector('#txPrev2');
    const run = () => {
      const la = a.value.split('\n'), lb = b.value.split('\n');
      const dp = Array.from({ length: la.length + 1 }, () => new Array(lb.length + 1).fill(0));
      for (let i = la.length - 1; i >= 0; i--) for (let j = lb.length - 1; j >= 0; j--) dp[i][j] = la[i] === lb[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      let i = 0, j = 0, add = 0, rem = 0; const rows = [];
      while (i < la.length && j < lb.length) {
        if (la[i] === lb[j]) { rows.push([' ', la[i]]); i++; j++; }
        else if (dp[i + 1][j] >= dp[i][j + 1]) { rows.push(['-', la[i]]); rem++; i++; }
        else { rows.push(['+', lb[j]]); add++; j++; }
      }
      while (i < la.length) { rows.push(['-', la[i++]]); rem++; }
      while (j < lb.length) { rows.push(['+', lb[j++]]); add++; }
      st.innerHTML = `<span class="badge-pass">+${add} lines</span> <span class="badge-fail">-${rem} lines</span>`;
      prev.innerHTML = rows.map(([s, l]) => `<div style="white-space:pre-wrap;">${s === '+' ? '<span style="background:#d9ffe1;">+ </span>' : s === '-' ? '<span style="background:#ffd9d9;">- </span>' : '  '}${l.replace(/</g, '&lt;')}</div>`).join('');
    };
    a.addEventListener('input', run); b.addEventListener('input', run); run();
  }
};
