const WORDS = ['amber','anchor','atlas','badge','bamboo','beacon','binary','blossom','bold','brass','breeze','brick','bright','canyon','carbon','castle','cedar','cipher','cloud','cobalt','comet','copper','coral','craft','crown','delta','desert','echo','ember','falcon','fiber','flint','forest','forge','frost','galaxy','glacier','granite','harbor','horizon','indigo','iron','ivory','jasper','kernel','kraft','lantern','laser','lemon','lunar','magnet','maple','marble','matrix','mercury','mint','mirror','nebula','neon','nimbus','oak','obsidian','ocean','omega','onyx','orbit','otter','ozone','paper','pebble','photon','pine','pixel','planet','prism','pulse','quartz','radar','raven','ridge','ripple','river','rocket','ruby','saffron','sage','saturn','shadow','signal','silver','slate','solar','spark','sphere','spiral','steel','stone','storm','summit','timber','topaz','torch','trail','turbo','vapor','velvet','vertex','violet','vortex','walnut','wave','zenith','zephyr'];

export function render(tool) {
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
      <textarea id="secIn" class="textarea">toolkraft.app</textarea>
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
