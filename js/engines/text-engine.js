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
    <textarea id="txIn" class="textarea">${typeof init === 'string' ? init : 'Tool Kraft runs 576 tools locally! Contact dev@toolkraft.app or 192.168.1.1.'}</textarea>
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
