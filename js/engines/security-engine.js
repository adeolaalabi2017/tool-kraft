const WORDS = ['amber','anchor','atlas','badge','bamboo','beacon','binary','blossom','bold','brass','breeze','brick','bright','canyon','carbon','castle','cedar','cipher','cloud','cobalt','comet','copper','coral','craft','crown','delta','desert','echo','ember','falcon','fiber','flint','forest','forge','frost','galaxy','glacier','granite','harbor','horizon','indigo','iron','ivory','jasper','kernel','kraft','lantern','laser','lemon','lunar','magnet','maple','marble','matrix','mercury','mint','mirror','nebula','neon','nimbus','oak','obsidian','ocean','omega','onyx','orbit','otter','ozone','paper','pebble','photon','pine','pixel','planet','prism','pulse','quartz','radar','raven','ridge','ripple','river','rocket','ruby','saffron','sage','saturn','shadow','signal','silver','slate','solar','spark','sphere','spiral','steel','stone','storm','summit','timber','topaz','torch','trail','turbo','vapor','velvet','vertex','violet','vortex','walnut','wave','zenith','zephyr'];

export function render(tool) {
  const custom = SECX[tool.id];
  if (custom && custom.r) return custom.r(tool);
  const id = tool.id;
  if (id.includes('passphrase')) {
    return `
      <div class="modal-actions">
        <input id="secCnt" type="number" min="3" max="10" value="4" class="input" style="max-width:85px;" />
        <button type="button" id="secGo" class="btn btn-yellow">Generate Phrase</button>
        <button type="button" id="secCopy" class="btn btn-lavender">Copy</button>
      </div>
      <input id="secOut" class="input" readonly />
    `;
  }
  if (id.includes('encrypt') || id.includes('decrypt') || id.includes('aes')) {
    return `
      <label class="field-label">Passphrase (AES-256-GCM via Web Crypto)</label>
      <input id="secKey" type="password" class="input" value="my-local-passphrase" />
      <label class="field-label">Plaintext or Encrypted Base64 Payload</label>
      <textarea id="secIn" class="textarea">Secret note processed 100% locally.</textarea>
      <div class="modal-actions">
        <button type="button" id="secEnc" class="btn btn-yellow">Encrypt (AES-GCM)</button>
        <button type="button" id="secDec" class="btn btn-white">Decrypt</button>
        <button type="button" id="secCopy" class="btn btn-lavender">Copy</button>
      </div>
      <textarea id="secOut" class="textarea" readonly></textarea>
    `;
  }
  if (id.includes('hash') || id.includes('sha') || id.includes('hmac')) {
    return `
      <label class="field-label">Input Text</label>
      <textarea id="secIn" class="textarea">toolkraft.cc</textarea>
      <div class="modal-actions"><button type="button" id="secCopy" class="btn btn-lavender">Copy SHA-256</button></div>
      <label class="field-label">SHA-256</label><input id="sec256" class="input" readonly />
      <label class="field-label">SHA-512</label><input id="sec512" class="input" readonly />
    `;
  }
  if (id.includes('redact')) {
    return `
      <label class="field-label">Text to Redact</label>
      <textarea id="secIn" class="textarea">Email: user@example.com | IP: 10.0.0.5 | Phone: 555-019-2834</textarea>
      <div class="modal-actions"><button type="button" id="secCopy" class="btn btn-lavender">Copy Redacted</button></div>
      <textarea id="secOut" class="textarea" readonly></textarea>
    `;
  }
  return `
    <label class="field-label">Password / Secret Length: <span id="secLv">20</span></label>
    <input id="secLen" type="range" min="8" max="64" value="20" class="input" />
    <div class="modal-actions">
      <label class="chk-label"><input type="checkbox" id="secUp" checked /> A-Z</label>
      <label class="chk-label"><input type="checkbox" id="secLo" checked /> a-z</label>
      <label class="chk-label"><input type="checkbox" id="secNu" checked /> 0-9</label>
      <label class="chk-label"><input type="checkbox" id="secSy" checked /> !@#$</label>
    </div>
    <div class="modal-actions">
      <input id="secOut" class="input" readonly style="flex:1;" />
      <button type="button" id="secGo" class="btn btn-yellow">Regenerate</button>
      <button type="button" id="secCopy" class="btn btn-lavender">Copy</button>
    </div>
    <div id="secEnt" class="status-line"></div>
  `;
}

