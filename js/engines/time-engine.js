export const TIME_TOOL_IDS = new Set([
  'time-calculator',
  'duration-calculator',
  'date-difference',
  'timezone-converter',
  'world-clock',
  'relative-time',
  'countdown-timer',
  'timer',
  'stopwatch',
  'pomodoro-timer',
  'age-calculator',
  'pace-calculator',
  'work-hours-calculator',
  'business-days-calculator',
  'meeting-time-planner',
  'decimal-time-converter',
  'sleep-cycle-calculator'
]);

const IANA_ZONES = [
  ['UTC', 'UTC'],
  ['New York', 'America/New_York'],
  ['San Francisco', 'America/Los_Angeles'],
  ['London', 'Europe/London'],
  ['Berlin', 'Europe/Berlin'],
  ['Tokyo', 'Asia/Tokyo'],
  ['Mumbai', 'Asia/Kolkata']
];

function parseHMS(str) {
  const parts = String(str || '0').trim().split(':').map((n) => parseFloat(n) || 0);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 3600 + parts[1] * 60;
  return parts[0] * 3600;
}

function fmtHMS(totalSec) {
  const sign = totalSec < 0 ? '-' : '';
  let s = Math.abs(Math.round(totalSec));
  const h = Math.floor(s / 3600); s %= 3600;
  const m = Math.floor(s / 60); s %= 60;
  return `${sign}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function beepDone() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.frequency.value = 660;
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {}
}

export function render(tool) {
  const id = tool.id;
  if (id === 'time-calculator') {
    return `
      <div class="row-2">
        <div><label class="field-label" for="tcA">Duration A (HH:MM:SS)</label><input id="tcA" class="input" value="02:30:00" /></div>
        <div><label class="field-label" for="tcB">Duration B (HH:MM:SS)</label><input id="tcB" class="input" value="01:45:00" /></div>
      </div>
      <div class="modal-actions">
        <button type="button" id="tcAdd" class="btn btn-yellow">ADD (+)</button>
        <button type="button" id="tcSub" class="btn btn-white">SUBTRACT (-)</button>
        <button type="button" id="tcCopy" class="btn btn-lavender">COPY</button>
      </div>
      <div id="tcStats" class="stat-grid"></div>
    `;
  }
  if (id === 'duration-calculator') {
    return `
      <div class="row-2">
        <div><label class="field-label" for="dcStart">Start Time</label><input id="dcStart" type="time" value="09:00" class="input" /></div>
        <div><label class="field-label" for="dcEnd">End Time</label><input id="dcEnd" type="time" value="17:30" class="input" /></div>
      </div>
      <div id="dcStats" class="stat-grid"></div>
    `;
  }
  if (id === 'date-difference') {
    const today = new Date().toISOString().slice(0, 10);
    return `
      <div class="row-2">
        <div><label class="field-label" for="ddA">Start Date</label><input id="ddA" type="date" value="${today}" class="input" /></div>
        <div><label class="field-label" for="ddB">End Date</label><input id="ddB" type="date" value="2027-01-01" class="input" /></div>
      </div>
      <div id="ddStats" class="stat-grid"></div>
    `;
  }
  if (id === 'timezone-converter' || id === 'world-clock') {
    return `
      <div class="row-2">
        <div><label class="field-label" for="tzDt">Reference Date &amp; Time (Local)</label><input id="tzDt" type="datetime-local" class="input" /></div>
        <div><label class="field-label" style="visibility:hidden;">Now</label><button type="button" id="tzNow" class="btn btn-yellow">USE CURRENT TIME</button></div>
      </div>
      <div id="tzGrid" class="stat-grid"></div>
    `;
  }
  if (id === 'relative-time') {
    return `
      <label class="field-label" for="rtDt">Target Date &amp; Time</label>
      <input id="rtDt" type="datetime-local" class="input" />
      <div id="rtOut" class="preview-box"></div>
    `;
  }
  if (id === 'stopwatch') {
    return `
      <div id="swDisp" class="keycode-box">00:00.00</div>
      <div class="modal-actions">
        <button type="button" id="swToggle" class="btn btn-yellow">START</button>
        <button type="button" id="swLap" class="btn btn-white">LAP</button>
        <button type="button" id="swReset" class="btn btn-white">RESET</button>
      </div>
      <div id="swLaps" class="status-list"></div>
    `;
  }
  if (id === 'countdown-timer' || id === 'timer' || id === 'pomodoro-timer') {
    const mins = id === 'pomodoro-timer' ? 25 : 5;
    return `
      <div id="cdDisp" class="keycode-box">${String(mins).padStart(2, '0')}:00</div>
      <div class="modal-actions">
        <label class="field-label" for="cdMin" style="margin:0;">Minutes</label>
        <input id="cdMin" type="number" min="1" max="180" value="${mins}" class="input" style="max-width:95px;" />
        <button type="button" class="btn btn-white" data-preset="25">25m Focus</button>
        <button type="button" class="btn btn-white" data-preset="5">5m Break</button>
        <button type="button" class="btn btn-white" data-preset="15">15m Break</button>
      </div>
      <div class="modal-actions">
        <button type="button" id="cdToggle" class="btn btn-yellow">START</button>
        <button type="button" id="cdReset" class="btn btn-white">RESET</button>
      </div>
    `;
  }
  if (id === 'age-calculator') {
    return `
      <label class="field-label" for="agDob">Date of Birth</label>
      <input id="agDob" type="date" value="1998-06-15" class="input" style="max-width:220px;" />
      <div id="agStats" class="stat-grid"></div>
    `;
  }
  if (id === 'pace-calculator') {
    return `
      <div class="row-2">
        <div><label class="field-label" for="pcDist">Distance (km)</label><input id="pcDist" type="number" step="0.1" value="5" class="input" /></div>
        <div><label class="field-label" for="pcTime">Duration (HH:MM:SS)</label><input id="pcTime" value="00:25:00" class="input" /></div>
      </div>
      <div id="pcStats" class="stat-grid"></div>
    `;
  }
  if (id === 'work-hours-calculator') {
    return `
      <div class="row-2">
        <div><label class="field-label" for="whStart">Start Time</label><input id="whStart" type="time" value="09:00" class="input" /></div>
        <div><label class="field-label" for="whEnd">End Time</label><input id="whEnd" type="time" value="17:30" class="input" /></div>
        <div><label class="field-label" for="whBreak">Unpaid Break (min)</label><input id="whBreak" type="number" min="0" value="30" class="input" /></div>
        <div><label class="field-label" for="whRate">Hourly Rate ($ optional)</label><input id="whRate" type="number" min="0" value="0" placeholder="0.00" class="input" /></div>
      </div>
      <div id="whStats" class="stat-grid"></div>
    `;
  }
  if (id === 'business-days-calculator') {
    const today = new Date().toISOString().slice(0, 10);
    return `
      <div class="row-2">
        <div><label class="field-label" for="bdStart">Start Date</label><input id="bdStart" type="date" value="${today}" class="input" /></div>
        <div><label class="field-label" for="bdDays">Business Days (+/-)</label><input id="bdDays" type="number" value="10" class="input" /></div>
      </div>
      <div id="bdOut" class="stat-grid"></div>
    `;
  }
  if (id === 'meeting-time-planner') {
    return `
      <label class="field-label" for="mtHour">UTC Hour (0-23): <span id="mtHv">14:00 UTC</span></label>
      <input id="mtHour" type="range" min="0" max="23" value="14" class="input" />
      <div id="mtGrid" class="status-list"></div>
    `;
  }
  if (id === 'decimal-time-converter') {
    return `
      <div class="row-2">
        <div><label class="field-label" for="dtH">Hours</label><input id="dtH" type="number" min="0" value="2" class="input" /></div>
        <div><label class="field-label" for="dtM">Minutes</label><input id="dtM" type="number" min="0" max="59" value="45" class="input" /></div>
        <div><label class="field-label" for="dtS">Seconds</label><input id="dtS" type="number" min="0" max="59" value="0" class="input" /></div>
        <div><label class="field-label" for="dtDec">Decimal Hours</label><input id="dtDec" type="number" step="0.01" value="2.75" class="input" /></div>
      </div>
      <div class="modal-actions"><button type="button" id="dtCopy" class="btn btn-lavender">COPY DECIMAL</button></div>
    `;
  }
  return `
    <label class="field-label" for="slWake">Target Wake-Up Time</label>
    <input id="slWake" type="time" value="07:00" class="input" style="max-width:200px;" />
    <div id="slGrid" class="stat-grid"></div>
  `;
}

export function mount(el, tool, { copyText }) {
  const id = tool.id;

  if (id === 'time-calculator') {
    const a = el.querySelector('#tcA'), b = el.querySelector('#tcB'), st = el.querySelector('#tcStats');
    let op = 1, last = '';
    const run = () => {
      const sec = parseHMS(a.value) + op * parseHMS(b.value);
      last = fmtHMS(sec);
      st.innerHTML = `
        <div class="stat-box"><span>Result (HH:MM:SS)</span><strong>${last}</strong></div>
        <div class="stat-box"><span>Total Minutes</span><strong>${(sec / 60).toFixed(2)}</strong></div>
        <div class="stat-box"><span>Decimal Hours</span><strong>${(sec / 3600).toFixed(2)} hrs</strong></div>
      `;
    };
    el.querySelector('#tcAdd').onclick = () => { op = 1; run(); };
    el.querySelector('#tcSub').onclick = () => { op = -1; run(); };
    el.querySelector('#tcCopy').onclick = () => copyText(last);
    a.oninput = b.oninput = run;
    run(); return;
  }

  if (id === 'duration-calculator') {
    const s = el.querySelector('#dcStart'), e = el.querySelector('#dcEnd'), st = el.querySelector('#dcStats');
    const run = () => {
      const [sh, sm] = s.value.split(':').map(Number), [eh, em] = e.value.split(':').map(Number);
      let mins = (eh * 60 + em) - (sh * 60 + sm);
      if (mins < 0) mins += 1440;
      st.innerHTML = `
        <div class="stat-box"><span>Elapsed</span><strong>${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m</strong></div>
        <div class="stat-box"><span>Total Minutes</span><strong>${mins}</strong></div>
        <div class="stat-box"><span>Decimal Hours</span><strong>${(mins / 60).toFixed(2)} hrs</strong></div>
      `;
    };
    s.oninput = e.oninput = run; run(); return;
  }

  if (id === 'date-difference') {
    const a = el.querySelector('#ddA'), b = el.querySelector('#ddB'), st = el.querySelector('#ddStats');
    const run = () => {
      const d1 = new Date(a.value + 'T00:00:00'), d2 = new Date(b.value + 'T00:00:00');
      if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) return;
      const days = Math.round(Math.abs(d2 - d1) / 86400000);
      const start = d1 <= d2 ? new Date(d1) : new Date(d2);
      const end = d1 <= d2 ? d2 : d1;
      let weekdays = 0;
      for (const cur = new Date(start); cur < end; cur.setDate(cur.getDate() + 1)) {
        const wd = cur.getDay();
        if (wd !== 0 && wd !== 6) weekdays++;
      }
      st.innerHTML = `
        <div class="stat-box"><span>Total Days</span><strong>${days}</strong></div>
        <div class="stat-box"><span>Weeks</span><strong>${Math.floor(days / 7)}w ${days % 7}d</strong></div>
        <div class="stat-box"><span>Weekdays</span><strong>${weekdays}</strong></div>
        <div class="stat-box"><span>Total Hours</span><strong>${(days * 24).toLocaleString()}</strong></div>
      `;
    };
    a.oninput = b.oninput = run; run(); return;
  }

  if (id === 'timezone-converter' || id === 'world-clock') {
    const dt = el.querySelector('#tzDt'), grid = el.querySelector('#tzGrid');
    const setNow = () => {
      const now = new Date();
      const off = now.getTimezoneOffset() * 60000;
      dt.value = new Date(now - off).toISOString().slice(0, 16);
      draw();
    };
    const draw = () => {
      const base = dt.value ? new Date(dt.value) : new Date();
      grid.innerHTML = IANA_ZONES.map(([label, tz]) => {
        const formatted = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', weekday: 'short', month: 'short', day: 'numeric' }).format(base);
        return `<div class="stat-box"><span>${label}</span><strong>${formatted}</strong></div>`;
      }).join('');
    };
    el.querySelector('#tzNow').onclick = setNow;
    dt.oninput = draw;
    setNow(); return;
  }

  if (id === 'relative-time') {
    const dt = el.querySelector('#rtDt'), out = el.querySelector('#rtOut');
    const now = new Date(Date.now() + 3600000 * 5);
    dt.value = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    const run = () => {
      const diffSec = Math.round((new Date(dt.value) - Date.now()) / 1000);
      const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
      const abs = Math.abs(diffSec);
      const txt = abs < 60 ? rtf.format(diffSec, 'second')
        : abs < 3600 ? rtf.format(Math.round(diffSec / 60), 'minute')
        : abs < 86400 ? rtf.format(Math.round(diffSec / 3600), 'hour')
        : rtf.format(Math.round(diffSec / 86400), 'day');
      out.innerHTML = `<strong>Relative:</strong> ${txt} (${diffSec} seconds from now)`;
    };
    dt.oninput = run; run(); return;
  }

  if (id === 'stopwatch') {
    const disp = el.querySelector('#swDisp'), tog = el.querySelector('#swToggle'), laps = el.querySelector('#swLaps');
    let elapsed = 0, lastTick = 0, timerId = null, lapCount = 0;
    const fmt = (ms) => {
      const m = String(Math.floor(ms / 60000)).padStart(2, '0');
      const s = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
      const cs = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
      return `${m}:${s}.${cs}`;
    };
    const stop = () => { clearInterval(timerId); timerId = null; tog.textContent = 'START'; };
    tog.onclick = () => {
      if (timerId) { stop(); return; }
      lastTick = performance.now();
      tog.textContent = 'PAUSE';
      timerId = setInterval(() => {
        if (!document.contains(el)) { stop(); return; }
        const now = performance.now();
        elapsed += now - lastTick; lastTick = now;
        disp.textContent = fmt(elapsed);
      }, 50);
    };
    el.querySelector('#swLap').onclick = () => {
      lapCount++;
      const row = document.createElement('div');
      row.className = 'preview-box';
      row.textContent = `Lap ${lapCount}: ${fmt(elapsed)}`;
      laps.prepend(row);
    };
    el.querySelector('#swReset').onclick = () => { stop(); elapsed = 0; lapCount = 0; disp.textContent = '00:00.00'; laps.innerHTML = ''; };
    return;
  }

  if (id === 'countdown-timer' || id === 'timer' || id === 'pomodoro-timer') {
    const disp = el.querySelector('#cdDisp'), minIn = el.querySelector('#cdMin'), tog = el.querySelector('#cdToggle');
    let remSec = (+minIn.value || 5) * 60, timerId = null;
    const draw = () => {
      const m = String(Math.floor(remSec / 60)).padStart(2, '0');
      const s = String(remSec % 60).padStart(2, '0');
      disp.textContent = `${m}:${s}`;
    };
    const stop = () => { clearInterval(timerId); timerId = null; tog.textContent = 'START'; };
    const reset = () => { stop(); remSec = Math.max(1, +minIn.value || 5) * 60; draw(); };
    tog.onclick = () => {
      if (timerId) { stop(); return; }
      tog.textContent = 'PAUSE';
      timerId = setInterval(() => {
        if (!document.contains(el)) { stop(); return; }
        if (remSec > 0) { remSec--; draw(); }
        if (remSec === 0) { stop(); beepDone(); }
      }, 1000);
    };
    el.querySelector('#cdReset').onclick = reset;
    minIn.oninput = reset;
    el.querySelectorAll('[data-preset]').forEach((b) => { b.onclick = () => { minIn.value = b.dataset.preset; reset(); }; });
    draw(); return;
  }

  if (id === 'age-calculator') {
    const dob = el.querySelector('#agDob'), st = el.querySelector('#agStats');
    const run = () => {
      const b = new Date(dob.value + 'T00:00:00'), now = new Date();
      if (Number.isNaN(b.getTime())) return;
      let yrs = now.getFullYear() - b.getFullYear(), mos = now.getMonth() - b.getMonth(), days = now.getDate() - b.getDate();
      if (days < 0) { mos--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
      if (mos < 0) { yrs--; mos += 12; }
      const totalDays = Math.floor((now - b) / 86400000);
      st.innerHTML = `
        <div class="stat-box"><span>Exact Age</span><strong>${yrs}y ${mos}m ${days}d</strong></div>
        <div class="stat-box"><span>Total Days</span><strong>${totalDays.toLocaleString()}</strong></div>
      `;
    };
    dob.oninput = run; run(); return;
  }

  if (id === 'pace-calculator') {
    const dist = el.querySelector('#pcDist'), time = el.querySelector('#pcTime'), st = el.querySelector('#pcStats');
    const run = () => {
      const km = Math.max(0.01, +dist.value || 1), sec = Math.max(1, parseHMS(time.value));
      const pKm = sec / km, kmh = km / (sec / 3600);
      st.innerHTML = `
        <div class="stat-box"><span>Pace / km</span><strong>${Math.floor(pKm / 60)}:${String(Math.round(pKm % 60)).padStart(2, '0')}</strong></div>
        <div class="stat-box"><span>Speed</span><strong>${kmh.toFixed(2)} km/h</strong></div>
        <div class="stat-box"><span>Speed (mph)</span><strong>${(kmh * 0.621371).toFixed(2)} mph</strong></div>
      `;
    };
    dist.oninput = time.oninput = run; run(); return;
  }

  if (id === 'work-hours-calculator') {
    const s = el.querySelector('#whStart'), e = el.querySelector('#whEnd'), br = el.querySelector('#whBreak'), rt = el.querySelector('#whRate'), st = el.querySelector('#whStats');
    const run = () => {
      const [sh, sm] = s.value.split(':').map(Number), [eh, em] = e.value.split(':').map(Number);
      let gross = (eh * 60 + em) - (sh * 60 + sm);
      if (gross < 0) gross += 1440;
      const net = Math.max(0, gross - (parseInt(br.value, 10) || 0));
      const dec = net / 60;
      const ot = Math.max(0, dec - 8);
      const pay = dec * (parseFloat(rt.value) || 0);
      st.innerHTML = `
        <div class="stat-box"><span>Net Hours</span><strong>${Math.floor(net / 60)}h ${String(net % 60).padStart(2, '0')}m</strong></div>
        <div class="stat-box"><span>Decimal Hours</span><strong>${dec.toFixed(2)} hrs</strong></div>
        <div class="stat-box"><span>Overtime (&gt;8h)</span><strong>${ot.toFixed(2)} hrs</strong></div>
        <div class="stat-box"><span>Est. Pay</span><strong>$${pay.toFixed(2)}</strong></div>
      `;
    };
    [s, e, br, rt].forEach((n) => n.addEventListener('input', run));
    run(); return;
  }

  if (id === 'business-days-calculator') {
    const st = el.querySelector('#bdStart'), dIn = el.querySelector('#bdDays'), out = el.querySelector('#bdOut');
    const run = () => {
      const cur = new Date(st.value + 'T00:00:00');
      if (Number.isNaN(cur.getTime())) return;
      let rem = parseInt(dIn.value, 10) || 0;
      const step = rem >= 0 ? 1 : -1;
      rem = Math.abs(rem);
      while (rem > 0) {
        cur.setDate(cur.getDate() + step);
        const day = cur.getDay();
        if (day !== 0 && day !== 6) rem--;
      }
      out.innerHTML = `
        <div class="stat-box"><span>Target Date</span><strong>${cur.toISOString().slice(0, 10)}</strong></div>
        <div class="stat-box"><span>Weekday</span><strong>${cur.toLocaleDateString('en-US', { weekday: 'long' })}</strong></div>
      `;
    };
    st.oninput = dIn.oninput = run; run(); return;
  }

  if (id === 'meeting-time-planner') {
    const hr = el.querySelector('#mtHour'), hv = el.querySelector('#mtHv'), grid = el.querySelector('#mtGrid');
    const run = () => {
      const h = parseInt(hr.value, 10);
      hv.textContent = `${String(h).padStart(2, '0')}:00 UTC`;
      const ref = new Date(Date.UTC(2026, 0, 15, h, 0, 0));
      grid.innerHTML = IANA_ZONES.map(([city, tz]) => {
        const localHour = parseInt(new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: '2-digit', hour12: false }).format(ref), 10);
        const label = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(ref);
        const ok = localHour >= 9 && localHour < 17;
        return `<div class="preview-box" style="display:flex;justify-content:space-between;align-items:center;"><strong>${city}: ${label}</strong><span class="${ok ? 'badge-pass' : 'badge-fail'}">${ok ? 'WORK HOURS' : 'OFF HOURS'}</span></div>`;
      }).join('');
    };
    hr.oninput = run; run(); return;
  }

  if (id === 'decimal-time-converter') {
    const h = el.querySelector('#dtH'), m = el.querySelector('#dtM'), s = el.querySelector('#dtS'), dec = el.querySelector('#dtDec');
    const fromHms = () => {
      const total = (+h.value || 0) + (+m.value || 0) / 60 + (+s.value || 0) / 3600;
      dec.value = +total.toFixed(4);
    };
    const fromDec = () => {
      let totalSec = Math.max(0, Math.round((parseFloat(dec.value) || 0) * 3600));
      h.value = Math.floor(totalSec / 3600); totalSec %= 3600;
      m.value = Math.floor(totalSec / 60);
      s.value = totalSec % 60;
    };
    [h, m, s].forEach((n) => n.addEventListener('input', fromHms));
    dec.oninput = fromDec;
    el.querySelector('#dtCopy').onclick = () => copyText(dec.value);
    return;
  }

  // sleep-cycle-calculator
  const wake = el.querySelector('#slWake'), grid = el.querySelector('#slGrid');
  const run = () => {
    const [wh, wm] = wake.value.split(':').map(Number);
    const wakeMin = wh * 60 + wm;
    grid.innerHTML = [6, 5, 4].map((cycles) => {
      const bedMin = ((wakeMin - cycles * 90 - 15) % 1440 + 1440) % 1440;
      const hh = String(Math.floor(bedMin / 60)).padStart(2, '0');
      const mm = String(bedMin % 60).padStart(2, '0');
      return `<div class="stat-box"><span>${cycles} Cycles (${(cycles * 1.5).toFixed(1)}h)</span><strong>${hh}:${mm}</strong></div>`;
    }).join('');
  };
  wake.oninput = run; run();
}
