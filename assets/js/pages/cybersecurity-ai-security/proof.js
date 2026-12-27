/* Independent proof: one of the two parts is open and its sample stands beside it. A link to #exposure or #trust opens the right one, on every screen. */
(() => {
  'use strict';
  const box = document.getElementById('partners'); if (!box) return;
  const ids = ['exposure', 'trust'], items = [...box.querySelectorAll('.pf-l>li')], pics = [...box.querySelectorAll('.pf-r>.pf-s')], rows = [...box.querySelectorAll('details')];
  const show = k => {
    items.forEach((li, i) => { li.classList.toggle('on', i === k); li.querySelector('button').setAttribute('aria-expanded', String(i === k)); });
    pics.forEach((p, i) => p.classList.toggle('on', i === k));
  };
  /* both answers take the room of the taller one, so choosing never moves the page */
  const fit = () => {
    const inner = items.map(li => li.querySelector('.pf-b')); let h = 0;
    box.style.removeProperty('--pf-h'); inner.forEach(b => { h = Math.max(h, b.scrollHeight); }); box.style.setProperty('--pf-h', `${h + 24}px`);
  };
  if (items.length) {
    items.forEach((li, k) => li.querySelector('button').addEventListener('click', () => show(k)));
    fit(); document.fonts?.ready.then(fit); addEventListener('resize', fit);
  }
  const open = hash => { const k = ids.indexOf(hash.slice(1)); if (k < 0) return; if (items.length) show(k); else if (rows[k] && !rows[k].open) rows[k].querySelector('summary').click(); };
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) open(a.getAttribute('href')); }, true);
  open(location.hash);
})();
