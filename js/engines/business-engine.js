function isDocTool(id) {
  return ['invoice', 'receipt', 'quote', 'estimate', 'purchase', 'timesheet', 'proposal', 'contract'].some((k) => id.includes(k));
}

export function render(tool) {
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
