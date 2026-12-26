/* Every accordion of the site, on computers, tablets and phones: this one file moves them all, whoever draws the rows.
   docs/STYLE.md, "Accordions". A row is a button with aria-expanded or a <summary>; the page's own script only says open or closed.
     - One row is open at a time in a list.
     - The new places are set at once, in the same frame. Then everything glides there from where it stood, with transform and
       clip-path only, so the page is never laid out again on the way.
     - It starts softly, is half open after about a fifth of a second and lands softly; a longer text takes a little longer (`pace`).
     - The page itself does not scroll, unless the tapped row would end up under the header.
   On a computer some rows with aria-expanded are tabs or steps beside a picture; the real accordions there are named in WIDE. */
(() => {
  'use strict';
  const ROW = 'button[aria-expanded]:not([aria-haspopup]),[role=button][aria-expanded]:not([aria-haspopup]),summary', EASE = 'cubic-bezier(.36,0,.12,1)', AIR = 40;
  const WIDE = '.st-b,.fq-b,.ks-rows button,.bd-i>button,.tq li>button,.sx-b,.uhd-h,.lk[aria-controls=cmp]';
  /* how long it takes to open or close by so many pixels */
  const pace = way => Math.round(Math.min(760, 520 + way * .4));
  const phone = matchMedia('(max-width:980px)'), calm = matchMedia('(prefers-reduced-motion:reduce)'), root = document.documentElement;
  const moves = r => phone.matches || r.matches(WIDE);
  const rowOf = e => { const b = e.target.closest && e.target.closest(ROW); return b && moves(b) && b.closest('main,footer,.rk-pop') ? b : null; };
  const isOpen = r => (r.matches('summary') ? r.parentElement.open : r.getAttribute('aria-expanded') === 'true');
  const flip = r => { if (r.matches('summary')) r.parentElement.open = !r.parentElement.open; else r.click(); };
  const own = r => document.getElementById(r.getAttribute('aria-controls') || '');
  /* the other rows of the same list, not those inside the row's own text */
  const others = b => {
    const mine = own(b);
    for (let p = b.parentElement; p && !p.matches('section:not(.rf-g),main,footer,.rk-pop-b'); p = p.parentElement) {
      const list = [...(p.matches('.rf-g') ? p.parentElement : p).querySelectorAll(ROW)].filter(x => x !== b && moves(x) && x.offsetWidth && !(mine && mine.contains(x)));
      if (list.length) return list;
    }
    return [];
  };
  /* the row with its text: the largest part of the page that holds this row and none of the others */
  const itemOf = (r, rest) => {
    if (!rest.length) { const text = own(r); let e = r.parentElement; while (text && !e.contains(text)) e = e.parentElement; return e; }
    let e = r; while (e.parentElement && !rest.some(x => e.parentElement.contains(x))) e = e.parentElement; return e;
  };
  const top = x => x.getBoundingClientRect().top;
  /* everything beside the row and beside each part that holds it; never the header or the chapter bar, they stand still on the screen */
  const around = (x, end, out) => { for (let e = x; e && e !== end && e.parentElement; e = e.parentElement) for (const s of e.parentElement.children) if (s !== e && s.getClientRects().length && !/fixed|sticky/.test(getComputedStyle(s).position)) out.add(s); };

  let busy = false, now = null, settle = () => {};
  document.addEventListener('click', e => {
    if (busy) return; const b = rowOf(e); now = null; if (!b) return;
    settle();
    const rest = others(b), shut = [b, ...rest].filter(isOpen), box = b.closest('.rk-pop-b'), end = box || document.body;
    const items = new Map([b, ...rest].map(r => [r, itemOf(r, rest.length ? [b, ...rest].filter(x => x !== r) : [])]));
    const things = new Set(); if (!calm.matches) { around(items.get(b), end, things); shut.forEach(r => { things.add(items.get(r)); around(items.get(r), end, things); }); things.add(items.get(b)); }
    /* heights are set, not animated */
    const still = [...new Set([b, ...shut].map(r => items.get(r)))].flatMap(x => [x, ...x.querySelectorAll('*')]).filter(x => { const s = getComputedStyle(x); return /height|grid-template|visibility|padding|margin|\ball\b/.test(s.transitionProperty) && s.transitionDuration !== '0s' && !x.matches('i,svg,a,button,button *'); });
    now = {
      b, rest, box, items, end, still,
      was: new Map([...things].map(x => [x, x.getBoundingClientRect()])),
      parts: (() => { const out = []; for (let p = items.get(b).parentElement; p && p !== end && !p.matches('main'); p = p.parentElement) out.push([p, p.offsetHeight]); return out; })(),
      ghosts: calm.matches ? [] : shut.map(r => { const x = items.get(r), z = x.getBoundingClientRect(), copy = x.cloneNode(true); return { r, x, copy, z, head: r.getBoundingClientRect().bottom - z.top }; }),
    };
    still.forEach(x => x.style.setProperty('transition', 'none', 'important'));
    root.style.overflowAnchor = 'none'; if (box) box.style.overflowAnchor = 'none';
  }, true);

  document.addEventListener('click', e => {
    if (busy || !now) return; const { b, rest, box, items, end, still, was, parts, ghosts } = now; now = null;
    if (b.matches('summary') && !e.defaultPrevented) { e.preventDefault(); flip(b); }
    const open = isOpen(b);
    if (open) { busy = true; rest.filter(isOpen).forEach(flip); busy = false; }
    const after = items.get(b).getBoundingClientRect(), least = box ? top(box) + 8 : 80, at = top(b);
    still.forEach(x => x.style.removeProperty('transition'));
    const free = () => { root.style.overflowAnchor = ''; if (box) box.style.overflowAnchor = ''; };
    if (open && at < least) { const by = at - least; if (box) box.scrollTop += by; else scrollBy({ top: by, behavior: 'instant' }); }
    if (calm.matches || !after.height) return free();
    const way = Math.max(0, ...[...items.values()].map(x => Math.abs(x.offsetHeight - (was.get(x) || { height: x.offsetHeight }).height)));
    /* `backwards`: a busy browser can start a movement a frame late, and without it the row would stand at its new place for that one frame */
    const time = { duration: pace(way), easing: EASE, fill: 'backwards' }, runs = [], tidy = [];
    const run = (x, frames, more) => { const a = x.animate(frames, { ...time, ...more }); runs.push(a); return a; };
    /* how far each part has to glide, without what the part around it already does */
    /* `translate`, added to what is there: a block that still rises with the scroll keeps its own transform, else it would snap back to it at the end */
    const by = new Map(); was.forEach((z, x) => { if (x.isConnected) by.set(x, z.top - top(x)); });
    by.forEach((d, x) => {
      let p = x.parentElement; while (p && !by.has(p)) p = p.parentElement;
      const step = d - (p ? by.get(p) : 0), z = x.getBoundingClientRect();
      if (Math.abs(step) > .5 && Math.min(z.top, z.top + d) < innerHeight && Math.max(z.bottom, z.bottom + d) > 0) run(x, [{ translate: `0 ${step}px` }, { translate: '0 0' }], { composite: 'add' });
    });
    /* room for a shadow under the row; without one the text ends exactly where the next row starts, on every frame */
    const air = x => (getComputedStyle(x).boxShadow === 'none' ? 0 : AIR);
    const cut = (t, low) => `inset(${t}px -${AIR}px ${low}px -${AIR}px)`;
    /* the opened row uncovers its text at the same pace */
    if (open) { const x = items.get(b), grow = x.offsetHeight - (was.get(x) || after).height; if (grow > 0) { run(x, [{ clipPath: cut(-AIR, grow) }, { clipPath: cut(-AIR, -air(x)) }], { composite: 'replace' }); const text = own(b); if (text && x.contains(text) && !text.contains(b)) run(text, [{ opacity: 0 }, { opacity: 1 }]); } }
    /* a closed row: a copy of its text is covered at the same pace */
    ghosts.filter(g => !isOpen(g.r) && g.x.offsetHeight < g.z.height - 1).forEach(({ x, copy, z, head }) => {
      copy.querySelectorAll('[id]').forEach(i => i.removeAttribute('id')); copy.removeAttribute('id'); copy.inert = true; copy.setAttribute('aria-hidden', 'true'); copy.dataset.rowGhost = '';
      copy.style.cssText += `;position:absolute!important;top:0;left:0;right:auto;margin:0!important;width:${z.width}px;height:${z.height}px;box-sizing:border-box;pointer-events:none;counter-increment:none;transition:none!important`;
      if (x === x.parentElement.firstElementChild) x.after(copy); else x.before(copy);
      const g = copy.getBoundingClientRect(), n = x.getBoundingClientRect(), d = by.get(x) || 0;
      copy.style.top = n.top - g.top + 'px'; copy.style.left = n.left - g.left + 'px'; tidy.push(copy);
      let p = x.parentElement; while (p && !by.has(p)) p = p.parentElement; const step = d - (p ? by.get(p) : 0);
      run(copy, [{ transform: `translate3d(0,${step}px,0)`, clipPath: cut(head, -air(x)) }, { transform: 'translate3d(0,0,0)', clipPath: cut(head, z.height - head) }], { fill: 'both' });
    });
    /* the card and the section around the list grow and shrink with it */
    parts.forEach(([p, h]) => {
      const d = p.offsetHeight - h, s = getComputedStyle(p), solid = /^rgb\(/.test(s.backgroundColor); if (Math.abs(d) < 1) return;
      if (d > 0 && (solid || s.backgroundImage !== 'none' || s.boxShadow !== 'none' || s.borderBottomWidth !== '0px')) run(p, [{ clipPath: cut(-AIR, d) }, { clipPath: cut(-AIR, -AIR) }]);
      if (d < 0 && solid) run(p, [{ boxShadow: `0 ${-d}px 0 0 ${s.backgroundColor}` }, { boxShadow: `0 0 0 0 ${s.backgroundColor}` }]);
    });
    const done = settle = () => { if (settle !== done) return; settle = () => {}; tidy.forEach(x => x.remove()); runs.forEach(a => a.cancel()); free(); };
    if (!runs.length) return done();
    setTimeout(done, time.duration + 20);
  });

  /* The page has to follow something that glides (the three sheets on top of each other): it scrolls at once, and what is on the screen glides from
     where it stood, at the pace of the sheets. A smooth scroll beside a movement is two movements, and that is a jerk. */
  (window.RK = window.RK || {}).glide = (by, ms = 680, easing = EASE) => {
    const from = scrollY; root.style.overflowAnchor = 'none'; scrollBy({ top: by, behavior: 'instant' }); const d = scrollY - from; root.style.overflowAnchor = '';
    if (calm.matches || Math.abs(d) < 1) return;
    document.querySelectorAll('main>*,footer').forEach(x => { const z = x.getBoundingClientRect(); if (z.height && !/fixed|sticky/.test(getComputedStyle(x).position) && z.top + Math.min(0, d) < innerHeight && z.bottom + Math.max(0, d) > 0) x.animate([{ transform: `translate3d(0,${d}px,0)` }, { transform: 'translate3d(0,0,0)' }], { duration: ms, easing, fill: 'backwards' }); });
  };

  /* a finger leaves no hover behind: the page's styles are split when the site is built (tools/build/touch.ts); parts with styles of their own follow here */
  if (matchMedia('(hover:none)').matches) {
    const TAP = ':is(a,button,[role=button]):active{opacity:.6!important;transition:opacity 0s!important}'; /* ds/st-tap.css */
    const clean = sheet => { const walk = list => [...list].forEach(r => { if (r.selectorText && /:(hover|active)/.test(r.selectorText)) r.selectorText = r.selectorText.replace(/:(hover|active)\b/g, '._never'); if (r.cssRules) walk(r.cssRules); }); try { walk(sheet.cssRules); } catch { /* a stylesheet from elsewhere */ } };
    const seen = new WeakSet(), parts = () => document.querySelectorAll('#rk-hd,#rk-bento,rk-header,.sf-pop *').forEach(h => { const r = h.shadowRoot; if (!r) return; r.querySelectorAll('style').forEach(s => { if (!seen.has(s) && s.sheet) { seen.add(s); clean(s.sheet); } }); if (!seen.has(r) && r.querySelector('button')) { seen.add(r); const s = document.createElement('style'); s.textContent = TAP; seen.add(s); r.append(s); } });
    parts(); addEventListener('load', parts); [300, 1200].forEach(t => setTimeout(parts, t)); document.addEventListener('touchstart', parts, { passive: true });
  }
})();
