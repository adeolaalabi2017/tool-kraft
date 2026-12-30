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
  const custom = DV[tool.id];
  if (custom && custom.r) return custom.r(tool, init);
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
      <textarea id="dvIn" class="textarea">toolkraft.cc</textarea>
      <div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy SHA-256</button></div>
      <label class="field-label">SHA-256</label><input id="dv256" class="input" readonly />
      <label class="field-label">SHA-512</label><input id="dv512" class="input" readonly />
      <label class="field-label">SHA-1</label><input id="dv1" class="input" readonly />
    `;
  }
  const initVal = typeof init === 'string' ? init : (
    mode === 'sql' ? 'select id, name from users where active = 1 order by name desc limit 20;' :
    mode === 'css' ? '.card { border: 2px solid #000; background: #ffe135; }' :
    mode === 'url' ? 'https://toolkraft.cc/?q=hello world&local=true' :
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
  const custom = DV[tool.id];
  if (custom && custom.m) return custom.m(el, tool, { copyText, escapeHtml });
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

/* ==========================================================================
   Per-tool implementations for ids that previously fell through to the
   generic JSON formatter UI. Checked before the legacy mode dispatch.
   ========================================================================== */
const DV = {};
const dvArea = (id, label, val = '') =>
  `<label class="field-label">${label}</label><textarea id="${id}" class="textarea">${String(val).replace(/</g, '&lt;').replace(/<\/textarea/gi, '&lt;/textarea')}</textarea>`;
const dvRow = (id, label, val = '', type = 'text') =>
  `<div><label class="field-label">${label}</label><input id="${id}" type="${type}" value="${String(val).replace(/"/g, '&quot;')}" class="input" /></div>`;
const dvOutArea = '<label class="field-label">Output</label><textarea id="dvOut" class="textarea" readonly></textarea>';
const dvSt = '<div id="dvSt" class="status-line"></div>';
const dvStatOut = '<div id="dvSt2" class="stat-grid"></div>';
const selField = (id, label, opts, val) =>
  `<div><label class="field-label">${label}</label><select id="${id}" class="input">${opts.map(([v, l]) => `<option value="${v}" ${String(v) === String(val) ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`;
const numField = (id, label, val = '0', step = 'any') =>
  `<div><label class="field-label">${label}</label><input id="${id}" type="number" value="${val}" step="${step}" class="input" /></div>`;
const dvBoxes = (items) => items.map(([l, v]) => `<div class="stat-box"><span>${l}</span><strong>${String(v)}</strong></div>`).join('');

function dvWire(el, { copyText }, run) {
  const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvOut');
  const apply = () => {
    const r = run(inp.value);
    if (typeof r === 'object' && r && 'text' in r) {
      out.value = r.text;
      if (r.stats) el.querySelector('#dvSt2') && (el.querySelector('#dvSt2').innerHTML = dvBoxes(r.stats));
      if (r.status) el.querySelector('#dvSt').innerHTML = r.status;
    } else out.value = r;
  };
  inp.addEventListener('input', apply);
  const cp = el.querySelector('#dvC');
  if (cp) cp.onclick = () => copyText(out.value);
  apply();
}

/* --- Encode/decode family --- */
const toHexBytes = (s) => [...new TextEncoder().encode(s)].map((b) => b.toString(16).padStart(2, '0'));
function convCodec(name, enc, dec, sample) {
  DV[name] = {
    r: () => `
      ${dvArea('dvIn', 'Input', sample)}
      <div class="modal-actions"><button type="button" id="dvA" class="btn btn-yellow">Encode →</button><button type="button" id="dvB" class="btn btn-white">← Decode</button><button type="button" id="dvC" class="btn btn-lavender">Copy Output</button></div>
      ${dvSt}${dvOutArea}`,
    m: (el, tool, ctx) => {
      const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvOut'), st = el.querySelector('#dvSt');
      const apply = (dir) => {
        try {
          const v = inp.value;
          if (!v) { out.value = ''; st.textContent = ''; return; }
          out.value = dir === 'enc' ? enc(v) : dec(v);
          st.innerHTML = '<span class="badge-pass">OK</span> ' + (dir === 'enc' ? 'encoded' : 'decoded') + ' ' + v.length + ' chars';
        } catch (e) { out.value = ''; st.innerHTML = `<span class="badge-fail">Error</span> ${e.message}`; }
      };
      el.querySelector('#dvA').onclick = () => apply('enc');
      el.querySelector('#dvB').onclick = () => apply('dec');
      el.querySelector('#dvC').onclick = () => ctx.copyText(out.value);
      apply('enc');
    }
  };
}
convCodec('hex-encoder', (v) => toHexBytes(v).join(' '), (v) => {
  const hex = v.replace(/0x/gi, '').replace(/[^0-9a-f]/gi, '');
  if (hex.length % 2) throw new Error('odd number of hex digits');
  return new TextDecoder().decode(new Uint8Array(hex.match(/.{2}/g).map((h) => parseInt(h, 16))));
}, 'Hello Tool Kraft!');
convCodec('hex-decoder', (v) => {
  const hex = v.replace(/0x/gi, '').replace(/[^0-9a-f]/gi, '');
  if (hex.length % 2) throw new Error('odd number of hex digits');
  return new TextDecoder().decode(new Uint8Array(hex.match(/.{2}/g).map((h) => parseInt(h, 16))));
}, (v) => toHexBytes(v).join(' '), '48 65 6c 6c 6f 20 54 6f 6f 6c 20 4b 72 61 66 74 21');
convCodec('binary-converter', (v) => [...new TextEncoder().encode(v)].map((b) => b.toString(2).padStart(8, '0')).join(' '), (v) => new TextDecoder().decode(new Uint8Array(v.replace(/[^01]/g, '').match(/.{8}/g)?.map((h) => parseInt(h, 2)) || [])), 'Hi!');
convCodec('octal-converter', (v) => [...new TextEncoder().encode(v)].map((b) => b.toString(8).padStart(3, '0')).join(' '), (v) => new TextDecoder().decode(new Uint8Array(v.replace(/[^0-7]/g, '').match(/.{3}/g)?.map((h) => parseInt(h, 8)) || [])), 'Hi!');
convCodec('ascii-converter', (v) => [...v].map((c) => c.charCodeAt(0)).join(' '), (v) => v.trim().split(/\s+/).map((n) => String.fromCharCode(parseInt(n, 10))).join(''), '72 105 33');
convCodec('rot13', (v) => v.replace(/[a-z]/gi, (c) => String.fromCharCode((c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26)), (v) => v.replace(/[a-z]/gi, (c) => String.fromCharCode((c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26)), 'Hello, Tool Kraft!');
convCodec('base32-encoder', (v) => {
  const bytes = new TextEncoder().encode(v);
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let out = '', bits = 0, val = 0;
  for (const b of bytes) { val = (val << 8) | b; bits += 8; while (bits >= 5) { out += A[(val >>> (bits - 5)) & 31]; bits -= 5; } }
  if (bits) out += A[(val << (5 - bits)) & 31];
  return out + '='.repeat((8 - (out.length % 8)) % 8);
}, (v) => {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = v.toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0, val = 0; const bytes = [];
  for (const c of clean) { val = (val << 5) | A.indexOf(c); bits += 5; if (bits >= 8) { bytes.push((val >>> (bits - 8)) & 255); bits -= 8; } }
  return new TextDecoder().decode(new Uint8Array(bytes));
}, 'JBSWY3DPEHPK3PXP');
DV['morse-code'] = {
  r: () => `
    ${dvArea('dvIn', 'Input (text, or Morse with . - and spaces)', 'SOS — Tool Kraft')}
    <div class="modal-actions"><button type="button" id="dvA" class="btn btn-yellow">Text → Morse</button><button type="button" id="dvB" class="btn btn-white">Morse → Text</button><button type="button" id="dvC" class="btn btn-lavender">Copy</button></div>
    ${dvSt}${dvOutArea}`,
  m: (el, tool, ctx) => {
    const MORSE = { a: '.-', b: '-...', c: '-.-.', d: '-..', e: '.', f: '..-.', g: '--.', h: '....', i: '..', j: '.---', k: '-.-', l: '.-..', m: '--', n: '-.', o: '---', p: '.--.', q: '--.-', r: '.-.', s: '...', t: '-', u: '..-', v: '...-', w: '.--', x: '-..-', y: '-.--', z: '--..', '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.', '.': '.-.-.-', ',': '--..--', '?': '..--..', '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...', '=': '-...-', '+': '.-.-.', '-': '-....-', '"': '.-..-.', '@': '.--.-.' };
    const REV = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
    const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvOut'), st = el.querySelector('#dvSt');
    const enc = () => {
      const res = inp.value.toLowerCase().split(/\s+/).map((w) => [...w].map((c) => MORSE[c] || '').filter(Boolean).join(' ')).filter(Boolean).join(' / ');
      out.value = res; st.innerHTML = `<span class="badge-pass">OK</span> encoded`;
    };
    const dec = () => {
      const res = inp.value.split(/\s*\/\s*|\s{3}/).map((w) => w.trim().split(/\s+/).map((c) => REV[c] || '?').join('')).join(' ');
      out.value = res; st.innerHTML = `<span class="badge-pass">OK</span> decoded`;
    };
    el.querySelector('#dvA').onclick = enc;
    el.querySelector('#dvB').onclick = dec;
    el.querySelector('#dvC').onclick = () => ctx.copyText(out.value);
    enc();
  }
};
DV['unicode-converter'] = {
  r: () => `
    ${dvArea('dvIn', 'Input (text or \\u escapes)', 'Hi ☕ Kraft')}
    <div class="modal-actions"><button type="button" id="dvA" class="btn btn-yellow">Text → \\u escapes</button><button type="button" id="dvB" class="btn btn-white">Escapes → Text</button><button type="button" id="dvC" class="btn btn-lavender">Copy</button></div>
    ${dvOutArea}`,
  m: (el, tool, ctx) => {
    const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvOut');
    el.querySelector('#dvA').onclick = () => { out.value = [...inp.value].map((c) => c.codePointAt(0) > 127 ? '\\u' + c.codePointAt(0).toString(16).padStart(4, '0') : c).join(''); };
    el.querySelector('#dvB').onclick = () => { out.value = inp.value.replace(/\\u([0-9a-fA-F]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16))); };
    el.querySelector('#dvC').onclick = () => ctx.copyText(out.value);
    el.querySelector('#dvA').click();
  }
};
DV['code-point-converter'] = {
  r: () => `${dvArea('dvIn', 'Input text', 'Hi ☕!')}${dvOutArea}${dvStatOut}`,
  m: (el, tool, ctx) => dvWire(el, ctx, (v) => {
    const cps = [...v];
    return {
      text: cps.map((c) => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')).join(' '),
      stats: dvBoxes([['Characters', cps.length], ['Code points', cps.length], ['UTF-8 bytes', new TextEncoder().encode(v).length]])
    };
  })
};

/* --- Timestamp converter --- */
DV['timestamp-converter'] = {
  r: () => `
    ${dvRow('dvTs', 'Unix timestamp (seconds or ms)', String(Math.floor(Date.now() / 1000)))}
    ${dvRow('dvIso', 'ISO 8601 / date string', new Date().toISOString().slice(0, 19) + 'Z')}
    ${dvStatOut}
    <div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy current timestamp</button></div>`,
  m: (el, tool, ctx) => {
    const ts = el.querySelector('#dvTs'), iso = el.querySelector('#dvIso'), out = el.querySelector('#dvSt2'), cp = el.querySelector('#dvC');
    let lock = false;
    const fromTs = () => {
      if (lock) { lock = false; return; }
      let v = Number(ts.value);
      if (!Number.isFinite(v)) { out.innerHTML = dvBoxes([['Unix time', 'enter seconds or ms']]); return; }
      if (v > 1e11) v = v / 1000;
      const d = new Date(v * 1000);
      if (isNaN(d)) { out.innerHTML = dvBoxes([['Unix time', 'out of range']]); return; }
      iso.value = d.toISOString().slice(0, 19) + 'Z';
      out.innerHTML = dvBoxes([['Unix (s)', Math.floor(v)], ['Unix (ms)', Math.floor(v * 1000)], ['ISO 8601 (UTC)', d.toISOString()], ['Local', d.toLocaleString()], ['Relative', relTime(d)]]);
    };
    const fromIso = () => {
      lock = true;
      const d = new Date(iso.value);
      if (isNaN(d)) return;
      ts.value = Math.floor(d.getTime() / 1000);
      out.innerHTML = dvBoxes([['Unix (s)', Math.floor(d.getTime() / 1000)], ['Unix (ms)', d.getTime()], ['ISO 8601 (UTC)', d.toISOString()], ['Local', d.toLocaleString()], ['Relative', relTime(d)]]);
    };
    const relTime = (d) => {
      const diff = (d.getTime() - Date.now()) / 1000;
      const ad = Math.abs(diff);
      const u = ad < 60 ? [ad, 'second'] : ad < 3600 ? [ad / 60, 'minute'] : ad < 86400 ? [ad / 3600, 'hour'] : [ad / 86400, 'day'];
      return Math.round(u[0]) + ' ' + u[1] + (Math.round(u[0]) === 1 ? '' : 's') + (diff < 0 ? ' ago' : ' from now');
    };
    ts.addEventListener('input', fromTs);
    iso.addEventListener('input', fromIso);
    cp.onclick = () => ctx.copyText(String(Math.floor(Date.now() / 1000)));
    fromTs();
  }
};

/* --- YAML / XML --- */
function yamlParse(src) {
  const lines = src.split('\n').filter((l) => l.trim() && !l.trim().startsWith('#'));
  let i = 0;
  const parseBlock = (indent) => {
    const arr = []; const obj = {};
    let isArr = null;
    while (i < lines.length) {
      const raw = lines[i];
      const cur = raw.match(/^(\s*)/)[1].length;
      if (cur < indent) break;
      if (cur > indent) throw new Error('Unexpected indentation at line ' + (i + 1));
      const line = raw.trim();
      if (line.startsWith('- ')) {
        if (isArr === false) throw new Error('Mixed list and map at line ' + (i + 1));
        isArr = true;
        i++;
        arr.push(scalarOrNested(line.slice(2), cur + 2));
      } else {
        const m = line.match(/^([^:]+):\s*(.*)$/);
        if (!m) throw new Error('Cannot parse line ' + (i + 1) + ': ' + line);
        if (isArr === true) throw new Error('Mixed list and map at line ' + (i + 1));
        isArr = false;
        const key = m[1].trim().replace(/^["']|["']$/g, '');
        i++;
        obj[key] = m[2] === '' ? parseBlock(cur + 2) : scalarOrNested(m[2], cur + 2);
      }
    }
    return isArr ? arr : obj;
  };
  const scalarOrNested = (val, nextIndent) => {
    const s = val.trim();
    if (s.startsWith('- ') || (!s.includes(': ') && !/^["'{\[]/.test(s) && lines[i] && lines[i].match(/^(\s*)/)[1].length >= nextIndent && s === '')) return parseBlock(nextIndent);
    if (s === '') return parseBlock(nextIndent);
    if (/^["']/.test(s)) return s.replace(/^["']|["']$/g, '');
    if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
    if (/^(true|false|null|yes|no)$/i.test(s)) return /^(true|yes)$/i.test(s) ? (/^null$/i.test(s) ? null : true) : (/^no$/i.test(s) ? false : null);
    return s;
  };
  return parseBlock(0);
}
function yamlDump(obj, indent = 0) {
  const pad = '  '.repeat(indent);
  if (Array.isArray(obj)) return obj.map((v) => (typeof v === 'object' && v !== null) ? pad + '-\n' + yamlDump(v, indent + 1) : pad + '- ' + String(v)).join('\n');
  if (typeof obj === 'object' && obj !== null) {
    return Object.entries(obj).map(([k, v]) => (typeof v === 'object' && v !== null)
      ? pad + k + ':\n' + yamlDump(v, indent + 1)
      : pad + k + ': ' + (typeof v === 'string' && /[:#\-{}\[\]&*?|>!%@`"' \n]/.test(v) ? JSON.stringify(v) : String(v))).join('\n');
  }
  return pad + String(obj);
}
const yamlRender = (sample, note) => `
    ${dvArea('dvIn', 'Input', sample)}
    <div class="modal-actions"><button type="button" id="dvA" class="btn btn-yellow">${note === 'both' ? 'YAML → JSON' : 'Format / Validate'}</button><button type="button" id="dvB" class="btn btn-white">${note === 'both' ? 'JSON → YAML' : 'Minify'}</button><button type="button" id="dvC" class="btn btn-lavender">Copy</button></div>
    ${dvSt}${dvOutArea}`;
