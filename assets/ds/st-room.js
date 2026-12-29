/* Phones and upright tablets (980px and below), every page: a choice takes the room it needs, and what follows glides to its new place.
   docs/STYLE.md, "Every other page on phones". A click is seen by itself; a script that changes a panel after a swipe calls RK.room(by) first. */
(() => {
  'use strict';
  if (!matchMedia('(max-width:980px)').matches) return;
  const $$ = (q, c = document) => [...c.querySelectorAll(q)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const el = tag => document.createElement(tag);

  /* ---- a choice takes the room it needs: no empty space under a short one, and no jump ----
     What was tapped stays under the finger, what stands above the panel stays where it is, and what follows glides to its new place (Akshay, 26 Dec 2026).
     The page's own script only changes the panel, at once or a moment later. Rows that open have their own file, st-rows.js. */
  const GLIDE = 'cubic-bezier(.25,.2,.15,1)';
  let tap = null, moving = [];
  const rest = () => { moving.forEach(f => f()); moving = []; };
  const spot = x => { const r = x.getBoundingClientRect(); return { y: r.top + scrollY, h: r.height }; };
  const look = sec => {
    const after = []; for (let e = sec; e && e !== document.body; e = e.parentElement) for (let n = e.nextElementSibling; n; n = n.nextElementSibling) if (n.getClientRects().length && !/fixed|sticky/.test(getComputedStyle(n).position)) after.push(n);
    return new Map([sec, ...$$('*', sec).filter(x => !x.closest('svg *,.rk-pop,.sf-sw *')), ...after].map(x => [x, spot(x)]));
  };
  function glide(was, d, gone) {
    const time = { duration: Math.round(Math.min(640, 480 + Math.abs(gone) * .3)), easing: GLIDE, fill: 'backwards' }, now = new Map(), runs = [], undo = [];
    was.forEach((z, x) => { if (x.isConnected) now.set(x, spot(x)); });
    /* how far a part has moved on the screen: what was tapped has not */
    const far = x => { const z = was.get(x), n = now.get(x); return z && n && z.h && n.h ? z.y - n.y + d : null; };
    const base = x => { for (let p = x.parentElement; p; p = p.parentElement) if (now.has(p)) { const f = far(p); if (f !== null) return f; } return 0; };
    const plan = []; /* everything is read first, then moved */
    now.forEach((n, x) => {
      const f = far(x); if (f === null || n.y - scrollY > innerHeight * 2) return;
      const step = f - base(x), grown = n.h - was.get(x).h; if (Math.abs(step) <= .5 && Math.abs(grown) <= 1) return;
      const s = getComputedStyle(x); if (s.display === 'inline') return;
      const sheet = grown < -1 && x.children.length && s.overflow === 'visible' && (s.boxShadow !== 'none' || s.backgroundImage !== 'none' || !/, 0\)$/.test(s.backgroundColor));
      plan.push({ x, step, grown, add: s.translate !== 'none', fixed: s.position === 'static', ratio: was.get(x).h / n.h,
        paint: sheet && ['background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'box-shadow'].map(k => `${k}:${s.getPropertyValue(k)}`).join(';') });
    });
    plan.forEach(({ x, step, grown, add, fixed, ratio, paint }) => {
      const from = {}, to = {};
      if (Math.abs(step) > .5) { from.translate = `0 ${step}px`; to.translate = '0 0'; }
      if (grown > 1) { from.clipPath = `inset(-40px -40px ${grown}px)`; to.clipPath = 'inset(-40px -40px -40px)'; }
      if (to.translate || to.clipPath) runs.push(x.animate([from, to], { ...time, composite: add ? 'add' : 'replace' }));
      if (!paint) return;
      /* a card or a coloured section that gets shorter: its colour stands on a sheet that shrinks with it */
      const sheet = el('row-sheet'), had = x.getAttribute('style'); sheet.setAttribute('aria-hidden', 'true');
      sheet.style.cssText = 'position:absolute!important;display:block;inset:0;z-index:-1;width:auto;height:auto;margin:0;pointer-events:none;transform-origin:50% 0;' + paint;
      if (fixed) x.style.position = 'relative';
      x.style.isolation = 'isolate'; ['background', 'box-shadow'].forEach(k => x.style.setProperty(k, 'none', 'important')); x.append(sheet);
      undo.push(() => { sheet.remove(); if (had === null) x.removeAttribute('style'); else x.setAttribute('style', had); });
      runs.push(sheet.animate([{ transform: `scaleY(${ratio})` }, { transform: 'none' }], time));
    });
    const mine = moving = [() => { runs.forEach(a => a.cancel()); undo.forEach(f => f()); }];
    setTimeout(() => { if (moving === mine) rest(); }, time.duration + 20);
  }
  const watch = new ResizeObserver(() => {
    if (!tap || performance.now() > tap.until) return;
    const { sec, by, was } = tap, gone = was.get(sec).h - sec.offsetHeight; if (Math.abs(gone) < 1) return;
    rest();
    const d = by.getClientRects().length ? spot(by).y - was.get(by).y : 0;
    if (Math.abs(d) > .5) scrollBy({ top: d, behavior: 'instant' });
    tap.was = look(sec); if (!calm) glide(was, d, gone);
  });
  $$('main section').filter(s => !s.parentElement.closest('section')).forEach(s => watch.observe(s));
  const hold = by => {
    let sec = by.closest('section'); while (sec && sec.parentElement.closest('section')) sec = sec.parentElement.closest('section');
    if (sec) { rest(); tap = { sec, by, was: look(sec), until: performance.now() + 700 }; }
  };
  document.addEventListener('click', e => {
    const by = e.target.closest && e.target.closest('main button'); tap = null;
    if (!by || by.closest('.rk-pop') || by.matches('[aria-expanded],[aria-haspopup]')) return;
    hold(by);
  }, true);
  if (window.RK) RK.room = hold;
})();
