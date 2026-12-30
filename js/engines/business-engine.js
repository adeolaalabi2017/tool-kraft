function isDocTool(id) {
  return ['invoice', 'receipt', 'quote', 'estimate', 'purchase', 'timesheet', 'proposal', 'contract', 'bill', 'credit-note', 'expense-report', 'packing-slip', 'proforma'].some((k) => id.includes(k));
}

export function render(tool) {
  const custom = BZX[tool.id];
  if (custom && custom.r) return custom.r(tool);
  if (isDocTool(tool.id)) {
    const label = tool.title.replace(/ Generator| Maker/i, '');
    return `
      <div class="row-2">
        <div><label class="field-label">From (Business)</label><input id="bzFrom" class="input" value="" placeholder="Your Business Name" /></div>
        <div><label class="field-label">Bill To (Client)</label><input id="bzTo" class="input" value="" placeholder="Client Company" /></div>
      </div>
      <div class="row-2">
        <div><label class="field-label">Item Description</label><input id="bzItem" class="input" value="Frontend Architecture & UI" /></div>
        <div><label class="field-label">Qty × Price ($) &amp; Tax (%)</label><div class="modal-actions"><input id="bzQty" type="number" value="2" class="input" style="width:70px;" /><input id="bzPrice" type="number" value="450" class="input" style="width:90px;" /><input id="bzTax" type="number" value="10" class="input" style="width:70px;" /></div></div>
      </div>
      <div id="bzDoc" class="preview-box" style="background:#fff;"></div>
      <div class="modal-actions">
        <button type="button" id="bzPrint" class="btn btn-yellow">Print / Save as PDF</button>
      </div>
    `;
  }
  return `
    <div class="row-2">
      <div><label class="field-label">Revenue / Price ($)</label><input id="bzRev" type="number" value="1500" class="input" /></div>
      <div><label class="field-label">Cost / Expense ($)</label><input id="bzCost" type="number" value="900" class="input" /></div>
      <div><label class="field-label">Tax / Growth (%)</label><input id="bzRate" type="number" value="15" class="input" /></div>
    </div>
    <div id="bzStats" class="stat-grid"></div>
  `;
}

export function mount(el, tool, { escapeHtml }) {
  const custom = BZX[tool.id];
  if (custom && custom.m) return custom.m(el, tool, { escapeHtml });
  if (isDocTool(tool.id)) {
    const from = el.querySelector('#bzFrom'), to = el.querySelector('#bzTo'), item = el.querySelector('#bzItem');
    const qty = el.querySelector('#bzQty'), price = el.querySelector('#bzPrice'), tax = el.querySelector('#bzTax'), doc = el.querySelector('#bzDoc');
    const draw = () => {
      const sub = (+qty.value || 0) * (+price.value || 0);
      const tx = sub * ((+tax.value || 0) / 100);
      const tot = sub + tx;
      doc.innerHTML = `
        <div style="display:flex;justify-content:space-between;border-bottom:2px solid #000;padding-bottom:8px;margin-bottom:8px;">
          <strong>${escapeHtml(tool.title.toUpperCase())}</strong>
          <span>#${Math.floor(1000 + (sub % 8999))} · ${new Date().toISOString().slice(0, 10)}</span>
        </div>
        <div><strong>From:</strong> ${escapeHtml(from.value || '[Your Business]')} &nbsp;|&nbsp; <strong>To:</strong> ${escapeHtml(to.value || '[Client Company]')}</div>
        <div style="margin:10px 0;padding:8px;border:1.5px solid #000;background:#fafaf8;">
          ${escapeHtml(item.value || '[Item]')}: ${qty.value} × $${(+price.value || 0).toFixed(2)} = <strong>$${sub.toFixed(2)}</strong>
        </div>
        <div style="text-align:right;">Subtotal: $${sub.toFixed(2)} · Tax (${tax.value}%): $${tx.toFixed(2)} · <strong>Total: $${tot.toFixed(2)}</strong></div>
      `;
    };
    [from, to, item, qty, price, tax].forEach((n) => n.addEventListener('input', draw));
    el.querySelector('#bzPrint').onclick = () => {
      const w = window.open('', '_blank', 'width=760,height=600');
      if (w) { w.document.write(`<html><body style="font-family:sans-serif;padding:32px;">${doc.innerHTML}</body></html>`); w.document.close(); w.print(); }
    };
    draw(); return;
  }

  const rev = el.querySelector('#bzRev'), cost = el.querySelector('#bzCost'), rate = el.querySelector('#bzRate'), stats = el.querySelector('#bzStats');
  const run = () => {
    const R = +rev.value || 0, C = +cost.value || 0, T = +rate.value || 0;
    const profit = R - C;
    const margin = R ? (profit / R) * 100 : 0;
    const markup = C ? (profit / C) * 100 : 0;
    const roi = C ? ((R - C) / C) * 100 : 0;
    const withTax = R * (1 + T / 100);
    stats.innerHTML = `
      <div class="stat-box"><span>Net Profit</span><strong>$${profit.toFixed(2)}</strong></div>
      <div class="stat-box"><span>Margin</span><strong>${margin.toFixed(1)}%</strong></div>
      <div class="stat-box"><span>Markup / ROI</span><strong>${markup.toFixed(1)}%</strong></div>
      <div class="stat-box"><span>Total + ${T}%</span><strong>$${withTax.toFixed(2)}</strong></div>
    `;
  };
  [rev, cost, rate].forEach((n) => n.addEventListener('input', run));
  run();
}

