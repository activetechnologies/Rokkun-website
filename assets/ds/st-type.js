/* Typing on a phone or tablet, in every field of the site: the field and its button stand above the keyboard. One script for the drawers
   (ds/rk-pop.css), the list of countries on Contact and the fields in a page. Where to next? always fills the screen and looks after itself (st-next.js).
   An iPhone moves the whole page up to show a field that the keyboard would cover, a fixed drawer goes along, and what its browsers then report
   about the move is wrong (WebKit bug 311821). So nothing here follows the page. Before a field gets the focus it already stands in the upper part of
   the screen: a drawer fills the screen from the top (.keys), a page scrolls the field's label to just under the header (html.typing). Then there is
   nothing to move. The one thing measured is how much the keyboard covers (--rk-kb). Until a keyboard has been seen, the styles take 45% of the screen.
   Markup: data-go = the row with a form's button, it stays in view in a drawer; data-glide = what moves in a drawer (without it: all that scrolls);
   data-nokeys = steps aside while someone types. */
(() => {
  'use strict';
  if (!matchMedia('(pointer:coarse)').matches) return;
  const html = document.documentElement, view = window.visualViewport, small = matchMedia('(max-width:980px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const HEAD = 76; /* the header and 12px */
  const text = n => n instanceof Element && n.matches('textarea,input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=button],[type=submit],[type=hidden])') && !n.readOnly && !n.disabled;
  const frames = new Map(), top = n => n.getBoundingClientRect().top, seen = n => n.getClientRects().length > 0;

  function frameOf(f) {
    if (!text(f) || !small.matches || f.closest('.nxp-pop')) return null;
    const pop = f.closest('.rk-pop'), pick = f.closest('dialog');
    if (!pop && !pick && !f.closest('main')) return null;
    const root = pop || pick || html;
    if (!frames.has(root)) frames.set(root, frame(root, pop && root.querySelector('.rk-pop-p'), pop ? root.querySelector('.rk-pop-b') : null));
    return frames.get(root);
  }

  function frame(root, panel, roll) {
    const page = root === html, name = page ? 'typing' : 'keys', on = () => root.classList.contains(name);
    const open = () => page || (root.matches('dialog') ? root.open : root.classList.contains('on'));
    let leave = 0, was = null, runs = [], tall = 0;
    /* What moves, from the outside in: [element, the element it moves with, its place]. The change itself is made at once, because the iPhone looks at
       the moment of the focus where the field stands. Only then, before the next picture is drawn, everything is put back to where it was seen and
       glides to its new place */
    const spots = () => {
      if (page) return [...document.querySelectorAll('main>*,main~footer')].filter(n => seen(n) && getComputedStyle(n).position !== 'fixed').map(n => [n, null, top(n)]);
      if (!panel) return [[root, null, top(root)]];
      const own = roll.querySelector('[data-glide]'), inner = (own ? [own] : [...roll.children]).filter(seen);
      return [[panel, null, top(panel)], ...inner.map(n => [n, panel, top(n)]),
        ...[...roll.querySelectorAll('[data-go]')].filter(seen).map(n => [n, inner.find(i => i.contains(n)), top(n.querySelector('.btn') || n)])];
    };
    /* Only positions are animated: a phone moves those smoothly while it is busy opening the keyboard. A height or a margin would stutter there.
       It starts softly and a moment late (delay), so that the work of the keyboard does not swallow the first part. The curve is that of the accordions */
    const still = () => { for (const a of runs) a.cancel(); runs = []; if (panel) panel.style.boxShadow = roll.style.marginBottom = ''; };
    const glide = change => {
      if (calm) { change(); return; }
      const first = !was;
      if (first) { was = new Map(spots().map(s => [s[0], s[2]])); still(); }
      change();
      if (!first) return;
      requestAnimationFrame(() => {
        const a = was, now = spots(), by = new Map(), high = innerHeight; was = null;
        for (const [n, , y] of now) by.set(n, a.has(n) ? a.get(n) - y : 0);
        const far = panel ? by.get(panel) : Math.max(0, ...[...by.values()].map(Math.abs)), duration = Math.abs(far) > 1 ? 680 : 480;
        for (const [n, up, y] of now) {
          const d = by.get(n) - (up ? by.get(up) : 0);
          if (!a.has(n) || Math.abs(d) <= 1) continue;
          if (page && (Math.min(y, y + d) > high || Math.max(y, y + d) + n.offsetHeight < 0)) continue; /* a section that is not on the screen at any time */
          runs.push(n.animate([{ transform: `translateY(${d}px)` }, { transform: 'translateY(0)' }], { duration, delay: 60, fill: 'backwards', easing: 'cubic-bezier(.36,0,.12,1)' }));
        }
        if (!runs.length) return;
        if (panel && far < -1) panel.style.boxShadow = `0 ${-far}px 0 ${getComputedStyle(panel).backgroundColor}`; /* on the way down the drawer is shorter already: its colour goes on below it */
        if (panel && far > 1 && !roll.scrollTop && roll.scrollHeight <= roll.clientHeight + 1) roll.style.marginBottom = '0'; /* on the way up the button is still where the keyboard is about to be: do not cut it off */
        const mine = runs; Promise.all(mine.map(x => x.finished)).then(() => { if (mine === runs) { still(); covered(); } }, () => {});
      });
    };
    const covered = () => {
      if (!view || view.scale > 1.01) return;
      const high = html.clientHeight, k = Math.round(high - view.height);
      const v = k > 120 ? k + 'px' : on() && high < tall - 120 ? '0px' : ''; /* 0: a browser that makes the page smaller instead */
      if (!v || v === html.style.getPropertyValue('--rk-kb') || was || runs.length) return; /* not in the middle of a movement: it is asked again at the end */
      html.style.setProperty('--rk-kb', v);
    };
    return {
      root, page, roll, on, covered,
      type(f) {
        clearTimeout(leave); if (!on()) tall = html.clientHeight;
        const label = f.labels && f.labels[0] && seen(f.labels[0]) ? f.labels[0] : f;
        glide(() => {
          root.classList.add(name);
          const y = Math.min(top(label), top(f));
          if (roll) roll.scrollTop += y - top(roll) - 12;
          else if (page) {
            const go = f.form && [...f.form.querySelectorAll('[data-go],[type=submit]')].find(seen), end = Math.max(f.getBoundingClientRect().bottom, f.matches('textarea') && go ? go.getBoundingClientRect().bottom : 0);
            if (y < HEAD - 8 || end > innerHeight * .5) scrollTo({ top: scrollY + y - HEAD, behavior: 'instant' });
          }
        });
      },
      rest() {
        clearTimeout(leave);
        leave = setTimeout(() => {
          const f = frameOf(document.activeElement);
          if (!on() || open() && f && f.root === root) return;
          const off = () => root.classList.remove(name);
          if (open()) glide(off); else off();
        }, open() ? 200 : 320); /* 320: a drawer that closes slides away first */
      },
    };
  }

  let touch = null;
  document.addEventListener('touchstart', e => { const t = e.touches[0]; touch = { x: t.clientX, y: t.clientY }; }, { passive: true });
  document.addEventListener('touchend', e => {
    const f = e.target, t = e.changedTouches[0];
    if (!touch || f === document.activeElement || e.defaultPrevented || !e.cancelable || Math.hypot(t.clientX - touch.x, t.clientY - touch.y) > 10) return;
    const frame = frameOf(f);
    if (!frame) return;
    e.preventDefault(); frame.type(f); f.focus({ preventScroll: true });
  }, { passive: false });
  document.addEventListener('focusin', e => { const frame = frameOf(e.target); if (frame) frame.type(e.target); });
  document.addEventListener('focusout', e => { const frame = frameOf(e.target); if (frame) frame.rest(); });
  /* with the keyboard open a finger could pull the page, and the drawer with it */
  document.addEventListener('touchmove', e => {
    if (!e.cancelable || !(e.target instanceof Element)) return;
    const frame = [...frames.values()].find(x => !x.page && x.roll && x.on());
    if (!frame) return;
    const own = e.target.closest('textarea'), roll = frame.roll;
    if (!(own && own.scrollHeight > own.clientHeight) && !(roll.contains(e.target) && roll.scrollHeight > roll.clientHeight)) e.preventDefault();
  }, { passive: false });
  if (view) view.addEventListener('resize', () => { for (const x of frames.values()) if (x.on()) { x.covered(); return; } });
})();
