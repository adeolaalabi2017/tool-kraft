function modeForDev(id) {
  if (id.includes('json')) return 'json';
  if (id.includes('regex')) return 'regex';
  if (id.includes('jwt')) return 'jwt';
  if (id.includes('sql')) return 'sql';
  if (id.includes('css')) return 'css';
  if (id.includes('cron')) return 'cron';
  if (id.includes('http')) return 'http';
  if (id.includes('query') || id.includes('url-parser')) return 'query';
  if (id.includes('url')) return 'url';
  if (id.includes('html') && id.includes('entit')) return 'entity';
  if (id.includes('key')) return 'keycode';
  if (id.includes('chmod')) return 'chmod';
  if (id.includes('ip') || id.includes('cidr') || id.includes('subnet')) return 'cidr';
  if (id.includes('base64')) return 'base64';
  if (id.includes('hash') || id.includes('sha') || id.includes('hmac')) return 'hash';
  if (id.includes('uuid') || id.includes('nanoid') || id.includes('ulid')) return 'uuid';
  return 'json';
}

export function render(tool, init) {
  const mode = modeForDev(tool.id);
  if (mode === 'regex') {
    return `
      <div class="row-2">
        <div><label class="field-label">Pattern</label><input id="dvPat" class="input" value="\\b[A-Z]{2,}\\b" /></div>
        <div><label class="field-label">Flags</label><input id="dvFlg" class="input" value="g" /></div>
      </div>
      <label class="field-label">Test String</label>
      <textarea id="dvIn" class="textarea">TOOL KRAFT runs JSON, CSS, and JWT tools 100% locally.</textarea>
      <div id="dvSt" class="status-line"></div>
      <div id="dvPrev" class="preview-box"></div>
    `;
  }
  if (mode === 'jwt') {
    const val = typeof init === 'string' && init.trim() ? init.trim() : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlRvb2wgS3JhZnQiLCJpYXQiOjE3MDAwMDAwMDB9.sig';
    return `
      <label class="field-label">JWT Token</label>
      <textarea id="dvIn" class="textarea">${val}</textarea>
      <div id="dvSt" class="status-line"></div>
      <div class="row-2">
        <div><label class="field-label">Header</label><textarea id="dvH" class="textarea" readonly></textarea></div>
        <div><label class="field-label">Payload</label><textarea id="dvP" class="textarea" readonly></textarea></div>
      </div>
    `;
  }
  if (mode === 'cron') {
    return `
      <label class="field-label">5-Field Cron Expression</label>
      <input id="dvIn" class="input" value="*/15 9-17 * * 1-5" />
      <div class="modal-actions">
        <button type="button" class="btn btn-white" data-c="*/5 * * * *">Every 5m</button>
        <button type="button" class="btn btn-white" data-c="0 0 * * *">Midnight</button>
        <button type="button" class="btn btn-white" data-c="0 9 * * 1-5">Weekdays 9am</button>
      </div>
      <div id="dvPrev" class="preview-box"></div>
    `;
  }
  if (mode === 'chmod') {
    return `
      <label class="field-label">Octal Permissions (e.g. 755, 644)</label>
      <input id="dvIn" class="input" value="755" maxlength="3" style="max-width:140px;" />
      <div id="dvPrev" class="preview-box"></div>
    `;
  }
  if (mode === 'cidr') {
    return `
      <label class="field-label">IPv4 / CIDR (e.g. 192.168.1.0/24)</label>
      <input id="dvIn" class="input" value="192.168.1.0/24" />
      <div id="dvSt" class="stat-grid"></div>
    `;
  }
  if (mode === 'keycode') {
    return `<div id="dvBox" tabindex="0" class="keycode-box">Click &amp; press any key...</div><div id="dvSt" class="stat-grid"></div>`;
  }
  if (mode === 'http') {
    return `<input id="dvIn" class="input" placeholder="Filter status code (404, 200, gateway)..." /><div id="dvList" class="status-list"></div>`;
  }
  if (mode === 'uuid') {
    return `
      <div class="modal-actions">
        <button type="button" id="dvU" class="btn btn-yellow">Generate 5 UUIDs</button>
        <button type="button" id="dvC" class="btn btn-lavender">Copy</button>
      </div>
      <textarea id="dvOut" class="textarea" readonly></textarea>
    `;
  }
  if (mode === 'hash') {
    return `
      <label class="field-label">Input Text</label>
      <textarea id="dvIn" class="textarea">toolkraft.app</textarea>
      <div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy SHA-256</button></div>
      <label class="field-label">SHA-256</label><input id="dv256" class="input" readonly />
      <label class="field-label">SHA-512</label><input id="dv512" class="input" readonly />
      <label class="field-label">SHA-1</label><input id="dv1" class="input" readonly />
    `;
  }
  const initVal = typeof init === 'string' ? init : (
    mode === 'sql' ? 'select id, name from users where active = 1 order by name desc limit 20;' :
    mode === 'css' ? '.card { border: 2px solid #000; background: #ffe135; }' :
    mode === 'url' ? 'https://toolkraft.app/?q=hello world&local=true' :
    mode === 'entity' ? '<div class="box">Tool Kraft & Co.</div>' :
    mode === 'base64' ? 'Hello Tool Kraft!' :
    '{"name":"Tool Kraft","tools":576,"local":true}'
  );
  return `
    <label class="field-label">Input</label>
    <textarea id="dvIn" class="textarea">${initVal}</textarea>
    <div class="modal-actions">
      <button type="button" id="dvA" class="btn btn-yellow">${mode === 'url' || mode === 'entity' || mode === 'base64' ? 'Encode' : 'Format / Run'}</button>
      <button type="button" id="dvB" class="btn btn-white">${mode === 'url' || mode === 'entity' || mode === 'base64' ? 'Decode' : 'Minify / Alt'}</button>
      <button type="button" id="dvC" class="btn btn-lavender">Copy Output</button>
    </div>
    <div id="dvSt" class="status-line"></div>
    <label class="field-label">Output</label>
    <textarea id="dvOut" class="textarea" readonly></textarea>
  `;
}

