/* Guides: the questions open and close, and the payback calculator or the check to tick works. What the reader enters leaves the page only with an enquiry the reader sends (02-enquiry.js). */
(() => {
  'use strict';
  const box = document.getElementById('gdCalc');
  if (!box) return;
  const W = JSON.parse(box.dataset.words), R = JSON.parse(box.dataset.rates), form = box.querySelector('form'), out = k => box.querySelector(`[data-o="${k}"]`);
  const fields = [...form.querySelectorAll('input[inputmode]')], amounts = fields.filter(i => i.dataset.money);
  let cur = box.dataset.currency;
  const text = n => n.toLocaleString(cur === 'INR' ? 'en-IN' : 'en-GB');
  const num = i => { const t = i.value.replace(/[,\s₹£€$%AUS]/gi, ''); return /^\d*\.?\d+$|^\d+\.$/.test(t) ? Math.min(+t, +(i.dataset.max || Infinity)) : NaN; };
  const short = n => String(+n.toFixed(n < 10 ? 1 : 0));
  const money = n => {
    const a = Math.abs(n), s = (n < 0 ? '−' : '') + R[cur].sign;
    if (cur !== 'INR') return a >= 999500 ? `${s}${+(a / 1e6).toFixed(2)} million` : s + text(Math.round(a));
    if (a >= 9995000) return `${s}${+(a / 1e7).toFixed(2)} crore`;
    if (a >= 99950) return `${s}${+(a / 1e5).toFixed(1)} lakh`;
    return s + text(Math.round(a));
  };
  function work() {
    const v = {}; let whole = true;
    for (const i of fields) { v[i.name] = num(i); const bad = Number.isNaN(v[i.name]); if (bad) { i.setAttribute('aria-invalid', 'true'); whole = false; } else i.removeAttribute('aria-invalid'); }
    const why = out('why');
    out('label').hidden = false; why.hidden = true;
    if (!whole) {
      out('label').hidden = true; out('big').textContent = W.empty;
      ['saved', 'net', 'need'].forEach(k => { out(k).textContent = '–'; });
      return;
    }
    const lost = v.hours * 12 * v.rate, saved = lost * v.share / 100, net = saved - v.run;
    const need = lost ? (v.build / 2 + v.run) / lost * 100 : Infinity;
    out('saved').textContent = money(saved); out('net').textContent = money(net);
    out('need').textContent = need > 100 ? W.needOver : W.needValue.replace('{n}', String(Math.ceil(need - 1e-9)));
    if (net <= 0) { out('label').hidden = true; out('big').textContent = W.never; why.textContent = W.neverText; why.hidden = false; return; }
    out('big').textContent = W.months.replace('{n}', short(v.build / net * 12));
  }
  /* the numbers as one sentence, for the enquiry form; a guide can have a calculator and a check, so each keeps its own */
  box.gdNumbers = () => W.sentence.replace(/\{(\w+)\}/g, (m, k) => (k === 'cur' ? R[cur].sign : k === 'result' ? [out('label').hidden ? '' : W.label, out('big').textContent].join(' ').trim() : form.elements[k].value.trim()));
  form.addEventListener('submit', e => e.preventDefault());
  /* Another currency: every amount is converted from what was last typed, so that changing back brings the same number back. Three figures are enough, such as 26,900. */
  const typed = new Map(), keep = i => typed.set(i, { n: num(i), cur });
  amounts.forEach(keep);
  const change = to => {
    cur = to;
    for (const i of amounts) {
      const t = typed.get(i);
      if (!Number.isNaN(t.n)) i.value = text(t.cur === cur ? t.n : +(t.n * R[t.cur].rupees / R[cur].rupees).toPrecision(3));
    }
    box.querySelectorAll('[data-cur]').forEach(x => { x.textContent = R[cur].sign; });
  };
  form.addEventListener('input', e => { if (e.target.name === 'currency') change(e.target.value); else if (typed.has(e.target)) keep(e.target); work(); });
  form.addEventListener('change', e => { if (e.target.name === 'currency') return; const n = num(e.target); if (!Number.isNaN(n)) e.target.value = text(n); });
  work();
  /* It starts in the currency of the visitor's country, unless the guide is for one market or the reader has begun. A pound or a dirham takes the place of the Australian dollar, so that four stay in the row. */
  let begun = false;
  form.addEventListener('input', () => { begun = true; }, { once: true });
  if (cur === 'INR') fetch('/api/visit').then(r => (r.ok ? r.json() : {})).then(({ currency: to }) => {
    if (begun || !R[to] || to === cur) return;
    const of = k => [...form.elements.currency].find(i => i.value === k), i = of(to) || of('AUD');
    if (i.value !== to) { i.value = to; i.setAttribute('aria-label', R[to].name); i.nextElementSibling.textContent = to; }
    i.checked = true; change(to); work();
  }).catch(() => {});
})();
(() => {
  'use strict';
  const box = document.getElementById('gdCheck');
  if (!box) return;
  const W = JSON.parse(box.dataset.words), ticks = [...box.querySelectorAll('input')], out = k => box.querySelector(`[data-o="${k}"]`), bars = box.querySelectorAll('.gd-meter i');
  const open = () => ticks.filter(t => !t.checked), fill = t => t.replace('{n}', String(ticks.length - open().length)).replace('{total}', String(ticks.length));
  function work() {
    const n = ticks.length - open().length, level = W.levels.find(l => n <= l.upTo);
    out('count').textContent = fill(W.count); out('title').textContent = level.title; out('text').textContent = level.text;
    bars.forEach((b, i) => b.classList.toggle('on', i < n));
    /* the next three gaps, so that the list stays something to act on */
    const gaps = open().slice(0, 3).map(t => t.dataset.gap);
    out('gaps').replaceChildren(...(gaps.length ? gaps : [W.none]).map(t => Object.assign(document.createElement('li'), { textContent: t })));
  }
  box.gdNumbers = () => fill(W.sentence).replace('{gaps}', () => open().map(t => t.parentElement.querySelector('b').textContent).join('; ') || '–');
  box.querySelector('form').addEventListener('submit', e => e.preventDefault());
  box.addEventListener('change', work);
  work();
})();