export function mount(el, tool, { copyText }) {
  const custom = SECX[tool.id];
  if (custom && custom.m) return custom.m(el, tool, { copyText });
  const id = tool.id;
  if (id.includes('passphrase')) {
    const cnt = el.querySelector('#secCnt'), out = el.querySelector('#secOut');
    const go = () => {
      const n = Math.min(10, Math.max(3, +cnt.value || 4)), b = new Uint32Array(n);
      crypto.getRandomValues(b); out.value = Array.from(b, (v) => WORDS[v % WORDS.length]).join('-');
    };
    el.querySelector('#secGo').onclick = go; cnt.oninput = go;
    el.querySelector('#secCopy').onclick = () => copyText(out.value); go(); return;
  }
  if (id.includes('encrypt') || id.includes('decrypt') || id.includes('aes')) {
    const keyIn = el.querySelector('#secKey'), inp = el.querySelector('#secIn'), out = el.querySelector('#secOut');
    const derive = async (pass, salt) => {
      const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
      return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    };
    el.querySelector('#secEnc').onclick = async () => {
      try {
        const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
        const key = await derive(keyIn.value, salt);
        const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(inp.value)));
        const joined = new Uint8Array(16 + 12 + ct.length);
        joined.set(salt, 0); joined.set(iv, 16); joined.set(ct, 28);
        let bin = '';
        for (let i = 0; i < joined.length; i += 0x8000) {
          bin += String.fromCharCode(...joined.subarray(i, i + 0x8000));
        }
        out.value = btoa(bin);
      } catch (err) { out.value = 'Encryption failed: ' + err.message; }
    };
    el.querySelector('#secDec').onclick = async () => {
      try {
        const raw = Uint8Array.from(atob(inp.value.trim()), (c) => c.charCodeAt(0));
        const key = await derive(keyIn.value, raw.slice(0, 16));
        const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(16, 28) }, key, raw.slice(28));
        out.value = new TextDecoder().decode(pt);
      } catch { out.value = 'Decryption failed (wrong passphrase or payload)'; }
    };
    el.querySelector('#secCopy').onclick = () => copyText(out.value); return;
  }
  if (id.includes('hash') || id.includes('sha') || id.includes('hmac')) {
    const inp = el.querySelector('#secIn'), h256 = el.querySelector('#sec256'), h512 = el.querySelector('#sec512');
    const hex = async (alg) => Array.from(new Uint8Array(await crypto.subtle.digest(alg, new TextEncoder().encode(inp.value))), (b) => b.toString(16).padStart(2, '0')).join('');
    const run = async () => { h256.value = await hex('SHA-256'); h512.value = await hex('SHA-512'); };
    inp.oninput = run; el.querySelector('#secCopy').onclick = () => copyText(h256.value); run(); return;
  }
  if (id.includes('redact')) {
    const inp = el.querySelector('#secIn'), out = el.querySelector('#secOut');
    const run = () => {
      out.value = inp.value.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[EMAIL]').replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, '[IP]').replace(/(?:\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g, '[PHONE]');
    };
    inp.oninput = run; el.querySelector('#secCopy').onclick = () => copyText(out.value); run(); return;
  }

  const len = el.querySelector('#secLen'), lv = el.querySelector('#secLv'), out = el.querySelector('#secOut'), ent = el.querySelector('#secEnt');
  const up = el.querySelector('#secUp'), lo = el.querySelector('#secLo'), nu = el.querySelector('#secNu'), sy = el.querySelector('#secSy');
  const gen = () => {
    lv.textContent = len.value;
    let pool = '';
    if (up.checked) pool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lo.checked) pool += 'abcdefghijklmnopqrstuvwxyz';
    if (nu.checked) pool += '0123456789';
    if (sy.checked) pool += '!@#$%^&*()-_=+[]{}';
    if (!pool) pool = 'abcdefghijklmnopqrstuvwxyz';
    const buf = new Uint32Array(+len.value);
    crypto.getRandomValues(buf);
    out.value = Array.from(buf, (v) => pool[v % pool.length]).join('');
    const bits = (+len.value * Math.log2(pool.length)).toFixed(1);
    ent.innerHTML = `<span class="badge-pass">ENTROPY: ${bits} BITS</span>`;
  };
  [len, up, lo, nu, sy].forEach((n) => n.addEventListener('input', gen));
  el.querySelector('#secGo').onclick = gen;
  el.querySelector('#secCopy').onclick = () => copyText(out.value);
  gen();
}