function yamlMount(both, asJson) {
  return (el, tool, ctx) => {
    const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvOut'), st = el.querySelector('#dvSt');
    const tryParse = () => { try { const o = yamlParse(inp.value); st.innerHTML = '<span class="badge-pass">Valid YAML</span>'; return o; } catch (e) { st.innerHTML = `<span class="badge-fail">Invalid</span> ${e.message}`; return null; } };
    el.querySelector('#dvA').onclick = () => {
      const o = tryParse(); if (o === null) return;
      out.value = both || asJson ? JSON.stringify(o, null, 2) : yamlDump(o, 0);
    };
    el.querySelector('#dvB').onclick = () => {
      if (both) { try { const o = JSON.parse(inp.value); out.value = yamlDump(o, 0); st.innerHTML = '<span class="badge-pass">Valid JSON</span> → YAML'; } catch (e) { st.innerHTML = `<span class="badge-fail">Invalid JSON</span> ${e.message}`; } return; }
      const o = tryParse(); if (o !== null) out.value = yamlParse(inp.value) && yamlDump(o).replace(/\n\s*\n/g, '\n').replace(/^(.*?)$/gm, (l) => l.trim()).split('\n').map((l, i, a) => l).filter(Boolean).join('\n');
    };
    el.querySelector('#dvC').onclick = () => ctx.copyText(out.value);
    el.querySelector('#dvA').click();
  };
}
DV['yaml-formatter'] = { r: () => yamlRender('name: Tool Kraft\nversion: 2\nlocal: true\ntools:\n  - pdf\n  - image\n  - data', 'fmt'), m: yamlMount(false, false) };
DV['yaml-json'] = { r: () => yamlRender('name: Tool Kraft\nlocal: true\ncounts:\n  tools: 576\n  categories: 12', 'both'), m: yamlMount(true, false) };
DV['xml-validator'] = {
  r: () => `${dvArea('dvIn', 'XML to validate', '<?xml version="1.0"?>\n<tools vendor="Tool Kraft">\n  <tool id="pdf-merge" local="true" />\n  <tool id="qr-generator" local="true" />\n</tools>')}${dvSt}`,
  m: (el, tool, ctx) => {
    const inp = el.querySelector('#dvIn'), st = el.querySelector('#dvSt');
    const run = () => {
      const doc = new DOMParser().parseFromString(inp.value, 'application/xml');
      const err = doc.querySelector('parsererror');
      if (err) st.innerHTML = `<span class="badge-fail">Not well-formed</span> <pre style="white-space:pre-wrap;">${err.textContent.slice(0, 300)}</pre>`;
      else {
        const all = doc.querySelectorAll('*');
        st.innerHTML = `<span class="badge-pass">Well-formed XML</span> — root &lt;${doc.documentElement.nodeName}&gt;, ${all.length} elements`;
      }
    };
    inp.addEventListener('input', run); run();
  }
};
DV['xml-formatter'] = {
  r: () => `${dvArea('dvIn', 'XML input', '<?xml version="1.0"?>\n<tools vendor="Tool Kraft"><tool id="pdf-merge" local="true"/><tool id="qr-generator"/></tools>')}
    <div class="modal-actions"><button type="button" id="dvA" class="btn btn-yellow">Pretty-print</button><button type="button" id="dvB" class="btn btn-white">Minify</button><button type="button" id="dvC" class="btn btn-lavender">Copy</button></div>
    ${dvSt}${dvOutArea}`,
  m: (el, tool, ctx) => {
    const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvOut'), st = el.querySelector('#dvSt');
    const doc = () => {
      const d = new DOMParser().parseFromString(inp.value, 'application/xml');
      if (d.querySelector('parsererror')) { st.innerHTML = '<span class="badge-fail">Not well-formed XML</span>'; return null; }
      st.innerHTML = '<span class="badge-pass">Valid</span>';
      return d;
    };
    const ser = (node, indent) => {
      const pad = '  '.repeat(indent);
      if (node.nodeType === 3) return node.textContent.trim() ? node.textContent.trim() : '';
      let s = pad + '<' + node.nodeName;
      for (const a of node.attributes || []) s += ` ${a.name}="${a.value}"`;
      const kids = [...node.childNodes].filter((c) => c.nodeType === 1 || (c.nodeType === 3 && c.textContent.trim()));
      if (!kids.length) return s + ' />';
      s += '>';
      const inner = kids.map((c) => ser(c, indent + 1)).filter(Boolean);
      if (inner.length === 1 && inner[0].length < 60 && kids[0].nodeType === 3) return s + inner[0] + '</' + node.nodeName + '>';
      s += '\n' + inner.join('\n') + '\n' + pad + '</' + node.nodeName + '>';
      return s;
    };
    el.querySelector('#dvA').onclick = () => {
      const d = doc(); if (!d) return;
      out.value = '<?xml version="1.0"?>\n' + ser(d.documentElement, 0);
    };
    el.querySelector('#dvB').onclick = () => {
      const d = doc(); if (!d) return;
      out.value = '<?xml version="1.0"?>' + new XMLSerializer().serializeToString(d.documentElement);
    };
    el.querySelector('#dvC').onclick = () => ctx.copyText(out.value);
    el.querySelector('#dvA').click();
  }
};

