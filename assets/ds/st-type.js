/* Typing on a phone or tablet, in every field of the site: the field and its button stand above the keyboard. One script for the drawers
   (ds/rk-pop.css), the list of countries on Contact and the fields in a page. Where to next? always fills the screen and looks after itself (st-next.js).
   An iPhone moves the whole page up to show a field that the keyboard would cover, a fixed drawer goes along, and what its browsers then report
   about the move is wrong (WebKit bug 311821). So nothing here follows the page. Before a field gets the focus it already stands in the upper part of
   the screen: a drawer fills the screen from the top (.full) and scrolls (.keys: with room below), a page scrolls the field's label to just under the header (html.typing). Then there is
   nothing to move. The one thing measured is how much of the screen can be seen above the keyboard (--rk-see; --rk-kb: what it covers of the list
   of countries). Until a keyboard has been seen, 56% of the screen is taken for it.
   The drawer grows once, at the first field, and keeps that size until it is closed. The button is never pinned over a field: it scrolls with the form.
   When the keyboard closes, everything goes back to its place, whatever closed it. The field alone cannot tell: the key that hides the keyboard, or
   another app, takes the focus from the page, and the iPhone's Chrome still names the field as the active one. So the size of the screen decides.
   Markup: data-go = the row with a form's button, it comes into view with the last field; data-glide = what moves in a drawer (without it: all that scrolls);
   data-nokeys = steps aside while someone types. */
