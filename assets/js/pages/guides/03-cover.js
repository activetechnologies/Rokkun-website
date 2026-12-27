/* The Guides page: the filters (topic, question, industry, country of the prices) and the pages (ds/st-pages.js). An option shows how many guides it would leave; without any it is left out.
   The address keeps the choice (?topic=twins&page=2), so a view can be shared. */
(() => {
  'use strict';
  const list = document.querySelector('.gl-list');
  if (!list) return;
  const q = (s, r = document) => r.querySelector(s), all = (s, r = document) => [...r.querySelectorAll(s)];
  const items = all('.gl-i', list), picks = all('.gl-pick'), now = q('.gl-now'), count = q('p', now), clear = q('button', now), pages = RK.pages(q('.st-pages'), to => { page = to; apply(true); pages.top(now, q('.gl-i.first h3 a', list)); });
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, none = () => Object.fromEntries(picks.map(p => [p.dataset.pick, '']));
  let on = none(), page = 1;
  const fits = (x, w) => Object.keys(w).every(k => !w[k] || x.dataset[k].split(' ').includes(w[k]));

  function apply(moved) {
    const hits = items.filter(x => fits(x, on)), at = pages.draw(hits.length, page), show = hits.slice(at.from, at.to);
    page = at.page;
    items.forEach(x => { x.hidden = !show.includes(x); x.classList.toggle('first', x === show[0]); });
    picks.forEach(p => {
      const k = p.dataset.pick, name = q('.gl-pick-b b', p);
      all('[data-v]', p).forEach(b => {
        const v = b.dataset.v, n = items.filter(x => fits(x, { ...on, [k]: v })).length;
        q('small', b).textContent = n; b.parentNode.hidden = !n; b.setAttribute('aria-pressed', String(v === on[k]));
        if (v === on[k]) name.textContent = v ? q('b', b).textContent : name.dataset.all;
      });
      p.classList.toggle('on', !!on[k]);
    });
    count.textContent = hits.length === 1 ? count.dataset.one : count.dataset.many.replace('{n}', hits.length);
    clear.hidden = !Object.values(on).some(Boolean);
    if (!moved) return;
    const s = new URLSearchParams(Object.entries(on).filter(([, v]) => v)); if (page > 1) s.set('page', page);
    try { history.replaceState(null, '', location.pathname + (String(s) ? `?${s}` : '') + location.hash); } catch { /* a preview without an address */ }
    if (!calm) show.slice(0, 2).forEach((x, i) => x.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: i * 60, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
  }

  const toggle = (p, open) => { q('ul', p).hidden = !open; q('.gl-pick-b', p).setAttribute('aria-expanded', String(open)); };
  const shut = but => picks.forEach(p => { if (p !== but) toggle(p, false); });
  picks.forEach(p => {
    const b = q('.gl-pick-b', p), panel = q('ul', p);
    b.addEventListener('click', () => { shut(p); toggle(p, panel.hidden); });
    all('[data-v]', p).forEach(o => o.addEventListener('click', () => { on[p.dataset.pick] = o.dataset.v; page = 1; toggle(p, false); b.focus({ preventScroll: true }); apply(true); }));
    p.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !panel.hidden) { toggle(p, false); b.focus(); return; }
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return;
      e.preventDefault(); if (panel.hidden) { shut(p); toggle(p, true); }
      const l = all('li:not([hidden]) [data-v]', p), i = l.indexOf(document.activeElement); l[i < 0 ? 0 : (i + d + l.length) % l.length].focus();
    });
    p.addEventListener('focusout', e => { if (e.relatedTarget && !p.contains(e.relatedTarget)) toggle(p, false); });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.gl-pick')) shut(); });
  clear.addEventListener('click', () => { on = none(); page = 1; apply(true); q('.gl-pick-b', picks[0]).focus({ preventScroll: true }); });

  const from = new URLSearchParams(location.search);
  picks.forEach(p => { const v = from.get(p.dataset.pick); if (v && all('[data-v]', p).some(b => b.dataset.v === v)) on[p.dataset.pick] = v; });
  if (!items.some(x => fits(x, on))) on = none();
  page = parseInt(from.get('page'), 10) || 1;
  apply(false);
})();