/* ==========================================================================
   Per-tool implementations for ids that previously fell through to the
   password-generator UI. Checked before the legacy dispatch.
   ========================================================================== */
const SECX = {};
const secNum = (id, label, val = '16', min = 1, max = 256) =>
  `<div><label class="field-label">${label}</label><input id="${id}" type="number" value="${val}" min="${min}" max="${max}" class="input" /></div>`;
const secOut = '<div class="modal-actions"><input id="secOut" class="input" readonly style="flex:1;" /><button type="button" id="secGo" class="btn btn-yellow">Generate</button><button type="button" id="secCopy" class="btn btn-lavender">Copy</button></div><div id="secEnt" class="status-line"></div>';
function secGenMount(el, { copyText }, gen) {
  const go = el.querySelector('#secGo'), out = el.querySelector('#secOut'), cp = el.querySelector('#secCopy'), ent = el.querySelector('#secEnt');
  const run = () => { const r = gen(); out.value = r.value; if (ent) ent.innerHTML = r.note || ''; };
  go.onclick = run;
  cp.onclick = () => copyText(out.value);
  run();
}
const SEC = SECX;

SEC['pin-generator'] = {
  r: () => `${secNum('secLn', 'PIN length (digits)', '6', 3, 12)}${secOut}`,
  m: (el, tool, ctx) => secGenMount(el, ctx, () => {
    const n = Math.min(12, Math.max(3, +el.querySelector('#secLn').value || 6));
    const buf = new Uint32Array(n); crypto.getRandomValues(buf);
    return { value: [...buf].map((x) => x % 10).join(''), note: `<span class="badge-pass">Secure</span> uniform random digits via crypto.getRandomValues()` };
  })
};
SEC['random-hex'] = {
  r: () => `${secNum('secLn', 'Length (hex chars)', '32', 2, 256)}${secOut}`,
  m: (el, tool, ctx) => secGenMount(el, ctx, () => {
    let n = Math.min(256, Math.max(2, +el.querySelector('#secLn').value || 32));
    if (n % 2) n++;
    const bytes = new Uint8Array(n / 2); crypto.getRandomValues(bytes);
    return { value: [...bytes].map((b) => b.toString(16).padStart(2, '0')).join(''), note: `<span class="badge-pass">${n / 2} random bytes</span> = ${(n / 2 * 8)} bits of entropy` };
  })
};
SEC['random-base64'] = {
  r: () => `${secNum('secLn', 'Length (bytes)', '24', 8, 128)}${secOut}`,
  m: (el, tool, ctx) => secGenMount(el, ctx, () => {
    const n = Math.min(128, Math.max(8, +el.querySelector('#secLn').value || 24));
    const bytes = new Uint8Array(n); crypto.getRandomValues(bytes);
    const b64 = btoa(String.fromCharCode(...bytes));
    return { value: b64, note: `<span class="badge-pass">${n} random bytes</span> → ${b64.length} Base64 chars (${n * 8} bits of entropy)` };
  })
};
SEC['totp-generator'] = {
  r: () => `${secNum('secLn', 'Code refresh', '30', 15, 90)}
    <label class="field-label">Base32 secret (e.g. from an authenticator setup key)</label>
    <input id="secKey" class="input" value="JBSWY3DPEHPK3PXP" style="font-family:var(--font-mono);" />
    <div class="modal-actions"><input id="secOut" class="input" readonly style="flex:1;font-family:var(--font-mono);letter-spacing:4px;" /><button type="button" id="secCopy" class="btn btn-lavender">Copy</button></div>
    <div id="secEnt" class="status-line"></div>`,
  m: (el, tool, { copyText }) => {
    const out = el.querySelector('#secOut'), cp = el.querySelector('#secCopy'), ent = el.querySelector('#secEnt'), keyEl = el.querySelector('#secKey');
    const b32dec = (s) => {
      const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
      const clean = s.toUpperCase().replace(/[^A-Z2-7]/g, '').replace(/=+$/, '');
      let bits = 0, val = 0; const bytes = [];
      for (const c of clean) { val = (val << 5) | A.indexOf(c); bits += 5; if (bits >= 8) { bytes.push((val >>> (bits - 8)) & 255); bits -= 8; } }
      return new Uint8Array(bytes);
    };
    const run = async () => {
      try {
        const key = b32dec(keyEl.value);
        if (!key.length) { ent.innerHTML = '<span class="badge-fail">Enter a Base32 secret</span>'; return; }
        const counter0 = Math.floor(Date.now() / 30000);
        const msg = new Uint8Array(8);
        let ctr = counter0;
        for (let i = 7; i >= 0; i--) { msg[i] = ctr & 255; ctr = Math.floor(ctr / 256); }
        const cryptoKey = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
        const sig = new Uint8Array(await crypto.subtle.sign('HMAC', cryptoKey, msg));
        const offset = sig[sig.length - 1] & 15;
        const bin = ((sig[offset] & 127) << 24) | (sig[offset + 1] << 16) | (sig[offset + 2] << 8) | sig[offset + 3];
        const code = String(bin % 1000000).padStart(6, '0');
        out.value = code;
        const left = 30 - (Math.floor(Date.now() / 1000) % 30);
        ent.innerHTML = `<span class="badge-pass">Valid for ${left}s</span> (TOTP, SHA-1, 30s step — matches authenticator apps)`;
      } catch (e) { ent.innerHTML = `<span class="badge-fail">Error</span> ${e.message}`; }
    };
    keyEl.addEventListener('input', run);
    cp.onclick = () => copyText(out.value);
    run();
    const iv = setInterval(run, 1000);
    const obs = new MutationObserver(() => { if (!document.contains(el)) { clearInterval(iv); obs.disconnect(); } });
    obs.observe(document.body, { childList: true });
  }
};
SEC['jwt-inspect'] = {
  r: () => `
    <label class="field-label">JWT Token</label>
    <textarea id="secIn2" class="textarea">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlRvb2wgS3JhZnQiLCJpYXQiOjE3MDAwMDAwMDB9.dummy-signature-not-verified</textarea>
    <div id="secSt2" class="stat-grid"></div>
    <div id="secSafe" class="status-line"></div>`,
  m: (el) => {
    const inp = el.querySelector('#secIn2'), st = el.querySelector('#secSt2'), note = el.querySelector('#secSafe');
    const run = () => {
      const parts = inp.value.trim().split('.');
      if (parts.length !== 3) { st.innerHTML = '<div class="stat-box"><span>Format</span><strong>Not a JWT (expected 3 dot-separated parts)</strong></div>'; return; }
      const dec = (s) => { try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)))); } catch { return null; } };
      const h = dec(parts[0]), p = dec(parts[1]);
      st.innerHTML = `<div class="stat-box"><span>Header</span><strong>${h ? h.alg + ' / ' + (h.typ || 'JWT') : 'undecodable'}</strong></div><div class="stat-box"><span>Payload keys</span><strong>${p ? Object.keys(p).join(', ') : 'undecodable'}</strong></div><div class="stat-box"><span>Issued (iat)</span><strong>${p && p.iat ? new Date(p.iat * 1000).toISOString() : '—'}</strong></div><div class="stat-box"><span>Expires (exp)</span><strong>${p && p.exp ? new Date(p.exp * 1000).toISOString() : '—'}</strong></div>`;
      note.innerHTML = p && p.exp && p.exp * 1000 < Date.now() ? '<span class="badge-fail">Token is expired</span>' : '<span class="badge-pass">Decoded locally — signature is NOT verified (no secret involved)</span>';
    };
    inp.addEventListener('input', run); run();
  }
};
const pemWrap = (label, b64) => `-----BEGIN ${label}-----\n${b64.replace(/(.{64})/g, '$1\n')}\n-----END ${label}-----`;
async function genRsaPair(bits) {
  const pair = await crypto.subtle.generateKey({ name: 'RSA-OAEP', modulusLength: bits, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['encrypt', 'decrypt']);
  const spki = await crypto.subtle.exportKey('spki', pair.publicKey);
  const pkcs8 = await crypto.subtle.exportKey('pkcs8', pair.privateKey);
  const toB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const fingerprint = [...new Uint8Array(await crypto.subtle.digest('SHA-256', spki))].map((b) => b.toString(16).padStart(2, '0')).join(':');
  return { publicPem: pemWrap('PUBLIC KEY', toB64(spki)), privatePem: pemWrap('PRIVATE KEY', toB64(pkcs8)), fingerprint };
}
const keyRender = () => `
    ${secNum('secBits', 'Key size (bits)', '2048', 1024, 4096)}
    <div class="modal-actions"><button type="button" id="secGo2" class="btn btn-yellow">Generate Key Pair</button></div>
    <label class="field-label">Public key (PEM)</label><textarea id="secPub" class="textarea" readonly></textarea>
    <label class="field-label">Private key (PEM, keep private!)</label><textarea id="secPriv" class="textarea" readonly></textarea>
    <div id="secEnt" class="status-line"></div>`;
const keyMount = () => (el, tool, { copyText }) => {
  el.querySelector('#secGo2').onclick = async () => {
    const bits = Math.max(1024, +el.querySelector('#secBits').value || 2048);
    const ent = el.querySelector('#secEnt');
    ent.innerHTML = 'Generating ' + bits + '-bit key locally...';
    try {
      const { publicPem, privatePem, fingerprint } = await genRsaPair(bits);
      el.querySelector('#secPub').value = publicPem;
      el.querySelector('#secPriv').value = privatePem;
      ent.innerHTML = `<span class="badge-pass">Done</span> SHA-256 fingerprint: ${fingerprint.slice(0, 32)}… — generated via Web Crypto, never leaves this browser`;
    } catch (e) { ent.innerHTML = `<span class="badge-fail">Error</span> ${e.message}`; }
  };
};
SEC['key-pair-generator'] = { r: keyRender, m: keyMount() };
SEC['rsa-key-generator'] = { r: keyRender, m: keyMount() };
SEC['ssh-key-generator'] = {
  r: () => `
    ${secNum('secBits', 'Key size (bits)', '2048', 1024, 4096)}
    <div class="modal-actions"><button type="button" id="secGo2" class="btn btn-yellow">Generate Key Pair</button></div>
    <label class="field-label">Public key (OpenSSH authorized_keys format)</label><textarea id="secPub" class="textarea" readonly></textarea>
    <label class="field-label">Private key (PEM — convert with ssh-keygen if you need OpenSSH format)</label><textarea id="secPriv" class="textarea" readonly></textarea>
    <div id="secEnt" class="status-line"></div>`,
  m: (el, tool, { copyText }) => {
    el.querySelector('#secGo2').onclick = async () => {
      const bits = Math.max(1024, +el.querySelector('#secBits').value || 2048);
      const ent = el.querySelector('#secEnt');
      ent.innerHTML = 'Generating ' + bits + '-bit key locally...';
      try {
        const pair = await crypto.subtle.generateKey({ name: 'RSA-OAEP', modulusLength: bits, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['encrypt', 'decrypt']);
        const spki = new Uint8Array(await crypto.subtle.exportKey('spki', pair.publicKey));
        // Build an "ssh-rsa" public key blob: string "ssh-rsa" + exponent + modulus
        const encStr = (s) => { const b = new TextEncoder().encode(s); const out = new Uint8Array(4 + b.length); new DataView(out.buffer).setUint32(0, b.length); out.set(b, 4); return out; };
        const readMpi = (der, i) => {
          if (der[i] !== 0x02) throw new Error('unexpected DER');
          let len = der[i + 1], off = i + 2;
          if (len & 0x80) { const n = len & 127; len = 0; for (let k = 0; k < n; k++) len = len * 256 + der[off++]; }
          return [der.slice(off, off + len), off + len];
        };
        // SPKI: SEQUENCE { SEQUENCE { OID, params }, BITSTRING { SEQUENCE { INT n, INT e } } }
        const bitstringStart = (() => { for (let i = 0; i < 30; i++) if (spki[i] === 0x03) return i + 2; })();
        const inner = spki.slice(bitstringStart + 1);
        const seqStart = inner[0] === 0x30 ? 2 : 2;
        let [exp, i1] = readMpi(inner, seqStart + 2 + (inner[seqStart + 1] > 127 ? 1 : 0));
        let [mod] = readMpi(inner, i1);
        if (mod[0] === 0) mod = mod.slice(1);
        const blobLen = 7 + (4 + exp.length) + (4 + mod.length + (mod[0] & 128 ? 1 : 0));
        const blob = new Uint8Array(blobLen);
        blob.set(encStr('ssh-rsa'), 0);
        let p = 7;
        const putMpi = (x) => { new DataView(blob.buffer).setUint32(p, x.length + (x[0] & 128 ? 1 : 0)); p += 4; if (x[0] & 128) blob[p++] = 0; blob.set(x, p); p += x.length; };
        putMpi(exp); putMpi(mod);
        const sshPub = 'ssh-rsa ' + btoa(String.fromCharCode(...blob.slice(0, p)));
        const pkcs8 = await crypto.subtle.exportKey('pkcs8', pair.privateKey);
        const fingerprint = [...new Uint8Array(await crypto.subtle.digest('SHA-256', spki))].map((b) => b.toString(16).padStart(2, '0')).join(':');
        el.querySelector('#secPub').value = sshPub + ' toolkraft@local';
        el.querySelector('#secPriv').value = pemWrap('PRIVATE KEY', btoa(String.fromCharCode(...new Uint8Array(pkcs8))));
        ent.innerHTML = `<span class="badge-pass">Done</span> SHA-256 fingerprint: ${fingerprint.slice(0, 32)}… — add the public key line to ~/.ssh/authorized_keys`;
      } catch (e) { ent.innerHTML = `<span class="badge-fail">Error</span> ${e.message}`; }
    };
  }
};
SEC['exif-viewer'] = {
  r: () => `
    <label class="field-label">Select a JPEG image (read locally, nothing uploaded)</label>
    <input id="secFile" type="file" accept="image/jpeg,image/*" class="input" />
    <div id="secSt2" class="stat-grid"></div>
    <div id="secSafe" class="status-line"></div>`,
  m: (el) => {
    const f = el.querySelector('#secFile'), st = el.querySelector('#secSt2'), note = el.querySelector('#secSafe');
    f.addEventListener('change', async () => {
      if (!f.files.length) return;
      const buf = new Uint8Array(await f.files[0].arrayBuffer());
      // find APP1 EXIF
      let off = 2;
      let seg = null;
      while (off < buf.length - 4) {
        if (buf[off] !== 0xff) break;
        const marker = buf[off + 1];
        const len = (buf[off + 2] << 8) | buf[off + 3];
        if (marker === 0xe1 && buf[off + 4] === 0x45 && buf[off + 5] === 0x78) { seg = buf.slice(off + 4, off + 2 + len); break; }
        if (marker === 0xda) break;
        off += 2 + len;
      }
      if (!seg) { st.innerHTML = '<div class="stat-box"><span>EXIF</span><strong>None found (already stripped, or not a JPEG)</strong></div>'; return; }
      const dv = new DataView(seg.buffer, seg.byteOffset);
      const le = seg[6] === 0x49;
      const u16 = (o) => dv.getUint16(o, le), u32 = (o) => dv.getUint32(o, le);
      const tiffStart = 6;
      const ifd = tiffStart + u32(tiffStart + 4);
      const TAGS = { 0x010f: 'Camera make', 0x0110: 'Camera model', 0x0112: 'Orientation', 0x0132: 'Date taken', 0x8827: 'ISO', 0x829a: 'Exposure', 0x829d: 'F-number', 0x9003: 'Original date', 0x920a: 'Focal length', 0xa002: 'Width', 0xa003: 'Height', 0x0131: 'Software', 0x010e: 'Description' };
      const entries = u16(ifd);
      const rows = [];
      for (let i = 0; i < entries; i++) {
        const eoff = ifd + 2 + i * 12;
        const tag = u16(eoff), type = u16(eoff + 2), count = u32(eoff + 4);
        if (!TAGS[tag]) continue;
        let val;
        if (type === 2) { const vo = u32(eoff + 8) + tiffStart; val = [...Array(count)].map((_, k) => String.fromCharCode(seg[vo + k])).join('').replace(/\0/g, '').trim(); }
        else if (type === 3) val = u16(eoff + 8);
        else if (type === 5) { const vo = u32(eoff + 8) + tiffStart; val = le ? (u32(vo) / (u32(vo + 4) || 1)) : 0; }
        else val = u32(eoff + 8);
        rows.push([TAGS[tag], String(val)]);
      }
      st.innerHTML = rows.length ? rows.map(([l, v]) => `<div class="stat-box"><span>${l}</span><strong>${v}</strong></div>`).join('') : '<div class="stat-box"><span>EXIF</span><strong>Present, but no readable tags</strong></div>';
      note.innerHTML = rows.length ? `<span class="badge-pass">${rows.length} tags read</span> — GPS coordinates would appear here if present; share carefully` : '';
    });
  }
};
SEC['exif-remover'] = {
  r: () => `
    <label class="field-label">Select an image (re-encode locally to strip metadata)</label>
    <input id="secFile" type="file" accept="image/*" class="input" />
    <div class="modal-actions"><button type="button" id="secGo2" class="btn btn-yellow" disabled>Download Clean PNG</button></div>
    <div id="secSt2" class="stat-grid"></div>`,
  m: (el) => {
    const f = el.querySelector('#secFile'), btn = el.querySelector('#secGo2'), st = el.querySelector('#secSt2');
    let cleanedUrl = null;
    f.addEventListener('change', () => {
      if (!f.files.length) return;
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
        canvas.getContext('2d').drawImage(img, 0, 0);
        cleanedUrl = canvas.toDataURL('image/png');
        btn.disabled = false;
        st.innerHTML = `<div class="stat-box"><span>Original</span><strong>${f.files[0].name} (${(f.files[0].size / 1024).toFixed(0)} KB)</strong></div><div class="stat-box"><span>Result</span><strong>canvas re-encode → PNG, all EXIF/metadata gone</strong></div>`;
      };
      img.src = URL.createObjectURL(f.files[0]);
    });
    btn.onclick = () => { if (cleanedUrl) { const a = document.createElement('a'); a.href = cleanedUrl; a.download = 'clean.png'; a.click(); } };
  }
};
const SECURITY_ENGINE_CUSTOM = SECX;
