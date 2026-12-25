/* The Guides page: the filters (topic, tool inside, country of the prices) and six guides at a time. An option shows how many guides it would leave; without any it is left out.
   The address keeps the choice (?topic=twins&page=2), so a view can be shared. */
(() => {
  'use strict';
  const list = document.querySelector('.gl-list');
  if (!list) return;
  const SIZE = 6, q = (s, r = document) => r.querySelector(s), all = (s, r = document) => [...r.querySelectorAll(s)];
  const items = all('.gl-i', list), picks = all('.gl-pick'), now = q('.gl-now'), count = q('p', now), clear = q('button', now), nav = q('.gl-pages'), W = nav.dataset;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, none = () => Object.fromEntries(picks.map(p => [p.dataset.pick, '']));
  let on = none(), page = 1;
  const fits = (x, w) => Object.keys(w).every(k => !w[k] || x.dataset[k].split(' ').includes(w[k]));

  /* first, last, the page itself and its neighbours; a gap of one page is written out */
  function numbers(last) {
    const keep = [...Array(last)].map((_, i) => i + 1).filter(n => n === 1 || n === last || Math.abs(n - page) < 2 || (page < 4 && n < 5) || (page > last - 3 && n > last - 4)), out = [];
    keep.forEach((n, i) => { const gap = i ? n - keep[i - 1] : 1; if (gap === 2) out.push(n - 1); if (gap > 2) out.push(0); out.push(n); });
    return out;
  }
  /* left, which guides these are; right, one joined bar: Previous, the numbers, Next. Phones show "Page 2 of 7" in place of the numbers (the css picks). */
  function pages(last, total) {
    nav.hidden = last < 2;
    const make = (tag, cls, text = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
    const button = (to, cls, text) => { const b = make('button', cls, text); b.type = 'button'; b.dataset.turn = to; return b; };
    const step = (to, word, side) => {
      const b = button(to, `gl-step ${side}`), off = to < 1 || to > last;
      b.setAttribute('aria-label', word); b.disabled = off;
      b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>'; b[side === 'on' ? 'prepend' : 'append'](make('span', '', word));
      return b;
    };
    const ol = document.createElement('ol'), bar = make('div', 'gl-bar'), a = (page - 1) * SIZE + 1, b = Math.min(page * SIZE, total);
    numbers(last).forEach(n => {
      const li = make('li', '', n ? '' : '…');
      if (n) { const x = button(n, '', n); x.setAttribute('aria-label', W.page.replace('{n}', n)); if (n === page) x.setAttribute('aria-current', 'page'); li.append(x); }
      ol.append(li);
    });
    bar.append(step(page - 1, W.previous, 'back'), ol, make('p', 'gl-at', W.pageOf.replace('{n}', page).replace('{m}', last)), step(page + 1, W.next, 'on'));
    nav.replaceChildren(make('p', 'gl-range', (a === b ? W.rangeOne : W.range).replace('{a}', a).replace('{b}', b).replace('{n}', total)), bar);
  }
  function apply(moved) {
    const hits = items.filter(x => fits(x, on)), last = Math.max(1, Math.ceil(hits.length / SIZE));
    page = Math.min(Math.max(1, page), last);
    const show = hits.slice((page - 1) * SIZE, page * SIZE);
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
    pages(last, hits.length);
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
  /* a new page starts at the number of guides, with the first guide in reach of the keyboard */
  nav.addEventListener('click', e => {
    const b = e.target.closest('[data-turn]'); if (!b || b.disabled || b.hasAttribute('aria-current')) return;
    page = +b.dataset.turn; apply(true);
    scrollTo({ top: now.getBoundingClientRect().top + scrollY - 104, behavior: 'instant' });
    q('.gl-i.first h3 a', list).focus({ preventScroll: true });
  });

  const from = new URLSearchParams(location.search);
  picks.forEach(p => { const v = from.get(p.dataset.pick); if (v && all('[data-v]', p).some(b => b.dataset.v === v)) on[p.dataset.pick] = v; });
  if (!items.some(x => fits(x, on))) on = none();
  page = parseInt(from.get('page'), 10) || 1;
  apply(false);
})();
