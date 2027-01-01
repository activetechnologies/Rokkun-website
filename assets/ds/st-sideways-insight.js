/* The case studies on a phone held sideways: what CSS alone cannot do. Sideways.tsx fetches this file the first time the phone is held that way, never on another screen.
   Styles: st-sideways-insight.css. A row opened here closes again when the phone is turned upright. */
(() => {
  const low = matchMedia('(min-width:641px) and (max-width:980px) and (max-height:500px) and (hover:none)');
  const main = document.getElementById('main'), $$ = q => [...main.querySelectorAll(q)];
  const swipe = (box, heads, state) => { if (box) RK.swipe(box, { move() {}, end: step => { const to = heads.findIndex(h => h.getAttribute(state) === 'true') + step; if (low.matches && step && heads[to]) heads[to].click(); } }); };

  /* the project in short: three names, one always open. A tap on the open one is taken before the page closes it */
  const rows = $$('.ks-rows button'), open = () => rows.find(b => b.getAttribute('aria-expanded') === 'true');
  let mine = false;
  addEventListener('click', e => { const b = low.matches && e.target.closest && e.target.closest('.ks-rows button'); if (!b) return; mine = false; if (b === open()) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  swipe(main.querySelector('.ks-rows'), rows, 'aria-expanded');

  /* steps with a picture: a swipe goes to the next step */
  $$('[data-play]').forEach(p => swipe(p, [...p.querySelectorAll('[role=tab]')], 'aria-selected'));

  /* the list: another choice or another page starts at its first project */
  const list = main.querySelector('.ks-g');
  if (list) new MutationObserver(() => { if (low.matches) list.scrollLeft = 0; }).observe(list, { subtree: true, attributeFilter: ['hidden'] });

  const turn = () => {
    if (list) list.scrollLeft = 0;
    if (!rows.length) return;
    const y = scrollY; /* a tap on a row brings it into view: turning the phone must leave the page where it is */
    if (low.matches && !open()) { rows[0].click(); mine = true; } else if (!low.matches && mine) { mine = false; if (open()) open().click(); }
    if (scrollY !== y) scrollTo({ top: y, behavior: 'instant' });
  };
  low.addEventListener('change', turn); turn();
})();