(() => {
  'use strict';
  if (!matchMedia('(pointer:coarse)').matches) return;
  const html = document.documentElement, view = window.visualViewport, small = matchMedia('(max-width:980px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const HEAD = 76; /* the header and 12px */
  const text = n => n instanceof Element && n.matches('textarea,input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=button],[type=submit],[type=hidden])') && !n.readOnly && !n.disabled;
  /* How much of the screen the keyboard covers. The bars of the browser come and go too: they take less than a fifth */
  const cover = () => view && view.scale < 1.01 ? Math.round(html.clientHeight - view.height) : 0, much = () => Math.max(120, html.clientHeight * .2);
  let bare = false; /* a field had the focus and no keyboard came: there is a real one */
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
    let leave = 0, was = null, runs = [], tall = 0, wide = 0, up = false, check = 0, none = 0;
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
    const still = () => { for (const a of runs) a.cancel(); runs = []; if (panel) panel.style.boxShadow = ''; };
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
        const mine = runs; Promise.all(mine.map(x => x.finished)).then(() => { if (mine === runs) { still(); covered(); } }, () => {});
      });
    };
    const shrunk = () => html.clientHeight < tall * .75, typed = () => cover() > much() || shrunk(); /* shrunk: a browser that makes the page smaller instead */
    const mine = () => { const f = document.activeElement, x = open() && frameOf(f); return x && x.root === root ? f : null; };
    const covered = () => {
      if (!view || view.scale > 1.01) return;
      /* the list of countries is measured itself: in the iPhone's Chrome it is higher than the page says it is */
      const v = typed() ? Math.round(view.height) + 'px' : '', k = panel || page ? '' : Math.max(0, Math.round(root.offsetHeight - view.height)) + 'px';
      const now = html.style, set = () => { now.setProperty('--rk-see', v); if (k) now.setProperty('--rk-kb', k); };
      if (!v || was || runs.length) return; /* not in the middle of a movement: it is asked again at the end */
      const same = v === now.getPropertyValue('--rk-see') && (!k || k === now.getPropertyValue('--rk-kb'));
      if (same && (!panel || !on() || fits(mine()))) return;
      if (panel && on()) glide(() => { set(); place(mine(), true); }); else set();
    };
    /* Scrolls a drawer so that the field can be seen with its label, and the last field of a form with its button. `stay`: no further than it takes */
    const spot = f => {
      const box = f.closest('form') || roll, go = [...box.querySelectorAll('[data-go],[type=submit]')].find(seen), btn = go && (go.querySelector('.btn') || go).getBoundingClientRect();
      const last = [...box.querySelectorAll('input,textarea')].filter(n => text(n) && n.tabIndex >= 0 && seen(n)).pop() === f, bar = top(roll), end = (parseInt(html.style.getPropertyValue('--rk-see')) || innerHeight) - 12;
      /* a large field leaves room for its label above and its button below */
      if (btn && f.matches('textarea')) root.style.setProperty('--rk-area', Math.round(end - bar - 12 - (f.labels[0] ? top(f) - top(f.labels[0]) : 0) - (go.getBoundingClientRect().bottom - f.getBoundingClientRect().bottom)) + 'px');
      const label = f.labels && f.labels[0] && seen(f.labels[0]) ? f.labels[0] : f, high = Math.min(top(label), top(f)), low = last && btn ? go.getBoundingClientRect().bottom : f.getBoundingClientRect().bottom;
      return { btn, last, bar, end, high, low };
    };
    const fits = f => { if (!f) return true; const { bar, end, high, low } = spot(f); return high >= bar && low <= end; };
    const place = (f, stay) => {
      if (!f || stay && fits(f)) return;
      const { btn, last, bar, end, high, low } = spot(f);
      const up = high - bar - 12; let by = up;
      if (last && !f.matches('textarea') || stay && high >= bar) by = Math.min(up, low - end);
      /* never a button cut in half at the edge of the keyboard: then rather none yet */
      else if (btn && btn.top - by < end + 12 && btn.bottom - by > end && low - (by - (end + 12 - btn.top + by)) <= end) by -= end + 12 - btn.top + by;
      roll.scrollTop += by;
    };
    const back = () => {
      clearTimeout(leave); clearTimeout(check); clearTimeout(none); up = false;
      const off = () => root.classList.remove(name);
      if (open()) glide(off); else off();
    };
    /* The keyboard is gone although a field is still the active one */
    const gone = () => { if (!on() || typed()) return; if (mine()) lost = true; back(); };
    return {
      root, page, roll, on,
      /* the screen has changed its size: the keyboard opens, closes or gets another height, or the phone is turned */
      sized() {
        if (wide !== html.clientWidth) { wide = html.clientWidth; tall = html.clientHeight; html.style.removeProperty('--rk-kb'); html.style.removeProperty('--rk-see'); }
        clearTimeout(check);
        if (typed()) { up = true; bare = false; clearTimeout(none); covered(); } else if (up) check = setTimeout(gone, 80); /* from field to field it can be away for a moment */
      },
      /* back from another app or page */
      seen() { if (!typed()) gone(); },
      type(f) {
        clearTimeout(leave);
        if (bare) return;
        if (!on()) { tall = html.clientHeight; wide = html.clientWidth; up = false; }
        clearTimeout(none);
        if (view) none = setTimeout(() => { if (!on() || up || typed()) return; bare = by === f; back(); }, 1000);
        const label = f.labels && f.labels[0] && seen(f.labels[0]) ? f.labels[0] : f, stay = on() && up;
        if (!html.style.getPropertyValue('--rk-see')) html.style.setProperty('--rk-see', Math.round(tall * .56) + 'px');
        glide(() => {
          root.classList.add(name);
          if (panel) root.classList.add('full');
          const y = Math.min(top(label), top(f));
          if (roll) place(f, stay);
          else if (page) {
            const go = f.form && [...f.form.querySelectorAll('[data-go],[type=submit]')].find(seen), end = Math.max(f.getBoundingClientRect().bottom, f.matches('textarea') && go ? go.getBoundingClientRect().bottom : 0);
            if (y < HEAD - 8 || end > innerHeight * .5) scrollTo({ top: scrollY + y - HEAD, behavior: 'instant' });
          }
        });
      },
      rest() {
        clearTimeout(leave);
        leave = setTimeout(() => {
          if (!on()) return;
          if (!mine()) back(); else if (!document.hasFocus()) gone();
        }, open() ? 200 : 320); /* 320: a drawer that closes slides away first */
      },
    };
  }

  let touch = null, by = null, at = 0; /* by: what was tapped last, and when */
  let lost = false; /* the keyboard was put away by its own key, and the page is without the focus */
  document.addEventListener('touchstart', e => { const t = e.touches[0]; touch = { x: t.clientX, y: t.clientY }; }, { passive: true });
  document.addEventListener('touchend', e => {
    by = e.target; at = performance.now();
    const f = e.target, t = e.changedTouches[0];
    if (!touch || e.defaultPrevented || !e.cancelable || Math.hypot(t.clientX - touch.x, t.clientY - touch.y) > 10) return;
    const frame = frameOf(f);
    const has = f === document.activeElement;
    if (!frame || has && (frame.on() || bare)) return;
    if (lost || !document.hasFocus()) return; /* mousedown, below */
    if (has) f.blur(); /* it has the focus but no keyboard: from the start, or the phone would open one before the field is in its place */
    e.preventDefault(); frame.type(f); f.focus({ preventScroll: true });
  }, { passive: false });
  /* Once its keyboard has been put away, the iPhone's Chrome opens it again only for a tap that it handles itself. The field takes its place in the last
     moment before that tap gives it the focus */
  document.addEventListener('mousedown', e => {
    const f = e.target, frame = (lost || !document.hasFocus()) && performance.now() - at < 1000 && frameOf(f);
    if (!frame) return;
    lost = false; if (!frame.on()) frame.type(f);
  });
  /* A form that moves on to its next field by itself, with no tap just before, gets no keyboard on a phone: the drawer stays as it is.
     If one does open, measure() below sees it */
  document.addEventListener('focusin', e => { const frame = frameOf(e.target); if (frame && (frame.on() || performance.now() - at < 400)) frame.type(e.target); });
  document.addEventListener('focusout', e => { const frame = frameOf(e.target); if (frame) frame.rest(); });
  /* with the keyboard open a finger could pull the page, and the drawer with it */
  document.addEventListener('touchmove', e => {
    if (!e.cancelable || !(e.target instanceof Element)) return;
    const frame = [...frames.values()].find(x => !x.page && x.roll && x.on());
    if (!frame) return;
    if (e.touches.length > 1 || !touch) return;
    /* also at the end of what scrolls: there the iPhone would go on with the page */
    const down = e.touches[0].clientY < touch.y, own = e.target.closest('textarea'), roll = frame.roll;
    const more = n => n && (down ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0);
    if (!more(own) && !(roll.contains(e.target) && more(roll))) e.preventDefault();
  }, { passive: false });
  /* The iPhone's Chrome puts its bars away with the keyboard, and the page gets its new height only after that: measure once more a little later */
  const measure = () => {
    const x = [...frames.values()].find(x => x.on());
    if (x) { x.sized(); return; }
    /* the keyboard opens for a field that already had the focus */
    if (cover() > much()) { bare = false; const f = document.activeElement, own = document.hasFocus() && frameOf(f); if (own) { own.type(f); own.sized(); } }
  };
  let later = 0;
  const sized = () => { measure(); clearTimeout(later); later = setTimeout(measure, 400); };
  if (view) view.addEventListener('resize', sized);
  addEventListener('resize', sized);
  const again = () => { if (!document.hidden) setTimeout(() => { for (const x of frames.values()) if (x.on()) x.seen(); }, 700); };
  document.addEventListener('visibilitychange', again); addEventListener('pageshow', again);
})();