/* ==========================================================================
   Per-tool implementations for ids that previously fell through to the
   generic revenue/cost calculator. Checked before the legacy dispatch.
   ========================================================================== */
const BZX = {};
const bzNum = (id, label, val = '0', step = 'any') =>
  `<div><label class="field-label">${label}</label><input id="${id}" type="number" value="${val}" step="${step}" class="input" /></div>`;
const bzOut = '<div id="bzOut" class="stat-grid"></div>';
const bzBoxes = (items) => items.map(([l, v]) => `<div class="stat-box"><span>${l}</span><strong>${v}</strong></div>`).join('');
function bzWire(el, ids, calc) {
  const out = el.querySelector('#bzOut');
  const upd = () => {
    const v = {};
    ids.forEach((i) => { const n = el.querySelector('#' + i); v[i] = n ? n.value : ''; });
    out.innerHTML = bzBoxes(calc(v));
  };
  ids.forEach((i) => { const n = el.querySelector('#' + i); if (n) n.addEventListener('input', upd); });
  upd();
}
const BZ = BZX;

BZ['salary-calculator'] = {
  r: () => `${bzNum('w1', 'Amount', '25')}${bzNum('h1', 'Hours per week', '40', '1')}${bzNum('d1', 'Working days per week', '5', '1')}${bzNum('off1', 'Unpaid weeks off per year', '4', '1')}${bzOut}`,
  m: (el) => bzWire(el, ['w1', 'h1', 'd1', 'off1'], (v) => {
    const amt = +v.w1, hpw = Math.max(1, +v.h1), dpw = Math.max(1, +v.d1), off = Math.max(0, +v.off1);
    const wks = 52 - off;
    const isHourly = amt < 1000;
    const hourly = isHourly ? amt : amt / (hpw * wks);
    const weekly = hourly * hpw, monthly = weekly * 52 / 12, yearly = weekly * wks;
    return [['Hourly', '$' + hourly.toFixed(2)], ['Weekly', '$' + weekly.toFixed(2)], ['Monthly', '$' + monthly.toFixed(2)], ['Yearly', '$' + yearly.toFixed(2)], ['Daily (' + dpw + 'd/wk)', '$' + (weekly / dpw).toFixed(2)]];
  })
};
BZ['commission-calculator'] = {
  r: () => `${bzNum('c1', 'Sales amount ($)', '20000')}${bzNum('c2', 'Commission rate (%)', '5')}${bzNum('c3', 'Base salary ($/month)', '2000')}${bzOut}`,
  m: (el) => bzWire(el, ['c1', 'c2', 'c3'], (v) => {
    const sales = +v.c1, rate = (+v.c2) / 100, base = +v.c3;
    const comm = sales * rate;
    return [['Commission', '$' + comm.toFixed(2)], ['Base (period)', '$' + base.toFixed(2)], ['Total earnings', '$' + (comm + base).toFixed(2)], ['Effective rate', base + comm ? ((comm / (base + comm)) * 100).toFixed(1) + '%' : '—']];
  })
};
BZ['roi-calculator'] = {
  r: () => `${bzNum('r1', 'Amount invested ($)', '5000')}${bzNum('r2', 'Final value ($)', '7500')}${bzNum('r3', 'Holding period (years)', '2', '0.1')}${bzOut}`,
  m: (el) => bzWire(el, ['r1', 'r2', 'r3'], (v) => {
    const inv = +v.r1, fin = +v.r2, yrs = Math.max(0.01, +v.r3);
    if (!(inv > 0)) return [['ROI', '—']];
    const roi = (fin - inv) / inv * 100;
    const annual = (Math.pow(fin / inv, 1 / yrs) - 1) * 100;
    return [['Total ROI', roi.toFixed(2) + '%'], ['Annualized (CAGR)', annual.toFixed(2) + '%'], ['Net profit', '$' + (fin - inv).toFixed(2)], ['Verdict', roi >= 0 ? 'Profitable' : 'Loss']];
  })
};
BZ['roas-calculator'] = {
  r: () => `${bzNum('ro1', 'Revenue from ads ($)', '12000')}${bzNum('ro2', 'Ad spend ($)', '3000')}${bzOut}`,
  m: (el) => bzWire(el, ['ro1', 'ro2'], (v) => {
    const rev = +v.ro1, spend = +v.ro2;
    if (!(spend > 0)) return [['ROAS', '—']];
    return [['ROAS', (rev / spend).toFixed(2) + '×'], ['Profit (less spend)', '$' + (rev - spend).toFixed(2)], ['Break-even ROAS', '1.0×'], ['Verdict', rev >= spend ? 'Profitable' : 'Losing money']];
  })
};
BZ['conversion-rate'] = {
  r: () => `${bzNum('cv1', 'Visitors', '10000', '1')}${bzNum('cv2', 'Conversions', '320', '1')}${bzOut}`,
  m: (el) => bzWire(el, ['cv1', 'cv2'], (v) => {
    const vis = +v.cv1, conv = +v.cv2;
    if (!(vis > 0)) return [['Conversion rate', '—']];
    return [['Conversion rate', (conv / vis * 100).toFixed(2) + '%'], ['1 in', (vis / Math.max(1, conv)).toFixed(1) + ' visitors'], ['To hit 5%', Math.ceil(vis * 0.05) + ' conversions']];
  })
};
BZ['ctr-calculator'] = {
  r: () => `${bzNum('ct1', 'Impressions', '50000', '1')}${bzNum('ct2', 'Clicks', '900', '1')}${bzOut}`,
  m: (el) => bzWire(el, ['ct1', 'ct2'], (v) => {
    const imp = +v.ct1, clicks = +v.ct2;
    if (!(imp > 0)) return [['CTR', '—']];
    return [['CTR', (clicks / imp * 100).toFixed(2) + '%'], ['Avg clicks per 1000 impressions', (clicks / imp * 1000).toFixed(1)]];
  })
};
BZ['cpm-calculator'] = {
  r: () => `${bzNum('cm1', 'Total cost ($)', '250')}${bzNum('cm2', 'Impressions', '100000', '1')}${bzOut}`,
  m: (el) => bzWire(el, ['cm1', 'cm2'], (v) => {
    const cost = +v.cm1, imp = +v.cm2;
    if (!(imp > 0)) return [['CPM', '—']];
    return [['CPM (cost per 1000)', '$' + (cost / imp * 1000).toFixed(2)], ['Impressions per $1', Math.round(imp / Math.max(0.01, cost))]];
  })
};
BZ['cpc-calculator'] = {
  r: () => `${bzNum('cp1', 'Total cost ($)', '250')}${bzNum('cp2', 'Clicks', '1200', '1')}${bzOut}`,
  m: (el) => bzWire(el, ['cp1', 'cp2'], (v) => {
    const cost = +v.cp1, clicks = +v.cp2;
    if (!(clicks > 0)) return [['CPC', '—']];
    return [['CPC', '$' + (cost / clicks).toFixed(2)], ['Clicks per $10', Math.round(clicks / Math.max(0.01, cost) * 10)]];
  })
};
BZ['break-even-calculator'] = {
  r: () => `${bzNum('be1', 'Fixed costs ($)', '4000')}${bzNum('be2', 'Price per unit ($)', '50')}${bzNum('be3', 'Variable cost per unit ($)', '30')}${bzOut}`,
  m: (el) => bzWire(el, ['be1', 'be2', 'be3'], (v) => {
    const fixed = +v.be1, price = +v.be2, varc = +v.be3;
    const margin = price - varc;
    if (margin <= 0) return [['Break-even', 'price must exceed variable cost']];
    return [['Contribution margin', '$' + margin.toFixed(2) + '/unit'], ['Break-even units', Math.ceil(fixed / margin)], ['Break-even revenue', '$' + (Math.ceil(fixed / margin) * price).toFixed(2)], ['Profit at +100 units', '$' + (100 * margin).toFixed(2)]];
  })
};
BZ['revenue-calculator'] = {
  r: () => `${bzNum('rv1', 'Price per unit ($)', '49')}${bzNum('rv2', 'Units sold', '1200', '1')}${bzNum('rv3', 'Returns/refunds (%)', '3')}${bzOut}`,
  m: (el) => bzWire(el, ['rv1', 'rv2', 'rv3'], (v) => {
    const price = +v.rv1, units = +v.rv2, refunds = (+v.rv3) / 100;
    const gross = price * units, net = gross * (1 - refunds);
    return [['Gross revenue', '$' + gross.toFixed(2)], ['Net after refunds', '$' + net.toFixed(2)], ['Refunded amount', '$' + (gross - net).toFixed(2)], ['Avg per unit (net)', '$' + (units ? net / units : 0).toFixed(2)]];
  })
};
BZ['freelance-rate-calculator'] = {
  r: () => `${bzNum('fr1', 'Target yearly income ($)', '80000')}${bzNum('fr2', 'Billable hours per week', '25', '1')}${bzNum('fr3', 'Unpaid weeks off', '6', '1')}${bzNum('fr4', 'Business expenses ($/yr)', '6000')}${bzOut}`,
  m: (el) => bzWire(el, ['fr1', 'fr2', 'fr3', 'fr4'], (v) => {
    const target = +v.fr1, hbw = Math.max(1, +v.fr2), off = Math.max(0, +v.fr3), exp = +v.fr4;
    const billable = hbw * (52 - off);
    const rate = (target + exp) / billable;
    return [['Minimum hourly rate', '$' + rate.toFixed(2)], ['Comfortable rate (+20%)', '$' + (rate * 1.2).toFixed(2)], ['Billable hours/yr', String(billable)], ['Effective weekly income', '$' + (rate * hbw).toFixed(0)]];
  })
};
const BUSINESS_ENGINE_CUSTOM = BZX;
