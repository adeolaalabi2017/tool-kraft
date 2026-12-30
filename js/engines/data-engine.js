export function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (!lines.length) return [];
  const split = (l) => {
    const res = []; let cur = '', inQ = false;
    for (let i = 0; i < l.length; i++) {
      const ch = l[i];
      if (ch === '"') {
        if (inQ && l[i + 1] === '"') { cur += '"'; i++; }
        else { inQ = !inQ; }
      } else if (ch === ',' && !inQ) {
        res.push(cur.trim()); cur = '';
      } else {
        cur += ch;
      }
    }
    res.push(cur.trim());
    return res;
  };
  const headers = split(lines[0]);
  return lines.slice(1).map((l) => {
    const vals = split(l);
    return headers.reduce((o, h, i) => { o[h || `col_${i}`] = vals[i] ?? ''; return o; }, {});
  });
}

function toRows(raw) {
  const t = raw.trim();
  if (!t) return [];
  if (t.startsWith('[') || t.startsWith('{')) {
    const parsed = JSON.parse(t);
    return Array.isArray(parsed) ? parsed : [parsed];
  }
  return parseCsv(t);
}

export function render(tool, init) {
  const custom = DTX[tool.id];
  if (custom && custom.r) return custom.r(tool, init);
  const sample = typeof init === 'string' ? init : 'name,score,team\nAlice,92,Core\nBob,84,UI\nCara,97,Core\nDan,78,Infra';
  return `
    <label class="field-label">Data Input (CSV or JSON Array)</label>
    <textarea id="dtIn" class="textarea">${sample}</textarea>
    <div class="modal-actions">
      <button type="button" id="dtJson" class="btn btn-yellow">→ JSON</button>
      <button type="button" id="dtCsv" class="btn btn-white">→ CSV</button>
      <button type="button" id="dtMd" class="btn btn-white">→ Markdown Table</button>
      <button type="button" id="dtSql" class="btn btn-white">→ SQL INSERT</button>
      <button type="button" id="dtDedup" class="btn btn-white">Dedupe</button>
      <button type="button" id="dtCopy" class="btn btn-lavender">Copy</button>
    </div>
    <div id="dtStats" class="stat-grid"></div>
    <canvas id="dtChart" width="560" height="140" style="width:100%;border:2px solid #000;border-radius:8px;background:#fff;display:none;"></canvas>
    <label class="field-label">Output</label>
    <textarea id="dtOut" class="textarea" readonly></textarea>
  `;
}