/* --- Info tools --- */
const MIME_TABLE = { html: 'text/html', htm: 'text/html', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json', xml: 'application/xml', txt: 'text/plain', csv: 'text/csv', md: 'text/markdown', pdf: 'application/pdf', zip: 'application/zip', gz: 'application/gzip', tar: 'application/x-tar', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', ico: 'image/x-icon', avif: 'image/avif', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', wasm: 'application/wasm', yaml: 'application/yaml', yml: 'application/yaml', sh: 'application/x-sh', py: 'text/x-python', rb: 'text/x-ruby', rs: 'text/rust', go: 'text/x-go', ts: 'text/typescript', tsx: 'text/typescript', jsx: 'text/typescript' };
DV['mime-lookup'] = {
  r: () => `${dvRow('dvIn', 'File extension or MIME type', 'webp')}${dvStatOut}`,
  m: (el, tool, ctx) => {
    const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvSt2');
    const run = () => {
      const v = inp.value.trim().toLowerCase().replace(/^\./, '').replace(/;.*$/, '');
      const byExt = MIME_TABLE[v];
      if (byExt) { out.innerHTML = dvBoxes([['Extension', '.' + v], ['MIME type', byExt]]); return; }
      const byMime = Object.entries(MIME_TABLE).filter(([, m]) => m === v).map(([e]) => e);
      if (byMime.length) { out.innerHTML = dvBoxes([['MIME type', v], ['Extensions', byMime.map((e) => '.' + e).join(', ')]]); return; }
      out.innerHTML = dvBoxes([['No match', '"' + v + '" is not in the local table'], ['Tip', 'try an extension like pdf, png, webp, woff2']]);
    };
    inp.addEventListener('input', run); run();
  }
};
DV['user-agent'] = {
  r: () => `${dvArea('dvIn', 'User-Agent string (defaults to this browser)', '')}${dvStatOut}`,
  m: (el, tool, ctx) => {
    const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvSt2');
    if (!inp.value) inp.value = navigator.userAgent;
    const run = () => {
      const ua = inp.value;
      const browser = /Edg\/([\d.]+)/.test(ua) ? ['Edge', RegExp.$1] : /OPR\/([\d.]+)/.test(ua) ? ['Opera', RegExp.$1] : /Chrome\/([\d.]+)/.test(ua) ? ['Chrome', RegExp.$1] : /Firefox\/([\d.]+)/.test(ua) ? ['Firefox', RegExp.$1] : /Version\/([\d.]+).*Safari/.test(ua) ? ['Safari', RegExp.$1] : ['Unknown', ''];
      const os = /Windows NT 10/.test(ua) ? ['Windows 10/11', ''] : /Mac OS X ([\d_.]+)/.test(ua) ? ['macOS', RegExp.$1.replace(/_/g, '.')] : /Android ([\d.]+)/.test(ua) ? ['Android', RegExp.$1] : /iPhone|iPad/.test(ua) ? ['iOS', (ua.match(/OS ([\d_]+)/) || ['', ''])[1].replace(/_/g, '.')] : /Linux/.test(ua) ? ['Linux', ''] : ['Unknown', ''];
      const engine = /Gecko\/|Firefox/.test(ua) ? 'Gecko' : /AppleWebKit/.test(ua) && /Chrome|Edg|OPR/.test(ua) ? 'Blink' : /AppleWebKit/.test(ua) ? 'WebKit' : 'Unknown';
      const device = /Mobile|Android.*Mobile|iPhone/.test(ua) ? 'Smartphone' : /iPad|Tablet/.test(ua) ? 'Tablet' : 'Desktop';
      out.innerHTML = dvBoxes([['Browser', browser[0] + (browser[1] ? ' ' + browser[1] : '')], ['Engine', engine], ['OS', os[0] + (os[1] ? ' ' + os[1] : '')], ['Device type', device], ['Raw length', ua.length + ' chars']]);
    };
    inp.addEventListener('input', run); run();
  }
};
DV['browser-info'] = {
  r: () => `${dvStatOut}<div id="dvPrev" class="preview-box" style="text-align:left;"></div>`,
  m: (el) => {
    const rows = [
      ['Screen', screen.width + ' × ' + screen.height + ' @' + (window.devicePixelRatio || 1) + 'x'],
      ['Viewport', innerWidth + ' × ' + innerHeight],
      ['Language', navigator.language],
      ['Timezone', (Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown')],
      ['CPUs', String(navigator.hardwareConcurrency || '—')],
      ['Memory', navigator.deviceMemory || navigator.deviceMemory === 0 ? navigator.deviceMemory + ' GB' : (navigator.deviceMemory ? navigator.deviceMemory + ' GB' : 'not exposed')],
      ['Online', String(navigator.onLine)],
      ['Cookies enabled', String(navigator.cookieEnabled)],
      ['Platform', navigator.platform || '—']
    ];
    el.querySelector('#dvSt2').innerHTML = dvBoxes(rows);
    const caps = [
      ['Web Crypto', String(!!(crypto && crypto.subtle))],
      ['Canvas 2D', String(!!document.createElement('canvas').getContext('2d'))],
      ['WebGL', String(!!document.createElement('canvas').getContext('webgl'))],
      ['Web Audio', String(!!(window.AudioContext || window.webkitAudioContext))],
      ['MediaRecorder', String(!!window.MediaRecorder)],
      ['Service Worker', String('serviceWorker' in navigator)],
      ['Local Storage', String(!!window.localStorage)],
      ['Touch points', String(navigator.maxTouchPoints || 0)]
    ];
    el.querySelector('#dvPrev').innerHTML = caps.map(([k, v]) => `<div>${k}: <strong>${v}</strong></div>`).join('');
  }
};

/* --- Git / semver / mock --- */
DV['git-commands'] = {
  r: () => `<input id="dvIn" class="input" placeholder="Filter commands (merge, undo, branch...)..." /><div id="dvList" class="status-list"></div>`,
  m: (el, tool, { copyText }) => {
    const cmds = [
      ['start', 'git init — start a repo', 'git init'],
      ['start', 'git clone <url> — copy a remote repo', 'git clone'],
      ['everyday', 'git status — what changed', 'git status'],
      ['everyday', 'git add . — stage everything', 'git add .'],
      ['everyday', 'git commit -m "message" — save a snapshot', 'git commit -m "'],
      ['everyday', 'git push — upload commits', 'git push'],
      ['everyday', 'git pull — download + merge', 'git pull'],
      ['branch', 'git switch -c name — new branch', 'git switch -c '],
      ['branch', 'git branch -d name — delete branch', 'git branch -d '],
      ['branch', 'git merge name — merge into current', 'git merge '],
      ['history', 'git log --oneline — compact history', 'git log --oneline'],
      ['history', 'git show — last commit details', 'git show'],
      ['undo', 'git restore <file> — discard local changes', 'git restore '],
      ['undo', 'git restore --staged <file> — unstage', 'git restore --staged '],
      ['undo', 'git commit --amend — fix the last commit', 'git commit --amend'],
      ['undo', 'git revert <hash> — undo a pushed commit safely', 'git revert '],
      ['undo', 'git reset --hard HEAD~1 — drop last local commit', 'git reset --hard HEAD~1'],
      ['rescue', 'git reflog — find "lost" commits', 'git reflog'],
      ['rescue', 'git stash — shelve changes', 'git stash'],
      ['rescue', 'git stash pop — bring them back', 'git stash pop']
    ];
    const inp = el.querySelector('#dvIn'), list = el.querySelector('#dvList');
    const run = () => {
      const f = (inp.value || '').toLowerCase();
      list.innerHTML = cmds.filter(([g, d]) => !f || g.includes(f) || d.toLowerCase().includes(f)).map(([, d, pref]) => `<div style="padding:6px 0;border-bottom:1.5px solid #e5e5e5;">${d} <button type="button" class="btn btn-white" style="margin-left:8px;padding:2px 8px;" data-c="${pref}">COPY</button></div>`).join('') || '<em>No match.</em>';
      list.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => copyText(b.dataset.c));
    };
    inp.addEventListener('input', run); run();
  }
};
DV['conventional-commit'] = {
  r: () => `
    <div class="row-2">
      ${selField('dvType', 'Type', [['feat', 'feat — new feature'], ['fix', 'fix — bug fix'], ['docs', 'docs — documentation'], ['style', 'style — formatting'], ['refactor', 'refactor — code change, no behavior'], ['perf', 'perf — performance'], ['test', 'test — tests'], ['chore', 'chore — maintenance']], 'feat')}
      ${dvRow('dvScope', 'Scope (optional)', '', '')}
    </div>
    ${dvRow('dvSub', 'Short subject (imperative, lowercase)', 'add dark mode toggle', '')}
    <label class="chk-label"><input type="checkbox" id="dvBrk" /> Breaking change (adds ! and BREAKING CHANGE note)</label>
    ${dvArea('dvBody', 'Optional body', '')}
    <div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy Message</button></div>
    <label class="field-label">Message</label><textarea id="dvOut" class="textarea" readonly></textarea>`,
  m: (el, tool, { copyText }) => {
    const q = (s) => el.querySelector(s);
    const run = () => {
      const brk = q('#dvBrk').checked;
      const head = q('#dvType').value + (q('#dvScope').value.trim() ? '(' + q('#dvScope').value.trim() + ')' : '') + (brk ? '!' : '') + ': ' + q('#dvSub').value.trim();
      let msg = head;
      if (q('#dvBody').value.trim()) msg += '\n\n' + q('#dvBody').value.trim();
      if (brk) msg += '\n\nBREAKING CHANGE: ' + (q('#dvBody').value.trim() || 'describe the breaking change');
      q('#dvOut').value = msg;
    };
    ['dvType', 'dvScope', 'dvSub', 'dvBody', 'dvBrk'].forEach((id) => { const n = q('#' + id); n.addEventListener(n.type === 'checkbox' ? 'change' : 'input', run); });
    q('#dvC').onclick = () => copyText(q('#dvOut').value);
    run();
  }
};
DV['git-branch-name'] = {
  r: () => `${dvRow('dvTicket', 'Ticket / issue number (optional)', 'TK-142')}${dvArea('dvDesc', 'Description or ticket title', 'Fix the header overlap on mobile checkout')}${dvOutArea}${dvSt}`,
  m: (el, tool, { copyText }) => {
    const q = (s) => el.querySelector(s);
    const run = () => {
      const parts = q('#dvDesc').value.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').trim().split(/\s+/).filter(Boolean).slice(0, 6);
      const slug = (q('#dvTicket').value.trim() ? q('#dvTicket').value.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-') + '-' : '') + parts.join('-');
      q('#dvOut').value = 'feat/' + slug;
      q('#dvSt').innerHTML = '<span class="badge-pass">Valid git branch name</span> — also: fix/, chore/, hotfix/ prefixes';
    };
    ['dvTicket', 'dvDesc'].forEach((id) => q('#' + id).addEventListener('input', run));
    q('#dvOut').addEventListener('click', () => copyText(q('#dvOut').value));
    run();
  }
};
DV['github-url-parser'] = {
  r: () => `${dvRow('dvIn', 'GitHub URL', 'https://github.com/adeolaalabi2017/tool-kraft/blob/main/build_seo.py')}${dvStatOut}`,
  m: (el, tool, { copyText }) => {
    const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvSt2');
    const run = () => {
      try {
        const u = new URL(inp.value.trim());
        const p = u.pathname.split('/').filter(Boolean);
        if (!/github\.com$/.test(u.hostname) || p.length < 2) throw new Error('not a github.com repo URL');
        const [owner, repo, kind, a, b] = p;
        const rows = [['Owner', owner], ['Repo', repo]];
        if (kind === 'blob' || kind === 'tree') rows.push(['Branch', a], ['Path', p.slice(4).join('/') || '/']);
        else if (['issues', 'pull'].includes(kind)) rows.push(['Type', kind === 'pull' ? 'Pull request' : 'Issue'], ['Number', '#' + a]);
        else if (kind) rows.push(['Type', kind]);
        rows.push(['Clone', `git clone https://github.com/${owner}/${repo}.git`], ['ZIP', `https://github.com/${owner}/${repo}/archive/refs/heads/${kind === 'blob' || kind === 'tree' ? a : 'main'}.zip`], ['Raw', kind === 'blob' ? `https://raw.githubusercontent.com/${owner}/${repo}/${a}/${p.slice(4).join('/')}` : '—']);
        out.innerHTML = dvBoxes(rows);
      } catch (e) {
        out.innerHTML = dvBoxes([['Error', e.message]]);
      }
    };
    inp.addEventListener('input', run); run();
  }
};
const GITIGNORE_PARTS = {
  'Node': ['node_modules/', 'dist/', '.env\n.env.*', 'npm-debug.log*', '*.tsbuildinfo'],
  'Python': ['__pycache__/', '*.py[cod]', '.venv/', 'venv/', '*.egg-info/', '.pytest_cache/'],
  'Go': ['bin/', '*.exe', '*.test', 'vendor/'],
  'Rust': ['target/', 'Cargo.lock'],
  'Next.js': ['.next/', 'out/', 'next-env.d.ts'],
  'VSCode': ['.vscode/*', '!.vscode/extensions.json'],
  'macOS': ['.DS_Store', '.AppleDouble', '.LSOverride'],
  'Windows': ['Thumbs.db', 'Desktop.ini', '$RECYCLE.BIN/'],
  'Linux': ['*~', '.directory', '.Trash-*']
};
DV['gitignore-generator'] = {
  r: () => `<div class="modal-actions">${Object.keys(GITIGNORE_PARTS).map((k, i) => `<label class="chk-label"><input type="checkbox" data-t="${k}" ${i < 2 ? 'checked' : ''} /> ${k}</label>`).join('')}</div>
    <div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy .gitignore</button></div>
    <textarea id="dvOut" class="textarea" readonly style="min-height:220px;"></textarea>`,
  m: (el, tool, { copyText }) => {
    const out = el.querySelector('#dvOut');
    const run = () => {
      const parts = [];
      for (const cb of el.querySelectorAll('[data-t]')) if (cb.checked) parts.push(`# ${cb.dataset.t}\n` + GITIGNORE_PARTS[cb.dataset.t].join('\n'));
      out.value = parts.join('\n\n') + '\n';
    };
    el.querySelectorAll('[data-t]').forEach((cb) => cb.addEventListener('change', run));
    el.querySelector('#dvC').onclick = () => copyText(out.value);
    run();
  }
};
DV['semver-calculator'] = {
  r: () => `${dvRow('dvA', 'Version A', '2.4.1')}${dvRow('dvB', 'Version B', '2.10.0')}${dvStatOut}
    <div class="modal-actions"><button type="button" id="dvA2" class="btn btn-white">Bump A: major</button><button type="button" id="dvB2" class="btn btn-white">minor</button><button type="button" id="dvC" class="btn btn-white">patch</button></div>`,
  m: (el, tool, { copyText }) => {
    const a = el.querySelector('#dvA'), b = el.querySelector('#dvB'), out = el.querySelector('#dvSt2');
    const parse = (s) => { const m = String(s).trim().match(/^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/); if (!m) return null; return { major: +m[1], minor: +m[2], patch: +m[3], pre: m[4], build: m[5] }; };
    const run = () => {
      const va = parse(a.value), vb = parse(b.value);
      if (!va) { out.innerHTML = dvBoxes([['Version A', 'invalid semver']]); return; }
      const rows = [['A', `${va.major}.${va.minor}.${va.patch}${va.pre ? '-' + va.pre : ''}`]];
      if (vb) {
        const cmp = va.major - vb.major || va.minor - vb.minor || va.patch - vb.patch || (va.pre ? -1 : vb.pre ? 1 : 0);
        rows.push(['B', `${vb.major}.${vb.minor}.${vb.patch}${vb.pre ? '-' + vb.pre : ''}`], ['Comparison', cmp > 0 ? 'A > B' : cmp < 0 ? 'A < B' : 'A == B'], ['^ range holds B?', (vb.major === va.major && vb >= va) ? 'yes' : 'no'], ['~ range holds B?', (vb.major === va.major && vb.minor === va.minor && vb >= va) ? 'yes' : 'no']);
      }
      out.innerHTML = dvBoxes(rows);
    };
    const bump = (part) => { const v = parse(a.value); if (!v) return; if (part === 'major') { v.major++; v.minor = 0; v.patch = 0; } else if (part === 'minor') { v.minor++; v.patch = 0; } else v.patch++; a.value = `${v.major}.${v.minor}.${v.patch}`; run(); };
    a.addEventListener('input', run); b.addEventListener('input', run);
    el.querySelector('#dvA2').onclick = () => bump('major');
    el.querySelector('#dvB2').onclick = () => bump('minor');
    el.querySelector('#dvC').onclick = () => bump('patch');
    run();
  }
};
DV['semver-parser'] = {
  r: () => `${dvRow('dvIn', 'Version', '3.2.1-beta.2+build.7')}${dvStatOut}`,
  m: (el) => {
    const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvSt2');
    const run = () => {
      const m = String(inp.value).trim().match(/^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/);
      if (!m) { out.innerHTML = dvBoxes([['Result', 'not valid semver (MAJOR.MINOR.PATCH)']]); return; }
      out.innerHTML = dvBoxes([['Major', m[1]], ['Minor', m[2]], ['Patch', m[3]], ['Pre-release', m[4] || '—'], ['Build', m[5] || '—']]);
    };
    inp.addEventListener('input', run); run();
  }
};
const MOCK_FIRST = ['Ada', 'Grace', 'Alan', 'Marie', 'Linus', 'Rosa', 'Niko', 'Hedy', 'Edsger', 'Barbara'];
const MOCK_LAST = ['Lovelace', 'Hopper', 'Turing', 'Curie', 'Torvalds', 'Franklin', 'Tesla', 'Lamarr', 'Dijkstra', 'Liskov'];
DV['mock-data-generator'] = {
  r: () => `${selField('dvKind', 'Dataset', [['users', 'Users'], ['orders', 'Orders'], ['products', 'Products'], ['events', 'Events']], 'users')}${numField('dvN', 'Rows', '10', '1')}${selField('dvFmt', 'Output format', [['json', 'JSON'], ['csv', 'CSV'], ['sql', 'SQL INSERT'], ['ts', 'TypeScript']], 'json')}
    <div class="modal-actions"><button type="button" id="dvGo" class="btn btn-yellow">Generate</button><button type="button" id="dvC" class="btn btn-lavender">Copy</button></div>
    ${dvOutArea}`,
  m: (el, tool, { copyText }) => {
    const gen = () => {
      const n = Math.min(500, Math.max(1, +el.querySelector('#dvN').value || 10));
      const rows = [];
      for (let i = 0; i < n; i++) {
        const id = i + 1;
        const name = MOCK_FIRST[Math.floor(Math.random() * MOCK_FIRST.length)] + ' ' + MOCK_LAST[Math.floor(Math.random() * MOCK_LAST.length)];
        const email = name.toLowerCase().replace(/\s+/g, '.') + '@example.com';
        if (el.querySelector('#dvKind').value === 'users') rows.push({ id, name, email, active: Math.random() > 0.3 });
        else if (el.querySelector('#dvKind').value === 'orders') rows.push({ id, customer: name, total: +(Math.random() * 500 + 10).toFixed(2), status: ['paid', 'pending', 'shipped'][Math.floor(Math.random() * 3)] });
        else if (el.querySelector('#dvKind').value === 'products') rows.push({ id, name: 'Widget ' + (i + 1), price: +(Math.random() * 90 + 5).toFixed(2), inStock: Math.random() > 0.25 });
        else rows.push({ id, event: ['signup', 'login', 'export', 'share'][Math.floor(Math.random() * 4)], ts: new Date(Date.now() - Math.random() * 30 * 86400000).toISOString() });
      }
      const kind = el.querySelector('#dvKind').value, fmt = el.querySelector('#dvFmt').value;
      let text;
      if (fmt === 'json') text = JSON.stringify(rows, null, 2);
      else if (fmt === 'csv') text = [Object.keys(rows[0]).join(','), ...rows.map((r) => Object.values(r).map((v) => typeof v === 'string' && v.includes(',') ? `"${v}"` : v).join(','))].join('\n');
      else if (fmt === 'sql') { const cols = Object.keys(rows[0]).join(', '); text = rows.map((r) => `INSERT INTO ${kind} (${cols}) VALUES (${Object.values(r).map((v) => typeof v === 'string' ? `'${v}'` : v).join(', ')});`).join('\n'); }
      else { const s = rows[0]; text = 'export interface Row {\n' + Object.entries(s).map(([k, v]) => `  ${k}: ${typeof v}${typeof v === 'object' ? '' : ''}`).join(';\n') + ';\n}'; }
      el.querySelector('#dvOut').value = text;
    };
    el.querySelector('#dvGo').onclick = gen;
    el.querySelector('#dvC').onclick = () => copyText(el.querySelector('#dvOut').value);
    gen();
  }
};
DV['mock-csv'] = {
  r: () => `${dvArea('dvSchema', 'Schema (one column per line: name:type)', 'name:string\nemail:string\nage:int\nscore:float\nactive:bool')}${numField('dvRows', 'Rows', '10', '1')}
    <div class="modal-actions"><button type="button" id="dvGo" class="btn btn-yellow">Generate CSV</button><button type="button" id="dvC" class="btn btn-lavender">Copy</button></div>
    ${dvOutArea}`,
  m: (el, tool, { copyText }) => {
    const gen = () => {
      const cols = el.querySelector('#dvSchema').value.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
        const [n, t] = l.split(':');
        return [n.trim() || 'col', (t || 'string').trim()];
      });
      const n = Math.min(1000, Math.max(1, +el.querySelector('#dvRows').value || 10));
      const val = ([name, t], i) => t.startsWith('int') ? String(Math.floor(Math.random() * 80) + 1) : t.startsWith('float') ? (Math.random() * 100).toFixed(2) : t.startsWith('bool') ? String(Math.random() > 0.5) : t.startsWith('date') ? new Date(Date.now() - Math.random() * 3e10).toISOString().slice(0, 10) : `${name}${i}`;
      const csv = [cols.map((c) => c[0]).join(','), ...Array.from({ length: n }, (_, i) => cols.map((c) => val(c, i)).join(','))].join('\n');
      el.querySelector('#dvOut').value = csv;
    };
    el.querySelector('#dvGo').onclick = gen;
    el.querySelector('#dvC').onclick = () => copyText(el.querySelector('#dvOut').value);
    gen();
  }
};

/* --- HTML family --- */
function htmlPretty(src) {
  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  const tokens = src.replace(/>\s+</g, '><').replace(/</g, '\n<').split('\n').map((t) => t.trim()).filter(Boolean);
  let indent = 0; const out = [];
  for (const t of tokens) {
    if (/^<\//.test(t)) indent = Math.max(0, indent - 1);
    out.push('  '.repeat(indent) + t);
    if (/^<[^/!][^>]*>$/.test(t) && !/^<\?/.test(t) && !VOID.has((t.match(/^<(\w+)/) || [])[1]) && !/<\/\w+>$/.test(t) && !/\/>$/.test(t)) indent++;
  }
  return out.join('\n');
}
DV['html-formatter'] = {
  r: () => `${dvArea('dvIn', 'HTML input', '<div class="card"><h2>Title</h2><p>Body <strong>text</strong>.</p></div>')}<div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy</button></div>${dvSt}${dvOutArea}`,
  m: (el, tool, { copyText }) => {
    const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvOut'), st = el.querySelector('#dvSt');
    const run = () => {
      try {
        const doc = new DOMParser().parseFromString(inp.value, 'text/html');
        const errs = doc.querySelectorAll('parsererror');
        st.innerHTML = errs.length ? '<span class="badge-fail">Parse issues</span>' : '<span class="badge-pass">Parses cleanly</span>';
        out.value = htmlPretty(inp.value);
      } catch (e) { st.innerHTML = `<span class="badge-fail">${e.message}</span>`; }
    };
    inp.addEventListener('input', run);
    el.querySelector('#dvC').onclick = () => copyText(out.value);
    run();
  }
};
DV['html-minifier'] = {
  r: () => `${dvArea('dvIn', 'HTML input', '<div class="card">\n  <h2>  Title </h2>\n  <!-- comment -->\n  <p>Body text.</p>\n</div>')}<div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy</button></div>${dvStatOut}${dvOutArea}`,
  m: (el, tool, { copyText }) => {
    const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvOut'), st = el.querySelector('#dvSt2');
    const run = () => {
      const min = inp.value.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim();
      out.value = min;
      st.innerHTML = dvBoxes([['Before', inp.value.length + ' chars'], ['After', min.length + ' chars'], ['Saved', Math.max(0, 100 - Math.round(min.length / Math.max(1, inp.value.length) * 100)) + '%']]);
    };
    inp.addEventListener('input', run);
    el.querySelector('#dvC').onclick = () => copyText(out.value);
    run();
  }
};
DV['html-playground'] = {
  r: () => `${dvArea('dvIn', 'HTML to render (runs locally in this page)', '<h2>Hello!</h2>\n<p>Edit the HTML above — the preview updates live.</p>\n<button onclick="alert(\'no scripts: this preview renders markup only\')">Try a script</button>')}
    <label class="field-label">Live Preview (markup only — scripts and handlers are stripped for safety)</label>
    <div id="dvPrev" class="preview-box" style="min-height:80px;text-align:left;"></div>`,
  m: (el) => {
    const inp = el.querySelector('#dvIn'), prev = el.querySelector('#dvPrev');
    const run = () => {
      const safe = inp.value.replace(/<script[\s\S]*?<\/script>/gi, '<em>[script removed]</em>').replace(/ on\w+="[^"]*"/gi, '').replace(/ on\w+='[^']*'/gi, '').replace(/javascript:/gi, '');
      prev.innerHTML = safe;
    };
    inp.addEventListener('input', run); run();
  }
};

/* --- URL / UTM family --- */
const TRACKING_PARAMS = /^(utm_|fbclid|gclid|msclkid|dclid|twclid|mc_cid|mc_eid|_ga|ref|igshid|si$)/i;
function cleanUrl(u) {
  try {
    const url = new URL(u.trim());
    [...url.searchParams.keys()].forEach((k) => { if (TRACKING_PARAMS.test(k)) url.searchParams.delete(k); });
    url.hash = '';
    return url.toString();
  } catch { return null; }
}
DV['utm-builder'] = {
  r: () => `${dvRow('dvUrl', 'Page URL', 'https://toolkraft.cc/tools/qr-generator/')}${dvRow('dvSrc', 'utm_source', 'newsletter')}${dvRow('dvMed', 'utm_medium', 'email')}${dvRow('dvCamp', 'utm_campaign', 'launch_2026')}${dvRow('dvTerm', 'utm_term (optional)', '')}${dvRow('dvContent', 'utm_content (optional)', '')}
    <div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy URL</button></div>
    <label class="field-label">Campaign URL</label><input id="dvOut" class="input" readonly />`,
  m: (el, tool, { copyText }) => {
    const q = (s) => el.querySelector(s);
    const run = () => {
      try {
        const u = new URL(q('#dvUrl').value.trim());
        [['dvSrc', 'utm_source'], ['dvMed', 'utm_medium'], ['dvCamp', 'utm_campaign'], ['dvTerm', 'utm_term'], ['dvContent', 'utm_content']].forEach(([id, k]) => { if (q('#' + id).value.trim()) u.searchParams.set(k, q('#' + id).value.trim()); });
        q('#dvOut').value = u.toString();
      } catch { q('#dvOut').value = 'Enter a valid URL'; }
    };
    ['dvUrl', 'dvSrc', 'dvMed', 'dvCamp', 'dvTerm', 'dvContent'].forEach((id) => q('#' + id).addEventListener('input', run));
    q('#dvC').onclick = () => copyText(q('#dvOut').value);
    run();
  }
};
DV['utm-cleaner'] = {
  r: () => `${dvArea('dvIn', 'Links (one per line)', 'https://toolkraft.cc/tools/qr-generator/?utm_source=x&utm_medium=c&fbclid=abc123')}${dvOutArea}${dvStatOut}`,
  m: (el, tool, { copyText }) => dvWire(el, { copyText }, (v) => {
    const lines = v.split('\n').filter(Boolean);
    const cleaned = lines.map((l) => cleanUrl(l) || l);
    return {
      text: cleaned.join('\n'),
      stats: dvBoxes([['Links', lines.length], ['Cleaned', cleaned.filter((c, i) => c !== lines[i]).length]])
    };
  })
};
DV['url-cleaner'] = DV['utm-cleaner'];

/* --- HTTP request builders --- */
const REQ_SAMPLE = 'https://toolkraft.cc/api/v1/tools';
function reqForm() {
  return `
    <div class="row-2">
      ${selField('rqM', 'Method', [['GET', 'GET'], ['POST', 'POST'], ['PUT', 'PUT'], ['PATCH', 'PATCH'], ['DELETE', 'DELETE']], 'GET')}
      ${dvRow('rqU', 'URL', REQ_SAMPLE)}
    </div>
    ${dvArea('rqH', 'Headers (one per line: Name: value)', 'Authorization: Bearer <token>\nContent-Type: application/json')}
    ${dvArea('rqB', 'Body (for POST/PUT/PATCH)', '{"q": "toolkraft"}')}`;
}
function reqParts(el) {
  const headers = {};
  (el.querySelector('#rqH').value || '').split('\n').filter((l) => l.includes(':')).forEach((l) => { const i = l.indexOf(':'); headers[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });
  return { method: el.querySelector('#rqM').value, url: el.querySelector('#rqU').value.trim(), headers, body: el.querySelector('#rqB').value.trim() };
}
DV['curl-generator'] = {
  r: () => `${reqForm()}<div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy cURL</button></div><label class="field-label">cURL Command</label><textarea id="dvOut" class="textarea" readonly></textarea>`,
  m: (el, tool, { copyText }) => {
    const run = () => {
      const { method, url, headers, body } = reqParts(el);
      let s = `curl -X ${method} '${url}'`;
      for (const [k, v] of Object.entries(headers)) s += ` \\\n  -H '${k}: ${v}'`;
      if (body && method !== 'GET' && method !== 'HEAD') s += ` \\\n  -d '${body.replace(/'/g, "'\\''")}'`;
      el.querySelector('#dvOut').value = s;
    };
    ['rqM', 'rqU', 'rqH', 'rqB'].forEach((id) => el.querySelector('#' + id).addEventListener('input', run));
    el.querySelector('#dvC').onclick = () => copyText(el.querySelector('#dvOut').value);
    run();
  }
};
function parseCurl(text) {
  const t = text.replace(/\\\n/g, ' ').trim();
  const url = (t.match(/(?:'([^']*)'|"([^"]*)")|(?:\s)(https?:\/\/\S+)/) || []).slice(1).filter(Boolean)[0] || (t.match(/https?:\/\/\S+/) || [])[0] || '';
  const method = (t.match(/-X\s*(\w+)/) || [])[1] || 'GET';
  const headers = {};
  for (const m of t.matchAll(/-H\s+(?:'([^']*)'|"([^"]*)")/g)) { const h = m[1] || m[2]; const i = h.indexOf(':'); if (i > 0) headers[h.slice(0, i).trim()] = h.slice(i + 1).trim(); }
  const dm = t.match(/--data(?:-raw)?\s+(?:'([^']*)'|"([^"]*)")/);
  const body = dm ? (dm[1] || dm[2] || '') : '';
  return { method, url, headers, body };
}
DV['curl-converter'] = {
  r: () => `${dvArea('dvIn', 'cURL command', "curl -X POST 'https://toolkraft.cc/api/v1/feedback' -H 'Content-Type: application/json' -H 'Authorization: Bearer tok' -d '{\"score\": 5}'")}
    ${selField('dvTarget', 'Convert to', [['fetch', 'JavaScript fetch'], ['axios', 'Axios'], ['python', 'Python requests'], ['go', 'Go net/http'], ['php', 'PHP cURL']], 'fetch')}
    <div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy</button></div>
    ${dvOutArea}`,
  m: (el, tool, { copyText }) => {
    const run = () => {
      const { method, url, headers, body } = parseCurl(el.querySelector('#dvIn').value);
      const target = el.querySelector('#dvTarget').value;
      const hs = Object.entries(headers);
      let code = '';
      if (target === 'fetch') {
        code = `const res = await fetch('${url}', {\n  method: '${method}',\n` + (hs.length ? '  headers: {\n' + hs.map(([k, v]) => `    '${k}': '${v}'`).join(',\n') + '\n  },\n' : '') + (body ? `  body: JSON.stringify(${body})\n` : '') + `});\nif (!res.ok) throw new Error('HTTP ' + res.status);\nconst data = await res.json();`;
      } else if (target === 'axios') {
        code = `const { data } = await axios.${method.toLowerCase()}('${url}'` + (body ? `, ${body}` : '') + (hs.length ? `, { headers: { ${hs.map(([k, v]) => `'${k}': '${v}'`).join(', ')} } }` : '') + `);`;
      } else if (target === 'python') {
        code = `import requests\n\nres = requests.${method.toLowerCase()}(\n    "${url}",\n` + (hs.length ? `    headers={${hs.map(([k, v]) => `"${k}": "${v}"`).join(', ')}}${body ? ',' : ''}\n` : '') + (body ? `    json=${body},\n` : '') + `)\nres.raise_for_status()\nprint(res.json())`;
      } else if (target === 'go') {
        code = `req, _ := http.NewRequest("${method}", "${url}", ${body ? `strings.NewReader(\`${body}\`)` : 'nil'})\n` + hs.map(([k, v]) => `req.Header.Set("${k}", "${v}")`).join('\n') + `\nres, err := http.DefaultClient.Do(req)\nif err != nil { panic(err) }\ndefer res.Body.Close()`;
      } else {
        code = `$ch = curl_init('${url}');\ncurl_setopt($ch, CURLOPT_RETURNTRANSFER, true);\ncurl_setopt($ch, CURLOPT_CUSTOMREQUEST, '${method}');\n` + (hs.length ? hs.map(([k, v]) => `curl_setopt($ch, CURLOPT_HTTPHEADER, ['${k}: ${v}']);`).join('\n') + '\n' : '') + (body ? `curl_setopt($ch, CURLOPT_POSTFIELDS, '${body.replace(/'/g, "\\'")}');\n` : '') + `$res = curl_exec($ch);`;
      }
      el.querySelector('#dvOut').value = code;
    };
    ['dvIn', 'dvTarget'].forEach((id) => el.querySelector('#' + id).addEventListener('input', run));
    el.querySelector('#dvTarget').addEventListener('change', run);
    el.querySelector('#dvC').onclick = () => copyText(el.querySelector('#dvOut').value);
    run();
  }
};
const reqGen = (label, make) => ({
  r: () => `${reqForm()}<div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy ${label}</button></div><label class="field-label">${label}</label><textarea id="dvOut" class="textarea" readonly></textarea>`,
  m: (el, tool, { copyText }) => {
    const run = () => { el.querySelector('#dvOut').value = make(reqParts(el)); };
    ['rqM', 'rqU', 'rqH', 'rqB'].forEach((id) => el.querySelector('#' + id).addEventListener('input', run));
    el.querySelector('#dvC').onclick = () => copyText(el.querySelector('#dvOut').value);
    run();
  }
});
DV['fetch-generator'] = reqGen('fetch Code', ({ method, url, headers, body }) => `await fetch('${url}', {\n  method: '${method}',\n` + (Object.keys(headers).length ? '  headers: {\n' + Object.entries(headers).map(([k, v]) => `    '${k}': '${v}'`).join(',\n') + '\n  },\n' : '') + (body ? `  body: '${body.replace(/'/g, "\\'")}'\n` : '') + `});`);
DV['axios-generator'] = reqGen('Axios Code', ({ method, url, headers, body }) => `await axios({\n  method: '${method.toLowerCase()}',\n  url: '${url}'` + (Object.keys(headers).length ? `,\n  headers: { ${Object.entries(headers).map(([k, v]) => `'${k}': '${v}'`).join(', ')} }` : '') + (body ? `,\n  data: ${body}` : '') + `\n});`);
DV['httpie-generator'] = reqGen('HTTPie Command', ({ method, url, headers, body }) => {
  let s = `http ${method === 'GET' ? '' : method + ' '} '${url}'`;
  for (const [k, v] of Object.entries(headers)) s += ` \\\n  '${k}:${v}'`;
  if (body) s += ` \\\n  --raw '${body.replace(/'/g, "\\'")}'`;
  return s;
});
DV['http-client'] = {
  r: () => `${reqForm()}<div class="modal-actions"><button type="button" id="dvGo" class="btn btn-yellow">Send Request</button></div>${dvStatOut}<label class="field-label">Response</label><textarea id="dvOut" class="textarea" readonly style="min-height:140px;"></textarea><div id="dvSt"></div>`,
  m: (el, tool, { copyText }) => {
    el.querySelector('#dvGo').onclick = async () => {
      const { method, url, headers, body } = reqParts(el);
      const st = el.querySelector('#dvSt2'), out = el.querySelector('#dvOut');
      const t0 = performance.now();
      try {
        const res = await fetch(url, { method, headers, body: method === 'GET' || method === 'HEAD' ? undefined : body || undefined });
        const ms = Math.round(performance.now() - t0);
        const text = await res.text();
        st.innerHTML = dvBoxes([['Status', res.status + ' ' + res.statusText], ['Time', ms + ' ms'], ['Content-Type', res.headers.get('content-type') || '—']]);
        out.value = text.slice(0, 20000);
      } catch (e) {
        st.innerHTML = dvBoxes([['Blocked or failed', e.message]], );
        out.value = `Note: browsers can only fetch URLs that allow cross-origin requests (CORS) or are on the same site. Same-site URLs work fully; others fail by design. ${e.name}: ${e.message}`;
      }
    };
  }
};

/* --- JSON utilities --- */
function jsonInterfaces(obj, name = 'Root') {
  const seen = new Set();
  const emit = (val, nm) => {
    if (seen.has(nm) && typeof val === 'object') return nm;
    let out = '';
    const typeName = (v) => v === null ? 'null' : Array.isArray(v) ? nm + 'Item' : typeof v === 'object' ? nm : typeof v === 'number' ? 'number' : typeof v === 'boolean' ? 'boolean' : 'string';
    if (Array.isArray(val)) {
      if (val.length && typeof val[0] === 'object' && val[0] !== null) out += emit(val[0], nm + 'Item');
      return out;
    }
    if (typeof val !== 'object' || val === null) return '';
    seen.add(nm);
    out += `interface ${nm} {\n`;
    for (const [k, v] of Object.entries(val)) {
      const t = Array.isArray(v) ? (v.length && typeof v[0] === 'object' ? nm + 'Item[]' : (typeof (v[0] ?? '') === 'string' ? 'string[]' : typeof (v[0] ?? 0) === 'number' ? 'number[]' : 'any[]')) : typeof v === 'object' && v !== null ? nm + k.charAt(0).toUpperCase() + k.slice(1) : v === null ? 'any' : typeof v;
      out += `  ${k}: ${t};\n`;
      if (typeof v === 'object' && v !== null && !Array.isArray(v)) out += emit(v, nm + k.charAt(0).toUpperCase() + k.slice(1));
    }
    return out + '}\n';
  };
  return emit(obj, name);
}
DV['json-to-typescript'] = {
  r: () => `${dvArea('dvIn', 'JSON sample', '{"id": 1, "name": "Tool Kraft", "tags": ["pdf", "local"], "meta": {"version": 2, "local": true}}')}${dvOutArea}`,
  m: (el, tool, { copyText }) => dvWire(el, { copyText }, (v) => {
    const o = JSON.parse(v);
    return jsonInterfaces(o, 'Root') || '// empty object';
  })
};
DV['json-to-sql'] = {
  r: () => `${dvArea('dvIn', 'JSON array of objects', '[{"id": 1, "name": "pdf-merge", "local": true}, {"id": 2, "name": "qr-generator", "local": true}]')}${dvRow('dvT', 'Table name', 'tools')}${dvOutArea}`,
  m: (el, tool, { copyText }) => {
    const run = () => {
      try {
        const arr = JSON.parse(el.querySelector('#dvIn').value);
        const table = el.querySelector('#dvT').value || 'data';
        const keys = [...new Set(arr.flatMap((r) => Object.keys(r)))];
        el.querySelector('#dvOut').value = arr.map((r) => `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${keys.map((k) => typeof r[k] === 'string' ? `'${String(r[k]).replace(/'/g, "''")}'` : JSON.stringify(r[k] ?? null)).join(', ')});`).join('\n');
      } catch (e) { el.querySelector('#dvOut').value = 'Parse error: ' + e.message; }
    };
    ['dvIn', 'dvT'].forEach((id) => el.querySelector('#' + id).addEventListener('input', run));
    run();
  }
};

/* --- Code to image --- */
DV['code-to-image'] = {
  r: () => `${dvArea('dvIn', 'Code', 'const greet = (name) => {\n  return `Hello, ${name}!`;\n};\ngreet("Tool Kraft");')}
    <div class="row-2">${selField('dvTheme', 'Theme', [['dark', 'Dark'], ['light', 'Light']], 'dark')}${numField('dvFs', 'Font size', '16', '1')}</div>
    <div class="modal-actions"><button type="button" id="dvGo" class="btn btn-yellow">Download PNG</button></div>
    <div class="preview-box" style="display:flex;justify-content:center;background:#f7f7f5;"><canvas id="dvCv"></canvas></div>`,
  m: (el, tool, { copyText }) => {
    const inp = el.querySelector('#dvIn'), theme = el.querySelector('#dvTheme'), fs = el.querySelector('#dvFs'), cv = el.querySelector('#dvCv');
    const draw = () => {
      const lines = inp.value.split('\n');
      const size = Math.max(10, +fs.value || 16);
      cv.width = 760; cv.height = Math.max(120, lines.length * size * 1.6 + 80);
      const c = cv.getContext('2d');
      const dark = theme.value === 'dark';
      c.fillStyle = dark ? '#1e1e1c' : '#f7f7f5'; c.fillRect(0, 0, cv.width, cv.height);
      c.fillStyle = dark ? '#ffe135' : '#0f0f0f';
      c.font = '800 ' + Math.round(size * 0.7) + 'px monospace';
      c.fillText('● ● ●', 28, 40);
      c.font = size + 'px "JetBrains Mono", monospace';
      c.fillStyle = dark ? '#f4f2ec' : '#0f0f0f';
      lines.forEach((l, i) => c.fillText(l, 28, 40 + size * (i + 1) * 1.6 - size * 0.4));
    };
    inp.addEventListener('input', draw);
    theme.addEventListener('change', draw);
    fs.addEventListener('input', draw);
    el.querySelector('#dvGo').onclick = () => {
      const a = document.createElement('a');
      a.href = cv.toDataURL('image/png');
      a.download = 'code.png';
      a.click();
    };
    draw();
  }
};

/* --- Diff checker --- */
DV['diff-checker'] = {
  r: () => `
    <div class="row-2">${dvArea('dvA2', 'Original', 'line one\nline two\nline three')}${dvArea('dvB2', 'Changed', 'line one\nline 2 changed\nline three\nline four added')}</div>
    <div id="dvSt"></div>
    <div id="dvPrev" class="preview-box" style="text-align:left;font-family:monospace;"></div>`,
  m: (el) => {
    const a = el.querySelector('#dvA2'), b = el.querySelector('#dvB2'), st = el.querySelector('#dvSt'), prev = el.querySelector('#dvPrev');
    const run = () => {
      const la = a.value.split('\n'), lb = b.value.split('\n');
      const n = Math.max(la.length, lb.length);
      let add = 0, rem = 0, rows = [];
      const dp = Array.from({ length: la.length + 1 }, () => new Array(lb.length + 1).fill(0));
      for (let i = la.length - 1; i >= 0; i--) for (let j = lb.length - 1; j >= 0; j--) dp[i][j] = la[i] === lb[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      let i = 0, j = 0;
      while (i < la.length && j < lb.length) {
        if (la[i] === lb[j]) { rows.push([' ', la[i]]); i++; j++; }
        else if (dp[i + 1][j] >= dp[i][j + 1]) { rows.push(['-', la[i]]); rem++; i++; }
        else { rows.push(['+', lb[j]]); add++; j++; }
      }
      while (i < la.length) { rows.push(['-', la[i++]]); rem++; }
      while (j < lb.length) { rows.push(['+', lb[j++]]); add++; }
      st.innerHTML = `<span class="badge-pass">+${add}</span> <span class="badge-fail">-${rem}</span>`;
      prev.innerHTML = rows.map(([s, l]) => `<div style="white-space:pre-wrap;">${s === '+' ? '<span style="background:#d9ffe1;">+ </span>' : s === '-' ? '<span style="background:#ffd9d9;">- </span>' : '  '}${l.replace(/</g, '&lt;')}</div>`).join('');
    };
    a.addEventListener('input', run); b.addEventListener('input', run); run();
  }
};

/* --- JavaScript playground (CSP-safe: snippet reference + copy) --- */
DV['javascript-playground'] = {
  r: () => `<div id="dvSt" class="status-line"><span class="badge-pass">Offline-safe</span> This site's Content-Security-Policy blocks <code>eval</code>, so snippets are provided as a copy-ready reference library instead of live execution — paste them into your browser DevTools console to run.</div>
    <input id="dvIn" class="input" placeholder="Filter snippets (array, date, string...)..." />
    <div id="dvList" class="status-list"></div>`,
  m: (el, tool, { copyText }) => {
    const snippets = [
      ['array', '// Dedupe an array\nconst uniq = [...new Set(arr)];'],
      ['array', '// Group objects by key\nconst grouped = Object.groupBy(items, (it) => it.category);'],
      ['array', '// Shuffle an array\narr.sort(() => Math.random() - 0.5);'],
      ['array', '// Sum a column\nconst total = items.reduce((sum, it) => sum + it.price, 0);'],
      ['date', '// Unix timestamp right now\nMath.floor(Date.now() / 1000);'],
      ['date', '// Days between two dates\nconst days = Math.round((new Date(b) - new Date(a)) / 86400000);'],
      ['string', '// Title-case a string\nconst title = s.replace(/\\b\\w/g, (c) => c.toUpperCase());'],
      ['string', '// Slugify\nconst slug = s.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");'],
      ['dom', '// Copy text to clipboard\nawait navigator.clipboard.writeText(text);'],
      ['dom', '// Download a generated file\nconst url = URL.createObjectURL(new Blob([data], { type: "text/plain" }));\nconst a = Object.assign(document.createElement("a"), { href: url, download: "file.txt" });\na.click();'],
      ['json', '// Pretty-print JSON\nconst pretty = JSON.stringify(obj, null, 2);'],
      ['async', '// Fetch with timeout\nconst res = await AbortSignal.timeout(5000) ? fetch(url, { signal: AbortSignal.timeout(5000) }) : null;']
    ];
    const inp = el.querySelector('#dvIn'), list = el.querySelector('#dvList');
    const run = () => {
      const f = (inp.value || '').toLowerCase();
      list.innerHTML = snippets.filter(([g]) => !f || g.includes(f)).map(([, code]) => `<pre style="white-space:pre-wrap;background:#1e1e1c;color:#f4f2ec;padding:10px;border:2px solid #000;border-radius:8px;margin:8px 0;">${code.replace(/</g, '&lt;')}</pre><button type="button" class="btn btn-white" data-c="${code.replace(/"/g, '&quot;').replace(/</g, '&lt;')}" style="margin-bottom:10px;">COPY SNIPPET</button>`).join('');
      list.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => copyText(b.dataset.c));
    };
    inp.addEventListener('input', run); run();
  }
};

const DEV_ENGINE_CUSTOM = DV;

/* --- Late additions: headers reference, JSON escape pair --- */
DV['http-headers-reference'] = {
  r: () => `<input id="dvIn" class="input" placeholder="Filter headers (cache, auth, cors, content)..." /><div id="dvList" class="status-list"></div>`,
  m: (el, tool, { copyText }) => {
    const headers = [
      ['Request', 'Host', 'Domain of the server, e.g. toolkraft.cc'],
      ['Request', 'User-Agent', 'Browser and OS identity of the visitor'],
      ['Request', 'Accept', 'Media types the client can process'],
      ['Request', 'Accept-Language', 'Preferred languages, e.g. en-GB,pl;q=0.8'],
      ['Request', 'Authorization', 'Credentials, e.g. Bearer <token>'],
      ['Request', 'Content-Type', 'Format of the request body (application/json, ...)'],
      ['Request', 'Cookie', 'Cookies previously set by this site'],
      ['Request', 'If-None-Match', 'ETag from a previous response → 304 revalidation'],
      ['Response', 'Content-Type', 'Format of the response body'],
      ['Response', 'Content-Length', 'Body size in bytes'],
      ['Response', 'Cache-Control', 'max-age, no-cache, immutable, ...'],
      ['Response', 'ETag', 'Version identifier for conditional requests'],
      ['Response', 'Set-Cookie', 'Send a cookie to the client'],
      ['Response', 'Location', 'Redirect target (3xx responses)'],
      ['Response', 'Content-Encoding', 'Compression: gzip, br, zstd'],
      ['Security', 'Content-Security-Policy', 'Restricts scripts, styles, frames and connections'],
      ['Security', 'Strict-Transport-Security', 'Forces HTTPS for future visits (HSTS)'],
      ['Security', 'X-Content-Type-Options', 'nosniff — block MIME sniffing'],
      ['Security', 'Referrer-Policy', 'How much referrer data crosses sites'],
      ['Security', 'Access-Control-Allow-Origin', 'CORS: who may read the response'],
      ['CORS', 'Access-Control-Allow-Methods', 'CORS: permitted HTTP methods'],
      ['CORS', 'Access-Control-Allow-Headers', 'CORS: permitted request headers']
    ];
    const inp = el.querySelector('#dvIn'), list = el.querySelector('#dvList');
    const run = () => {
      const f = (inp.value || '').toLowerCase();
      list.innerHTML = headers.filter(([g, n, d]) => !f || g.toLowerCase().includes(f) || n.toLowerCase().includes(f) || d.toLowerCase().includes(f)).map(([g, n, d]) => `<div style="padding:6px 0;border-bottom:1.5px solid #e5e5e5;"><span class="field-label" style="display:inline;margin-right:8px;">${g}</span><strong>${n}</strong> — ${d} <button type="button" class="btn btn-white" style="margin-left:8px;padding:2px 8px;" data-c="${n}">COPY</button></div>`).join('') || '<em>No match.</em>';
      list.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => copyText(b.dataset.c));
    };
    inp.addEventListener('input', run); run();
  }
};
const jsonEscapePair = (id, label) => {
  DV[id] = {
    r: () => `${dvArea('dvIn', label, label.includes('Escape') ? 'Line1\n"quoted"\ttab \\ backslash' : '"Line1\\n\\"quoted\\"\\ttab \\\\ backslash"')}
      <div class="modal-actions"><button type="button" id="dvC" class="btn btn-lavender">Copy</button></div>
      ${dvOutArea}`,
    m: (el, tool, ctx) => {
      const inp = el.querySelector('#dvIn'), out = el.querySelector('#dvOut');
      const apply = () => {
        try {
          out.value = id === 'json-escape' ? JSON.stringify(inp.value) : JSON.parse(inp.value);
        } catch (e) { out.value = 'Invalid escaped string: ' + e.message; }
      };
      inp.addEventListener('input', apply);
      el.querySelector('#dvC').onclick = () => ctx.copyText(out.value);
      apply();
    }
  };
};
jsonEscapePair('json-escape', 'Escape: plain text → JSON string literal');
jsonEscapePair('json-unescape', 'Unescape: JSON string literal → plain text');
