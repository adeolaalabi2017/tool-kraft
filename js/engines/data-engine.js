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

export function render(_tool, init) {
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
