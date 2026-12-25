/* Guides: the questions open and close, and the payback calculator works. The numbers leave the page only with an enquiry the reader sends (02-enquiry.js). */
RK.faq(document.getElementById('faqList'));
(() => {
  'use strict';
  const box = document.getElementById('gdCalc');
  if (!box) return;
  const W = JSON.parse(box.dataset.words), form = box.querySelector('form'), out = k => box.querySelector(`[data-o="${k}"]`);
  const num = i => { const t = i.value.replace(/[,\s₹%]/g, ''); return /^\d*\.?\d+$|^\d+\.$/.test(t) ? Math.min(+t, +(i.dataset.max || Infinity)) : NaN; };
  const short = n => String(+n.toFixed(n < 10 ? 1 : 0));
  const money = n => {
    const a = Math.abs(n), s = n < 0 ? '−₹' : '₹';
    if (a >= 9995000) return `${s}${+(a / 1e7).toFixed(2)} crore`;
    if (a >= 99950) return `${s}${+(a / 1e5).toFixed(1)} lakh`;
    return s + Math.round(a).toLocaleString('en-IN');
  };
  function work() {
    const v = {}; let whole = true;
    for (const i of form.elements) { v[i.name] = num(i); const bad = Number.isNaN(v[i.name]); if (bad) { i.setAttribute('aria-invalid', 'true'); whole = false; } else i.removeAttribute('aria-invalid'); }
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
  /* the numbers as one sentence, for the enquiry form */
  window.gdNumbers = () => W.sentence.replace(/\{(\w+)\}/g, (m, k) => (k === 'result' ? [out('label').hidden ? '' : W.label, out('big').textContent].join(' ').trim() : form.elements[k].value.trim()));
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('input', work);
  form.addEventListener('change', e => { const n = num(e.target); if (!Number.isNaN(n)) e.target.value = n.toLocaleString('en-IN'); });
  work();
})();
