/* Every accordion of the site, on computers, tablets and phones: this one file moves them all, whoever draws the rows.
   docs/STYLE.md, "Accordions". A row is a button with aria-expanded or a <summary>; the page's own script only says open or closed.
     - One row is open at a time in a list.
     - The tapped row stays under the finger, also when a row above it closes. Only if its text would end up below the screen or behind the
       chapter bar, everything goes up together, just as far as the text needs, and never so far that the row is behind the header.
     - The new places are set at once, in the same frame. Then everything glides there from where it stood. Only `translate` and `opacity` move:
       a phone moves those without the page's help, at its full speed. A part whose text cannot be moved that way is uncovered with clip-path.
     - A longer text takes a little longer (`pace`).
   On a computer some rows with aria-expanded are tabs or steps beside a picture; the real accordions there are named in WIDE. */
(() => {
  'use strict';
  const ROW = 'button[aria-expanded]:not([aria-haspopup]),[role=button][aria-expanded]:not([aria-haspopup]),summary', EASE = 'cubic-bezier(.25,.2,.15,1)', AIR = 40;
  const WIDE = '.st-b,.fq-b,.ks-rows button,.bd-i>button,.tq li>button,.sx-b,.uhd-h,.lk[aria-controls=cmp]';
  /* how long it takes to open or close by so many pixels */
  const pace = way => Math.round(Math.min(640, 480 + way * .3));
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
    if (!rest.length) { const text = own(r); let e = r.parentElement; if (text) while (!e.contains(text)) e = e.parentElement; else while (!r.nextElementSibling && e.parentElement && !e.matches('section,details') && !e.querySelector(':scope>:not(:only-child)')) e = e.parentElement; return e; }
    let e = r; while (e.parentElement && !rest.some(x => e.parentElement.contains(x))) e = e.parentElement; return e;
  };
  const top = x => x.getBoundingClientRect().top;
  /* the text of a row: named by the button, or what follows the row inside its part */
  const textOf = (r, item) => {
    const mine = own(r); if (mine) return mine.contains(r) ? null : mine;
    for (let e = r; e && e !== item; e = e.parentElement) if (e.nextElementSibling) return e.nextElementSibling.nextElementSibling ? null : e.nextElementSibling;
    return null;
  };
  /* can the text be uncovered by moving it: the frame goes up, what is in it stays */
  const slides = t => {
    if (!t || !t.children.length || t.children.length > 40 || [...t.childNodes].some(n => n.nodeType === 3 && n.data.trim())) return false;
    const s = getComputedStyle(t); if (s.backgroundImage !== 'none' || !/, 0\)$|transparent/.test(s.backgroundColor) || s.boxShadow !== 'none' || s.translate !== 'none' || parseFloat(s.borderTopWidth)) return false; /* a line at its end moves with it */
    return [...t.children].every(c => { const k = getComputedStyle(c); return k.display !== 'inline' && !/absolute|fixed|sticky/.test(k.position) && k.translate === 'none'; });
  };
  /* where the free part of the screen ends: above the chapter bar or the quiet Get in touch, or at the end of the drawer */
  const floor = box => {
    if (box) return Math.min(innerHeight, box.getBoundingClientRect().bottom) - 12;
    const bars = [...document.querySelectorAll('.pk-dock,.qt,.abd,.dk')].filter(x => { const s = getComputedStyle(x); return s.position === 'fixed' && s.visibility !== 'hidden'; }).map(top).filter(y => y > innerHeight / 2);
    return Math.min(innerHeight, ...bars) - 12;
  };
  /* everything beside the row and beside each part that holds it; never the header or the chapter bar, they stand still on the screen */
  const around = (x, end, out) => { for (let e = x; e && e !== end && e.parentElement; e = e.parentElement) for (const s of e.parentElement.children) if (s !== e && s.getClientRects().length && !/fixed|sticky/.test(getComputedStyle(s).position)) out.add(s); };

  /* the same part in a copy */
  const pathTo = (e, from) => { const out = []; for (; e !== from; e = e.parentElement) out.unshift([...e.parentElement.children].indexOf(e)); return out; };

  let busy = false, now = null, settle = () => {};
  document.addEventListener('click', e => {
    if (busy) return; const b = rowOf(e); now = null; if (!b) return;
    settle();
    const rest = others(b), shut = [b, ...rest].filter(isOpen), box = b.closest('.rk-pop-b'), end = box || document.body;
    const items = new Map([b, ...rest].map(r => [r, itemOf(r, rest.length ? [b, ...rest].filter(x => x !== r) : [])]));
    const things = new Set(); if (!calm.matches) { around(items.get(b), end, things); shut.forEach(r => { things.add(items.get(r)); around(items.get(r), end, things); }); things.add(items.get(b)); for (let p = items.get(b).parentElement; p && p !== end && !p.matches('main'); p = p.parentElement) things.add(p); }
    /* heights are set, not animated */
    const sheets = b.closest('.pk-sh,.tr.stk');
    const still = sheets ? [...sheets.children] : [...new Set([b, ...shut].map(r => items.get(r)))].flatMap(x => [x, ...x.querySelectorAll('*')]).filter(x => { const s = getComputedStyle(x); return /height|grid-template|visibility|padding|margin|\ball\b/.test(s.transitionProperty) && s.transitionDuration !== '0s' && !x.matches('i,svg,a,button,button *'); });
    now = {
      b, rest, box, items, end, still, place: top(b),
      was: new Map([...things].map(x => [x, x.getBoundingClientRect()])),
      parts: (() => { const out = []; for (let p = items.get(b).parentElement; p && p !== end && !p.matches('main'); p = p.parentElement) out.push([p, p.offsetHeight]); return out; })(),
      /* `apart`: the text stands beside the row, not in one part with it (What we do) */
      ghosts: calm.matches || sheets ? [] : shut.map(r => {
        const item = items.get(r), text = textOf(r, item), apart = !!text && !item.contains(text), x = apart ? text : item, z = x.getBoundingClientRect(), copy = x.cloneNode(true);
        return { r, item, apart, copy, z, under: z.top - item.getBoundingClientRect().bottom, slide: slides(text), path: apart || !text ? null : pathTo(text, item), /* a card that is one button fades into its closed self */
          head: apart || item === r ? 0 : r.getBoundingClientRect().bottom - z.top };
      }),
    };
    still.forEach(x => x.style.setProperty('transition', 'none', 'important'));
    root.style.overflowAnchor = 'none'; if (box) box.style.overflowAnchor = 'none';
  }, true);

  document.addEventListener('click', e => {
    if (busy || !now) return; const { b, rest, box, items, still, place, was, parts, ghosts } = now; now = null;
    if (b.matches('summary') && !e.defaultPrevented) { e.preventDefault(); flip(b); }
    const open = isOpen(b);
    if (open) { busy = true; rest.filter(isOpen).forEach(flip); busy = false; }
    const item = items.get(b), text = textOf(b, item), after = item.getBoundingClientRect(), at = top(b);
    const least = box ? top(box) + 8 : phone.matches ? 80 : 150, low = Math.max(after.top, text && text.offsetHeight ? text.getBoundingClientRect().bottom : after.bottom);
    const want = Math.max(Math.min(least, open ? least : place), open ? Math.min(place, floor(box) - (low - at)) : place);
    still.forEach(x => x.style.removeProperty('transition'));
    const free = () => { root.style.overflowAnchor = ''; if (box) box.style.overflowAnchor = ''; };
    if (Math.abs(at - want) > .5) { if (box) box.scrollTop += at - want; else scrollBy({ top: at - want, behavior: 'instant' }); }
    if (calm.matches || !after.height) return free();
    const way = Math.max(Math.abs(place - top(b)), open && text ? text.offsetHeight : 0, ...ghosts.map(g => g.z.height - g.head));
    /* `backwards`: a busy browser can start a movement a frame late, and without it the row would stand at its new place for that one frame */
    const time = { duration: pace(way), easing: EASE, fill: 'backwards' }, runs = [], tidy = [], clean = [];
    const run = (x, frames, more) => { const a = x.animate(frames, { ...time, ...more }); runs.push(a); return a; };
    /* how far each part has to glide, without what the part around it already does */
    /* `translate`, added to what is there: a block that still rises with the scroll keeps its own transform, else it would snap back to it at the end */
    const by = new Map(); was.forEach((z, x) => { if (x.isConnected) by.set(x, z.top - top(x)); });
    by.forEach((d, x) => {
      let p = x.parentElement; while (p && !by.has(p)) p = p.parentElement;
      const step = d - (p ? by.get(p) : 0), z = x.getBoundingClientRect();
      if (Math.abs(step) > .5 && Math.min(z.top, z.top + d) < innerHeight && Math.max(z.bottom, z.bottom + d) > 0) run(x, [{ translate: `0 ${step}px` }, { translate: '0 0' }], { composite: getComputedStyle(x).translate === 'none' ? 'replace' : 'add' });
    });
    /* the card and the section around the list grow and shrink with it: their colour, shadow and last line stand on a sheet of their own behind the words, which is stretched */
    const paper = [document.body, root].map(x => getComputedStyle(x).backgroundColor);
    parts.forEach(([p, h]) => {
      const tall = p.offsetHeight, s = getComputedStyle(p), look = ['background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'background-origin', 'box-shadow', 'border-radius', 'border-bottom'];
      const seen = s.backgroundImage !== 'none' || s.boxShadow !== 'none' || parseFloat(s.borderBottomWidth) || !(/, 0\)$/.test(s.backgroundColor) || paper.includes(s.backgroundColor)); /* the page's own colour needs no edge */
      if (Math.abs(tall - h) < 1 || !seen) return;
      const sheet = document.createElement('row-sheet'), had = p.getAttribute('style'); sheet.setAttribute('aria-hidden', 'true'); sheet.dataset.rowGhost = '';
      sheet.style.cssText = `position:absolute!important;display:block;inset:0 0 ${-parseFloat(s.borderBottomWidth)}px;z-index:-1;box-sizing:border-box;width:auto;height:auto;margin:0;pointer-events:none;transform-origin:50% 0;` + look.map(k => `${k}:${s.getPropertyValue(k)}`).join(';');
      if (s.position === 'static') p.style.position = 'relative';
      p.style.isolation = 'isolate'; ['background', 'box-shadow'].forEach(k => p.style.setProperty(k, 'none', 'important')); p.style.setProperty('border-bottom-color', 'transparent', 'important');
      p.append(sheet); const back = () => { sheet.remove(); if (had === null) p.removeAttribute('style'); else p.setAttribute('style', had); };
      if (p.offsetHeight !== tall) return back();
      clean.push(back); run(sheet, [{ transform: `scaleY(${h / tall})` }, { transform: 'scaleY(1)' }]);
    });
    /* room for a shadow under the row; without one the text ends exactly where the next row starts, on every frame */
    const air = x => (getComputedStyle(x).boxShadow === 'none' ? 0 : AIR);
    const cut = (t, low) => `inset(${t}px -${AIR}px ${low}px -${AIR}px)`;
    /* the frame of the text goes one way and the text in it the other way, so the text stands still and its end meets the next row on every frame */
    const uncover = (t, far, back, rides = 0) => {
      const y = [`0 ${rides - far}px`, '0 0'], z = [`0 ${far}px`, '0 0'], turn = f => (back ? [f[1], f[0]] : f).map(translate => ({ translate })), more = back ? { fill: 'both' } : {};
      t.style.overflow = 'visible clip'; clean.push(() => { t.style.overflow = ''; });
      run(t, turn(y), more); [...t.children].forEach(c => run(c, turn(z), more));
    };
    const stepOf = x => { let p = x.parentElement; while (p && !by.has(p)) p = p.parentElement; return (by.get(x) || 0) - (p ? by.get(p) : 0); };
    if (open) {
      const apart = text && !item.contains(text), grow = apart ? text.offsetHeight : item.offsetHeight - (was.get(item) || after).height;
      if (grow > 1) {
        const rides = apart ? stepOf(item) : 0; /* beside its row, it goes along with it */
        if (slides(text)) uncover(text, grow, false, rides); else { const x = apart ? text : item; run(x, [{ clipPath: cut(-AIR, grow), ...(rides && { translate: `0 ${rides}px` }) }, { clipPath: cut(-AIR, -air(x)), ...(rides && { translate: '0 0' }) }]); }
        if (text) run(text, [{ opacity: 0 }, { opacity: 1 }]);
        if (item.matches('.fq-i')) run(item, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { pseudoElement: '::before' }); /* the line beside an open question */
      }
    }
    /* a closed row: a copy of its text is covered at the same pace */
    ghosts.filter(g => !isOpen(g.r) && (g.apart || g.item.offsetHeight < g.z.height - 1)).forEach(({ item: x, apart, copy, z, under, slide, path, head }) => {
      copy.querySelectorAll('[id]').forEach(i => i.removeAttribute('id')); copy.removeAttribute('id'); copy.inert = true; copy.setAttribute('aria-hidden', 'true'); copy.dataset.rowGhost = '';
      copy.style.cssText += `;position:absolute!important;top:0;left:0;right:auto;margin:0!important;width:${z.width}px;height:${z.height}px;box-sizing:border-box;pointer-events:none;counter-increment:none;transition:none!important`;
      if (x === x.parentElement.firstElementChild) x.after(copy); else x.before(copy);
      const g = copy.getBoundingClientRect(), n = x.getBoundingClientRect(), step = stepOf(x), words = apart ? copy : path && path.reduce((e, i) => e.children[i], copy);
      copy.style.top = (apart ? n.bottom + under : n.top) - step - g.top + 'px'; copy.style.left = z.left - g.left + 'px'; tidy.push(copy);
      const far = apart ? z.height : z.height - x.offsetHeight;
      if (slide && apart) {
        copy.style.overflow = 'visible clip'; run(copy, [{ translate: `0 ${step}px` }, { translate: `0 ${-far}px` }], { fill: 'both' });
        [...copy.children].forEach(c => run(c, [{ translate: '0 0' }, { translate: `0 ${far}px` }], { fill: 'both' })); run(copy, [{ opacity: 1 }, { opacity: 0 }], { fill: 'both' });
      } else if (slide) {
        copy.style.cssText += ';visibility:hidden;background:none;border-color:transparent;box-shadow:none'; words.style.visibility = 'visible';
        run(copy, [{ translate: `0 ${step}px` }, { translate: '0 0' }], { fill: 'both' }); uncover(words, far, true); run(words, [{ opacity: 1 }, { opacity: 0 }], { fill: 'both' });
      } else run(copy, [{ translate: `0 ${step}px`, clipPath: cut(head, -air(x)), opacity: 1 }, { translate: '0 0', clipPath: cut(head, z.height - (head || (apart ? 0 : x.offsetHeight))), opacity: head ? 1 : 0 }], { fill: 'both' });
    });
    const done = settle = () => { if (settle !== done) return; settle = () => {}; tidy.forEach(x => x.remove()); runs.forEach(a => a.cancel()); clean.forEach(f => f()); free(); };
    if (!runs.length) return done();
    setTimeout(done, time.duration + 20);
  });

  /* a finger leaves no hover behind: the page's styles are split when the site is built (tools/build/touch.ts); parts with styles of their own follow here */
  if (matchMedia('(hover:none)').matches) {
    const TAP = ':is(a,button,[role=button]):active{opacity:.6!important;transition:opacity 0s!important}'; /* ds/st-tap.css */
    const clean = sheet => { const walk = list => [...list].forEach(r => { if (r.selectorText && /:(hover|active)/.test(r.selectorText)) r.selectorText = r.selectorText.replace(/:(hover|active)\b/g, '._never'); if (r.cssRules) walk(r.cssRules); }); try { walk(sheet.cssRules); } catch { /* a stylesheet from elsewhere */ } };
    const seen = new WeakSet(), parts = () => document.querySelectorAll('#rk-hd,#rk-bento,rk-header,.sf-pop *').forEach(h => { const r = h.shadowRoot; if (!r) return; r.querySelectorAll('style').forEach(s => { if (!seen.has(s) && s.sheet) { seen.add(s); clean(s.sheet); } }); if (!seen.has(r) && r.querySelector('button')) { seen.add(r); const s = document.createElement('style'); s.textContent = TAP; seen.add(s); r.append(s); } });
    parts(); addEventListener('load', parts); [300, 1200].forEach(t => setTimeout(parts, t)); document.addEventListener('touchstart', parts, { passive: true });
  }
})();
