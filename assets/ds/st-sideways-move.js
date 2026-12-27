/* The MOVE pages on a phone held sideways: what CSS alone cannot do. Sideways.tsx fetches this file the first time the phone is held that way, never on another screen.
   Styles: st-sideways-move.css. The choices themselves belong to st-phone.js. What is added here (.pick, the buttons) goes again when the phone is turned upright. */
(() => {
  const low = matchMedia('(min-width:641px) and (max-width:980px) and (max-height:500px) and (hover:none)');

  /* Why Rokkun: a tap on a point, or a swipe, slides the blue shape to it and brings its sentence */
  const why = document.querySelector('.pk-m .pk-cs>ul'), points = [...why.children], heads = points.map(p => p.querySelector('h3'));
  const now = () => points.findIndex(p => p.matches('.pick'));
  const pick = k => { why.style.setProperty('--k', k); points.forEach((p, i) => { p.classList.toggle('pick', i === k); heads[i].setAttribute('aria-pressed', i === k); }); };
  heads.forEach((h, k) => {
    h.addEventListener('click', () => { if (low.matches) pick(k); });
    h.addEventListener('keydown', e => { if (low.matches && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(k); } });
  });
  RK.swipe(why, { move() {}, end: step => { const to = now() + step; if (low.matches && step && points[to]) pick(to); } });

  /* What we do: a swipe opens the next sheet */
  const box = document.querySelector('.pk-m [data-sheets]');
  if (box) RK.swipe(box, { move() {}, end: step => { const s = [...box.children], to = s[s.findIndex(x => x.matches('.on')) + step]; if (low.matches && step && to) to.click(); } });

  const turn = () => {
    why.scrollLeft = 0;
    if (low.matches) { heads.forEach(h => { h.setAttribute('role', 'button'); h.tabIndex = 0; }); pick(Math.max(0, now())); return; }
    why.style.removeProperty('--k'); points.forEach(p => p.classList.remove('pick')); heads.forEach(h => ['role', 'tabindex', 'aria-pressed'].forEach(a => h.removeAttribute(a)));
  };
  low.addEventListener('change', turn); turn();
})();