export function mount(el, tool, { copyText, escapeHtml }) {
  const mode = modeForDev(tool.id);
  if (mode === 'regex') {
    const p = el.querySelector('#dvPat'), f = el.querySelector('#dvFlg'), i = el.querySelector('#dvIn'), st = el.querySelector('#dvSt'), pr = el.querySelector('#dvPrev');
    const run = () => {
      try {
        const re = new RegExp(p.value, f.value.includes('g') ? f.value : f.value + 'g');
        const m = [...i.value.matchAll(re)];
        st.innerHTML = `<span class="badge-pass">${m.length} MATCHES</span>`;
        let html = '', last = 0;
        for (const x of m) {
          if (!x[0].length) continue;
          html += escapeHtml(i.value.slice(last, x.index)) + `<mark class="rx-mark">${escapeHtml(x[0])}</mark>`;
          last = x.index + x[0].length;
        }
        pr.innerHTML = html + escapeHtml(i.value.slice(last));
      } catch (e) { st.innerHTML = `<span class="badge-fail">${escapeHtml(e.message)}</span>`; }
    };
    p.oninput = f.oninput = i.oninput = run; run(); return;
  }
  if (mode === 'jwt') {
    const inp = el.querySelector('#dvIn'), h = el.querySelector('#dvH'), p = el.querySelector('#dvP'), st = el.querySelector('#dvSt');
    const dec = (s) => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(s.length + (4 - s.length % 4) % 4, '=')))));
    const run = () => {
      try {
        const pts = inp.value.trim().split('.');
        h.value = JSON.stringify(dec(pts[0]), null, 2);
        const pay = dec(pts[1]);
        p.value = JSON.stringify(pay, null, 2);
        st.innerHTML = '<span class="badge-pass">DECODED LOCALLY</span>';
      } catch (e) { st.innerHTML = `<span class="badge-fail">${escapeHtml(e.message)}</span>`; }
    };
    inp.oninput = run; run(); return;
  }
  if (mode === 'cron') {
    const inp = el.querySelector('#dvIn'), pr = el.querySelector('#dvPrev');
    const run = () => {
      const pts = inp.value.trim().split(/\s+/);
      pr.innerHTML = pts.length === 5 ? `<strong>Schedule:</strong> min(${escapeHtml(pts[0])}), hour(${escapeHtml(pts[1])}), dom(${escapeHtml(pts[2])}), month(${escapeHtml(pts[3])}), dow(${escapeHtml(pts[4])})` : '<span class="badge-fail">Need 5 fields</span>';
    };
    el.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { inp.value = b.dataset.c; run(); }; });
    inp.oninput = run; run(); return;
  }
  if (mode === 'chmod') {
    const inp = el.querySelector('#dvIn'), pr = el.querySelector('#dvPrev');
    const sym = (n) => ((n & 4) ? 'r' : '-') + ((n & 2) ? 'w' : '-') + ((n & 1) ? 'x' : '-');
    const run = () => {
      const s = inp.value.replace(/[^0-7]/g, '').slice(0, 3).padEnd(3, '0');
      pr.innerHTML = `<strong>Symbolic:</strong> <code>-${sym(s[0])}${sym(s[1])}${sym(s[2])}</code>`;
    };
    inp.oninput = run; run(); return;
  }
  if (mode === 'cidr') {
    const inp = el.querySelector('#dvIn'), st = el.querySelector('#dvSt');
    const run = () => {
      const [ip, bitsStr] = inp.value.split('/');
      const bits = parseInt(bitsStr, 10);
      const oct = ip.split('.').map(Number);
      if (oct.length !== 4 || oct.some((x) => Number.isNaN(x) || x < 0 || x > 255) || Number.isNaN(bits) || bits < 0 || bits > 32) {
        st.innerHTML = '<span class="badge-fail">Invalid IPv4/CIDR</span>'; return;
      }
      const ipInt = ((oct[0] << 24) | (oct[1] << 16) | (oct[2] << 8) | oct[3]) >>> 0;
      const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0;
      const net = (ipInt & mask) >>> 0;
      const bc = (net | ~mask) >>> 0;
      const fmtIp = (v) => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255].join('.');
      st.innerHTML = `
        <div class="stat-box"><span>Network</span><strong>${fmtIp(net)}</strong></div>
        <div class="stat-box"><span>Broadcast</span><strong>${fmtIp(bc)}</strong></div>
        <div class="stat-box"><span>Hosts</span><strong>${bits >= 31 ? (bits === 32 ? 1 : 2) : (2 ** (32 - bits)) - 2}</strong></div>
      `;
    };
    inp.oninput = run; run(); return;
  }
  if (mode === 'keycode') {
    const box = el.querySelector('#dvBox'), st = el.querySelector('#dvSt');
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') return;
      e.preventDefault(); box.textContent = e.key === ' ' ? '(Space)' : e.key;
      st.innerHTML = `<div class="stat-box"><span>key</span><strong>${escapeHtml(e.key)}</strong></div><div class="stat-box"><span>code</span><strong>${escapeHtml(e.code)}</strong></div><div class="stat-box"><span>keyCode</span><strong>${e.keyCode}</strong></div>`;
    });
    setTimeout(() => box.focus(), 50); return;
  }
  if (mode === 'http') {
    const codes = [[200,'OK'],[201,'Created'],[204,'No Content'],[301,'Moved Permanently'],[304,'Not Modified'],[400,'Bad Request'],[401,'Unauthorized'],[403,'Forbidden'],[404,'Not Found'],[429,'Too Many Requests'],[500,'Internal Server Error'],[502,'Bad Gateway'],[503,'Service Unavailable']];
    const inp = el.querySelector('#dvIn'), list = el.querySelector('#dvList');
    const draw = () => {
      const q = inp.value.toLowerCase();
      list.innerHTML = codes.filter(([c, t]) => `${c} ${t}`.toLowerCase().includes(q)).map(([c, t]) => `<button type="button" class="status-item" data-c="${c} ${t}"><strong>${c}</strong> ${t}</button>`).join('');
    };
    list.onclick = (e) => { const r = e.target.closest('[data-c]'); if (r) copyText(r.dataset.c); };
    inp.oninput = draw; draw(); return;
  }
  if (mode === 'uuid') {
    const out = el.querySelector('#dvOut');
    const gen = () => { out.value = Array.from({ length: 5 }, () => crypto.randomUUID()).join('\n'); };
    el.querySelector('#dvU').onclick = gen;
    el.querySelector('#dvC').onclick = () => copyText(out.value);
    gen(); return;
  }
  if (mode === 'hash') {
    const inp = el.querySelector('#dvIn'), h256 = el.querySelector('#dv256'), h512 = el.querySelector('#dv512'), h1 = el.querySelector('#dv1');
    const hex = async (alg) => Array.from(new Uint8Array(await crypto.subtle.digest(alg, new TextEncoder().encode(inp.value))), (b) => b.toString(16).padStart(2, '0')).join('');
    const run = async () => {
      const [d256, d512, d1] = await Promise.all([hex('SHA-256'), hex('SHA-512'), hex('SHA-1')]);
      h256.value = d256; h512.value = d512; h1.value = d1;
    };
    inp.oninput = run;
    el.querySelector('#dvC').onclick = () => copyText(h256.value);
    run(); return;
  }

  const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvOut'), st = el.querySelector('#dvSt');
  const runA = () => {
    try {
      if (mode === 'json') { out.value = JSON.stringify(JSON.parse(inp.value), null, 2); st.innerHTML = '<span class="badge-pass">VALID JSON</span>'; }
      else if (mode === 'url') out.value = encodeURIComponent(inp.value);
      else if (mode === 'entity') out.value = inp.value.replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
      else if (mode === 'base64') out.value = btoa(unescape(encodeURIComponent(inp.value)));
      else if (mode === 'sql') out.value = inp.value.replace(/\s+/g, ' ').replace(/\b(SELECT|FROM|WHERE|ORDER BY|LIMIT|GROUP BY|JOIN)\b/gi, (m) => `\n${m.toUpperCase()}`).trim();
      else if (mode === 'css') out.value = inp.value.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,])\s*/g, '$1').trim();
      else if (mode === 'query') { const u = new URL(inp.value.trim()); out.value = JSON.stringify(Object.fromEntries(u.searchParams.entries()), null, 2); }
    } catch (e) { out.value = e.message; st.innerHTML = `<span class="badge-fail">${escapeHtml(e.message)}</span>`; }
  };
  const runB = () => {
    try {
      if (mode === 'json') out.value = JSON.stringify(JSON.parse(inp.value));
      else if (mode === 'url') out.value = decodeURIComponent(inp.value);
      else if (mode === 'entity') out.value = new DOMParser().parseFromString(inp.value, 'text/html').documentElement.textContent;
      else if (mode === 'base64') out.value = decodeURIComponent(escape(atob(inp.value.trim())));
      else if (mode === 'css') out.value = inp.value.replace(/\{/g, ' {\n  ').replace(/;/g, ';\n  ').replace(/\}/g, '\n}');
      else runA();
    } catch (e) { out.value = e.message; }
  };
  el.querySelector('#dvA').onclick = runA;
  el.querySelector('#dvB').onclick = runB;
  el.querySelector('#dvC').onclick = () => copyText(out.value);
  runA();
}