export function mount(el, tool, { copyText, escapeHtml }) {
  const custom = DTX[tool.id];
  if (custom && custom.m) return custom.m(el, tool, { copyText, escapeHtml });
  const inp = el.querySelector('#dtIn');
  const out = el.querySelector('#dtOut');
  const stats = el.querySelector('#dtStats');
  const chart = el.querySelector('#dtChart');

  const getRows = () => {
    try { return toRows(inp.value); } catch (e) { out.value = 'Parse error: ' + e.message; return null; }
  };

  const updateStatsAndChart = (rows) => {
    if (!rows || !rows.length) { stats.innerHTML = ''; chart.style.display = 'none'; return; }
    const keys = [...new Set(rows.flatMap((r) => Object.keys(r)))];
    stats.innerHTML = `
      <div class="stat-box"><span>Rows</span><strong>${rows.length}</strong></div>
      <div class="stat-box"><span>Columns</span><strong>${keys.length}</strong></div>
      <div class="stat-box"><span>First Key</span><strong>${escapeHtml(keys[0]) || '-'}</strong></div>
    `;
    const numKey = keys.find((k) => rows.some((r) => r[k] !== '' && !Number.isNaN(Number(r[k]))));
    if (numKey) {
      chart.style.display = 'block';
      const ctx = chart.getContext('2d');
      ctx.clearRect(0, 0, chart.width, chart.height);
      const vals = rows.slice(0, 12).map((r) => Number(r[numKey]) || 0);
      const max = Math.max(1, ...vals);
      const bw = Math.floor((chart.width - 40) / vals.length);
      vals.forEach((v, i) => {
        const bh = Math.round((v / max) * 95);
        const x = 20 + i * bw;
        const y = 120 - bh;
        ctx.fillStyle = '#FFE135';
        ctx.fillRect(x + 4, y, Math.max(8, bw - 8), bh);
        ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
        ctx.strokeRect(x + 4, y, Math.max(8, bw - 8), bh);
      });
    } else {
      chart.style.display = 'none';
    }
  };

  const runJson = () => {
    const rows = getRows(); if (!rows) return;
    out.value = JSON.stringify(rows, null, 2);
    updateStatsAndChart(rows);
  };
  const runCsv = () => {
    const rows = getRows(); if (!rows || !rows.length) return;
    const keys = [...new Set(rows.flatMap((r) => Object.keys(r)))];
    out.value = [keys.join(','), ...rows.map((r) => keys.map((k) => `"${String(r[k] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
    updateStatsAndChart(rows);
  };
  const runMd = () => {
    const rows = getRows(); if (!rows || !rows.length) return;
    const keys = [...new Set(rows.flatMap((r) => Object.keys(r)))];
    out.value = [`| ${keys.join(' | ')} |`, `| ${keys.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${keys.map((k) => r[k] ?? '').join(' | ')} |`)].join('\n');
    updateStatsAndChart(rows);
  };
  const runSql = () => {
    const rows = getRows(); if (!rows || !rows.length) return;
    const keys = [...new Set(rows.flatMap((r) => Object.keys(r)))];
    const cols = keys.map((k) => `"${k.replace(/"/g, '""')}"`).join(', ');
    out.value = rows.map((r) => `INSERT INTO data (${cols}) VALUES (${keys.map((k) => `'${String(r[k] ?? '').replace(/'/g, "''")}'`).join(', ')});`).join('\n');
    updateStatsAndChart(rows);
  };

  el.querySelector('#dtJson').onclick = runJson;
  el.querySelector('#dtCsv').onclick = runCsv;
  el.querySelector('#dtMd').onclick = runMd;
  el.querySelector('#dtSql').onclick = runSql;
  el.querySelector('#dtDedup').onclick = () => {
    const rows = getRows(); if (!rows) return;
    const uniq = [...new Map(rows.map((r) => [JSON.stringify(r), r])).values()];
    out.value = JSON.stringify(uniq, null, 2);
    updateStatsAndChart(uniq);
  };
  el.querySelector('#dtCopy').onclick = () => copyText(out.value);

  if (tool.id.includes('csv') && !tool.id.includes('to-csv')) runJson();
  else if (tool.id.includes('markdown')) runMd();
  else if (tool.id.includes('sql')) runSql();
  else runJson();
}

/* ==========================================================================
   Per-tool implementations for ids that previously fell through to the
   generic CSV/JSON converter UI. Checked before the legacy dispatch.
   ========================================================================== */
const DTX = {};
const dtArea = (id, label, val = '') =>
  `<label class="field-label">${label}</label><textarea id="${id}" class="textarea">${String(val).replace(/</g, '&lt;')}</textarea>`;
const dtOut = '<label class="field-label">Output</label><textarea id="dtOut" class="textarea" readonly style="min-height:180px;"></textarea>';
const dtCopy = '<div class="modal-actions"><button type="button" id="dtCopy2" class="btn btn-lavender">Copy Output</button></div>';
const dtSt = '<div id="dtStats" class="stat-grid"></div>';
const dtBoxes = (items) => items.map(([l, v]) => `<div class="stat-box"><span>${l}</span><strong>${v}</strong></div>`).join('');
function dtWire(el, { copyText }, run) {
  const inp = el.querySelector('#dtIn') || el.querySelector('#dtA'), out = el.querySelector('#dtOut');
  const apply = () => { const r = run(inp.value); out.value = r.text; if (r.stats) el.querySelector('#dtStats').innerHTML = r.stats; };
  inp.addEventListener('input', apply);
  el.querySelector('#dtCopy2').onclick = () => copyText(out.value);
  apply();
}
const DT = DTX;

const dtJsonSample = '{\n  "name": "Tool Kraft",\n  "tools": 576,\n  "local": true,\n  "tags": ["pdf", "image", "data"]\n}';
DT['json-formatter'] = {
  r: () => `${dtArea('dtIn', 'JSON input', dtJsonSample)}<div class="modal-actions"><button type="button" id="dtB" class="btn btn-white">Minify</button></div>${dtOut}${dtCopy}${dtSt}`,
  m: (el, tool, { copyText }) => {
    const inp = el.querySelector('#dtIn'), out = el.querySelector('#dtOut'), st = el.querySelector('#dtStats');
    const run = (min) => {
      try {
        const o = JSON.parse(inp.value);
        out.value = JSON.stringify(o, min ? null : undefined, min ? undefined : 2);
        st.innerHTML = dtBoxes([['Status', '<span class="badge-pass">Valid JSON</span>'], ['Top-level type', Array.isArray(o) ? 'array (' + o.length + ')' : typeof o]]);
      } catch (e) {
        const m = /position (\d+)/.exec(e.message);
        let loc = '';
        if (m) { const upto = inp.value.slice(0, +m[1]); const line = upto.split('\n').length; const col = upto.length - upto.lastIndexOf('\n'); loc = ` around line ${line}, column ${col}`; }
        out.value = '';
        st.innerHTML = dtBoxes([['Status', '<span class="badge-fail">Invalid JSON</span> ' + loc]]);
      }
    };
    inp.addEventListener('input', () => run(false));
    el.querySelector('#dtB').onclick = () => run(true);
    el.querySelector('#dtCopy2').onclick = () => copyText(out.value);
    run(false);
  }
};
DT['json-validator'] = {
  r: () => `${dtArea('dtIn', 'JSON to validate', '{ "ok": true, "count": 576 }')}${dtSt}${dtOut}${dtCopy}`,
  m: (el, tool, { copyText }) => {
    const inp = el.querySelector('#dtIn'), out = el.querySelector('#dtOut'), st = el.querySelector('#dtStats');
    const run = () => {
      try {
        const o = JSON.parse(inp.value);
        st.innerHTML = dtBoxes([['Status', '<span class="badge-pass">Valid JSON</span>'], ['Size', inp.value.length + ' chars']]);
        out.value = '✔ Valid JSON — parsed as ' + (Array.isArray(o) ? 'array of ' + o.length : typeof o);
      } catch (e) {
        const m = /position (\d+)/.exec(e.message);
        let loc = 'unknown position';
        if (m) { const upto = inp.value.slice(0, +m[1]); const line = upto.split('\n').length; const col = upto.length - upto.lastIndexOf('\n'); loc = `line ${line}, column ${col}`; }
        st.innerHTML = dtBoxes([['Status', '<span class="badge-fail">Syntax error</span>']]);
        out.value = `✘ ${e.message}\nLocation: ${loc}\n\nThe line above points at the first invalid character.`;
      }
    };
    inp.addEventListener('input', run);
    el.querySelector('#dtCopy2').onclick = () => copyText(out.value);
    run();
  }
};
DT['json-viewer'] = {
  r: () => `${dtArea('dtIn', 'JSON input', dtJsonSample)}<div id="dtPrev" class="preview-box" style="text-align:left;"></div>${dtSt}`,
  m: (el, tool, { copyText }) => {
    const inp = el.querySelector('#dtIn'), prev = el.querySelector('#dtPrev'), st = el.querySelector('#dtStats');
    const render = (val, key, depth) => {
      const pad = '&nbsp;'.repeat(depth * 3);
      const label = key !== undefined ? `<strong>${key}</strong>: ` : '';
      if (val === null) return `${pad}${label}<em>null</em><br/>`;
      if (Array.isArray(val)) return `${pad}${label}[${val.length}]<br/>` + val.map((v, i) => render(v, i, depth + 1)).join('');
      if (typeof val === 'object') return `${pad}${label}{${Object.keys(val).length}}<br/>` + Object.entries(val).map(([k, v]) => render(v, k, depth + 1)).join('');
      return `${pad}${label}<strong style="color:${typeof val === 'number' ? '#00a8b5' : 'inherit'}">${String(val).replace(/</g, '&lt;')}</strong><br/>`;
    };
    const run = () => {
      try {
        const o = JSON.parse(inp.value);
        prev.innerHTML = render(o, undefined, 0);
        st.innerHTML = dtBoxes([['Status', '<span class="badge-pass">Valid</span>']]);
      } catch (e) {
        prev.innerHTML = '<em>Invalid JSON — fix the syntax to see the tree.</em>';
        st.innerHTML = dtBoxes([['Status', '<span class="badge-fail">Invalid</span>']]);
      }
    };
    inp.addEventListener('input', run); run();
  }
};
DT['json-diff'] = {
  r: () => `<div class="row-2">${dtArea('dtA', 'JSON A', '{"a": 1, "b": {"x": [1, 2, 3]}, "c": "keep"}')}${dtArea('dtB', 'JSON B', '{"a": 1, "b": {"x": [1, 2, 4]}, "d": "new"}')}</div>${dtSt}${dtOut}${dtCopy}`,
  m: (el, tool, { copyText }) => {
    const a = el.querySelector('#dtA'), b = el.querySelector('#dtB'), st = el.querySelector('#dtStats'), out = el.querySelector('#dtOut');
    const flat = (o, pre = '', acc = {}) => {
      if (o === null || typeof o !== 'object') { acc[pre || '$'] = o; return acc; }
      if (Array.isArray(o)) o.forEach((v, i) => flat(v, `${pre}[${i}]`, acc));
      else Object.entries(o).forEach(([k, v]) => flat(v, pre ? `${pre}.${k}` : k, acc));
      return acc;
    };
    const run = () => {
      try {
        const fa = flat(JSON.parse(a.value)), fb = flat(JSON.parse(b.value));
        const keys = [...new Set([...Object.keys(fa), ...Object.keys(fb)])].sort();
        const lines = [];
        let add = 0, rem = 0, chg = 0;
        for (const k of keys) {
          if (!(k in fa)) { lines.push(`+ ${k} = ${JSON.stringify(fb[k])}`); add++; }
          else if (!(k in fb)) { lines.push(`- ${k} = ${JSON.stringify(fa[k])}`); rem++; }
          else if (JSON.stringify(fa[k]) !== JSON.stringify(fb[k])) { lines.push(`~ ${k}: ${JSON.stringify(fa[k])} → ${JSON.stringify(fb[k])}`); chg++; }
        }
        out.value = lines.join('\n') || 'Documents are identical.';
        st.innerHTML = dtBoxes([['Added', add], ['Removed', rem], ['Changed', chg]]);
      } catch (e) { out.value = 'Parse error: ' + e.message; }
    };
    a.addEventListener('input', run); b.addEventListener('input', run);
    el.querySelector('#dtCopy2').onclick = () => copyText(out.value);
    run();
  }
};
DT['json-schema'] = {
  r: () => `${dtArea('dtIn', 'Sample JSON data', '{"id": 1, "name": "pdf-merge", "local": true, "tags": ["pdf", "local"]}')}${dtOut}${dtCopy}${dtSt}`,
  m: (el, tool, { copyText }) => {
    const inp = el.querySelector('#dtIn'), out = el.querySelector('#dtOut'), st = el.querySelector('#dtStats');
    const infer = (v) => {
      if (v === null) return { type: ['object', 'null'] };
      if (Array.isArray(v)) {
        const itemTypes = [...new Set(v.map((x) => x === null ? 'null' : Array.isArray(x) ? 'array' : typeof x))];
        const sch = { type: 'array' };
        if (v.length && itemTypes.length === 1 && itemTypes[0] === 'object') sch.items = { type: 'object', properties: Object.fromEntries(Object.entries(v[0]).map(([k, x]) => [k, infer(x)])) };
        else if (v.length && itemTypes.length === 1) sch.items = { type: itemTypes[0] };
        return sch;
      }
      if (typeof v === 'object') return { type: 'object', properties: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, infer(x)])), required: Object.keys(v) };
      if (typeof v === 'number') return { type: Number.isInteger(v) ? 'integer' : 'number' };
      return { type: typeof v };
    };
    const run = () => {
      try {
        const o = JSON.parse(inp.value);
        out.value = JSON.stringify({ $schema: 'https://json-schema.org/draft/2020-12/schema', ...infer(o) }, null, 2);
        st.innerHTML = dtBoxes([['Status', '<span class="badge-pass">Schema inferred</span>']]);
      } catch (e) { out.value = 'Parse error: ' + e.message; }
    };
    inp.addEventListener('input', run);
    el.querySelector('#dtCopy2').onclick = () => copyText(out.value);
    run();
  }
};
const dtStatsRender = (kind) => `${dtArea('dtIn', 'Numbers (one per line, or comma/space separated)', kind === 'pct' ? '35\n42\n58\n61\n77\n84\n92\n15\n23\n49\n55\n68' : '12\n18\n24\n31\n45\n52\n67\n71\n89\n94')}${dtOut}${dtCopy}${dtSt}`;
function dtStatsMount(kind) {
  return (el, tool, { copyText }) => {
    const inp = el.querySelector('#dtIn'), out = el.querySelector('#dtOut'), st = el.querySelector('#dtStats');
    const run = () => {
      const a = inp.value.split(/[\s,]+/).map(Number).filter((x) => Number.isFinite(x));
      if (!a.length) { out.value = ''; st.innerHTML = ''; return; }
      const s = [...a].sort((x, y) => x - y);
      const mean = a.reduce((p, c) => p + c, 0) / a.length;
      const q = (p) => { const pos = (s.length - 1) * p, lo = Math.floor(pos), fr = pos - lo; return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * fr; };
      const varp = a.reduce((p, c) => p + (c - mean) ** 2, 0) / a.length;
      const vars = a.length > 1 ? a.reduce((p, c) => p + (c - mean) ** 2, 0) / (a.length - 1) : 0;
      const modes = [...a.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map())].filter(([, n]) => n > 1);
      let rows;
      if (kind === 'sd') rows = [['Count', a.length], ['Mean', mean.toFixed(4)], ['Population σ', Math.sqrt(varp).toFixed(4)], ['Population variance', varp.toFixed(4)], ['Sample s', Math.sqrt(vars).toFixed(4)], ['Sample variance', vars.toFixed(4)], ['Range', s[s.length - 1] - s[0]]];
      else if (kind === 'pct') {
        const pctl = (p) => q(p / 100).toFixed(2);
        const iqr = q(0.75) - q(0.25);
        const outlierLo = q(0.25) - 1.5 * iqr, outlierHi = q(0.75) + 1.5 * iqr;
        const outliers = a.filter((x) => x < outlierLo || x > outlierHi);
        rows = [['P10 / P25', pctl(10) + ' / ' + pctl(25)], ['P50 (median)', pctl(50)], ['P75 / P90', pctl(75) + ' / ' + pctl(90)], ['P99', pctl(99)], ['IQR', iqr.toFixed(3)], ['Outlier fences', outlierLo.toFixed(2) + ' – ' + outlierHi.toFixed(2)], ['Outliers', outliers.length ? outliers.join(', ') : 'none']];
      } else {
        rows = [['Count', a.length], ['Mean', mean.toFixed(4)], ['Median', s.length % 2 ? s[(s.length - 1) / 2] : ((s[s.length / 2 - 1] + s[s.length / 2]) / 2).toFixed(3)], ['Mode', modes.length ? modes.slice(0, 3).map(([x, n]) => `${x} ×${n}`).join(', ') : 'none'], ['Std deviation', Math.sqrt(varp).toFixed(4)], ['Min / Max', s[0] + ' / ' + s[s.length - 1]], ['Outliers (1.5 IQR)', a.filter((x) => x < q(0.25) - 1.5 * (q(0.75) - q(0.25)) || x > q(0.75) + 1.5 * (q(0.75) - q(0.25))).join(', ') || 'none']];
      }
      out.value = '';
      st.innerHTML = dtBoxes(rows);
    };
    inp.addEventListener('input', run);
    el.querySelector('#dtCopy2').onclick = () => copyText(out.value);
    run();
  };
}
DT['statistics-calculator'] = { r: () => dtStatsRender('stats'), m: dtStatsMount('stats') };
DT['standard-deviation'] = { r: () => dtStatsRender('sd'), m: dtStatsMount('sd') };
DT['percentile-calculator'] = { r: () => dtStatsRender('pct'), m: dtStatsMount('pct') };
const DATA_ENGINE_CUSTOM = DTX;
