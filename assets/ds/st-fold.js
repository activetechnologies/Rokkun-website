/* Phones and portrait tablets (980px and below), every page that has no layout of its own for phones: long and less important parts take less room.
   docs/STYLE.md, "Every other page on phones". Styles: st-fold.css. Words: src/content/site/fold.ts. Drawers: rk-pop.js (RK.pop).
     keep(list, n)    the first n stay, the rest stand in a drawer
     drawer(nodes)    parts that back a section up stand in a drawer behind one row
     rows(items)      names stay, their text opens in place (how rows move, on every page: st-rows.js)
     fit(host)        "the right fit when" and "not the right fit when": one card with a switch, as on the MOVE pages (kit.tsx, Faq)
     swipe(list)      cards of equal weight stand side by side, the next one always shows at the edge
   Nodes are moved, never copied, so every script of the page keeps working on them. */
(() => {
  'use strict';
  if (!matchMedia('(max-width:980px)').matches || !window.RK || !RK.pop) return;
  const html = document.documentElement, $$ = (q, c = document) => [...c.querySelectorAll(q)], $ = q => document.querySelector(q);
  const W = JSON.parse($('#foldW').textContent), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const say = (t, v) => t.replace(/\{(\w)\}/g, (m, k) => v[k]);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  html.classList.add('sfon');

  /* ---- drawers ---- */
  const pops = []; let ids = 0;
  /* the parents of a part, without their looks: the page's own styles for the part still find it */
  function shell(from, top) {
    let outer = null, inner = null;
    for (let p = from; p && p !== top; p = p.parentElement) {
      const c = p.cloneNode(false); c.removeAttribute('id'); c.classList.add('sf-un'); c.classList.remove('rv', 'scb'); c.removeAttribute('style');
      if (outer) c.append(outer); else inner = c;
      outer = c;
    }
    return { outer, inner };
  }
  /* a row that opens a drawer; `parent` is where the parts stood */
  function drawer(nodes, title, { before = null, parent = nodes[0].parentElement, note = '', tag = 'div', cls = '' } = {}) {
    const sec = parent.closest('section') || parent, id = 'sf-' + (++ids);
    const row = el(tag, 'sf-row ' + cls), b = el('button'), i = el('i'); b.type = 'button'; b.setAttribute('aria-haspopup', 'dialog');
    b.append(el('span', '', title)); if (note) b.append(el('small', '', note)); i.setAttribute('aria-hidden', 'true'); b.append(i); row.append(b);
    parent.insertBefore(row, before || nodes[0]);
    const root = el('div', 'rk-pop sf-pop'); root.setAttribute('aria-hidden', 'true'); if (root.showPopover) root.popover = 'manual';
    const panel = el('div', 'rk-pop-p'), bar = el('div', 'rk-pop-h'), name = el('p', 'sf-t', title), x = el('button', 'rk-pop-x'), body = el('div', 'rk-pop-b');
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-labelledby', id); name.id = id;
    x.type = 'button'; x.setAttribute('aria-label', W.close); bar.append(name, x); panel.append(bar, body); root.append(el('div', 'rk-pop-s'), panel);
    const s = shell(parent, sec); if (s.outer) { body.append(s.outer); s.inner.append(...nodes); } else body.append(...nodes);
    sec.append(root);
    let y = 0, timer = 0;
    const pop = RK.pop(root, { onClose() {
      scrollTo({ top: y, behavior: 'instant' }); /* a script of the page may have moved it behind the drawer */
      timer = setTimeout(() => { if (root.popover) root.hidePopover(); }, calm ? 0 : 420);
    } });
    const open = back => { clearTimeout(timer); y = scrollY; if (root.popover && !root.matches(':popover-open')) root.showPopover(); body.scrollTop = 0; root.getBoundingClientRect(); pop.open(back); };
    b.addEventListener('click', () => open(b));
    root.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) pop.close(); });
    pops.push({ root, open, b, body });
    return { row, body, root };
  }
  const keep = (list, n, words, opt = {}) => {
    if (!list) return; const rest = [...list.children].slice(n); if (rest.length < 3) return;
    drawer(rest, say(words, { n: rest.length }), { parent: list, tag: /^[UO]L$/.test(list.tagName) ? 'li' : 'div', ...opt });
  };

  /* ---- rows that open in place ---- */
  const evens = [];
  function rows(items, head, { open = -1, even = false } = {}) {
    const texts = [];
    items.forEach((it, k) => {
      const h = it.querySelector(head); if (!h) return;
      const home = h.parentElement, rest = [...home.childNodes].filter(n => n !== h && !(n.nodeType === 3 && !n.data.trim()));
      const b = el('button', 'sf-b'), i = el('i'), box = el('div', 'sf-x'), inn = el('div'), id = 'sf-' + (++ids);
      b.type = 'button'; i.setAttribute('aria-hidden', 'true'); b.append(...h.childNodes, i); h.append(b); h.classList.add('sf-h');
      inn.append(...rest.filter(n => !(n.nodeType === 1 && n.matches('small,.n,[class$="-n"]') && n.compareDocumentPosition(h) & 4))); box.id = id; box.append(inn); home.append(box); texts.push(inn); b.setAttribute('aria-controls', id);
      it.classList.add('sf-i');
      const set = on => { it.classList.toggle('sf-on', on); b.setAttribute('aria-expanded', on); box.inert = !on; };
      set(k === open); b.addEventListener('click', () => set(!it.classList.contains('sf-on')));
    });
    /* short texts of one card take the same room, so choosing another one moves nothing below the list */
    if (even) evens.push(texts);
  }

  /* ---- two lists, one switch ---- */
  function fit(host, sides) {
    const box = el('div', 'sf-fit'), bar = el('div', 'sf-ft'), all = el('div', 'sf-fp'); bar.setAttribute('role', 'tablist'); bar.setAttribute('aria-label', sides[0][0]);
    const tabs = sides.map(([name, list], k) => {
      const t = el('button', '', name), p = el('div'), id = 'sf-' + (++ids); t.type = 'button'; t.id = id + 't'; t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', id);
      p.id = id; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', t.id); list.classList.toggle('no', k > 0); p.append(list); bar.append(t); all.append(p); return t;
    });
    const pick = (k, focus) => { tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === k); t.tabIndex = i === k ? 0 : -1; all.children[i].inert = i !== k; all.children[i].classList.toggle('on', i === k); }); bar.style.setProperty('--k', k); if (focus) tabs[k].focus(); };
    tabs.forEach((t, k) => { t.addEventListener('click', () => pick(k)); t.addEventListener('keydown', e => { if (/^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); pick(1 - k, true); } }); });
    pick(0); box.append(bar, all); host.replaceWith(box);
  }

  /* ---- cards to swipe ---- */
  function swipe(list) {
    if (!list) return; const items = [...list.children].filter(x => x.matches('article,li,button')); if (items.length < 2) return;
    list.classList.add('sf-sw'); list.tabIndex = 0; if (!list.matches('ul,ol')) list.setAttribute('role', 'group'); list.setAttribute('aria-label', W.cards);
    const bar = el('div', 'sf-nav'), n = el('span'), arrow = (t, d) => { const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', t); b.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg>`; return b; };
    const back = arrow(W.previous, 'M10 3L5 8l5 5'), next = arrow(W.next, 'M6 3l5 5-5 5'); bar.append(n, back, next); list.after(bar);
    let k = -1, due = false;
    const at = i => items[i].offsetLeft - items[0].offsetLeft;
    const read = () => {
      due = false; let best = 0; items.forEach((x, i) => { if (Math.abs(at(i) - list.scrollLeft) < Math.abs(at(best) - list.scrollLeft)) best = i; });
      if (list.scrollLeft + list.clientWidth >= list.scrollWidth - 4) best = items.length - 1;
      if (best === k) return; k = best; n.textContent = say(W.of, { k: k + 1, n: items.length }); back.disabled = !k; next.disabled = k === items.length - 1;
    };
    const go = i => list.scrollTo({ left: at(i), behavior: calm ? 'instant' : 'smooth' });
    back.addEventListener('click', () => go(Math.max(0, k - 1))); next.addEventListener('click', () => go(Math.min(items.length - 1, k + 1)));
    list.addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(read); } }, { passive: true }); read();
  }

  /* ---- where each one stands ---- */
  // every page
  // questions: the same on every page as on the MOVE pages. Up to seven stand there, of a longer list five and a drawer
  $$('#faq .fc').forEach(f => fit(f, $$('.fc-x', f).map(x => [x.querySelector('button').textContent.trim(), x.querySelector('ul')])));
  $$('#faq .ft').forEach(f => fit(f, $$('details', f).map(x => [x.querySelector('summary').textContent.trim(), x.querySelector('ul')])));
  $$('#faq .fq-b').forEach(b => { if (!b.querySelector('small')) b.prepend(el('small', 'n', String([...b.parentElement.parentElement.children].indexOf(b.parentElement) + 1).padStart(2, '0'))); });
  $$('#faq .fq2, #faqList, #hmF').forEach(l => { l.classList.add('sf-q'); if (l.children.length > 7) keep(l, 5, W.moreQuestions); });
  const small = matchMedia('(max-width:640px)').matches;
  if (small) { /* one screen per section (docs/STYLE.md) */
    $$('#decides .dn').forEach(d => drawer([...d.children], W.unsure));
    rows($$('#mvp li'), 'h3', { open: 0, even: true });
    swipe($('#care .la-care'));
    swipe($('#signs .msg'));
    swipe($('#trust .tm-st'));
    $$('#trust .tm-rt').forEach(r => { const b = $$('.tm-top b', r).find(x => /[a-z]/i.test(x.textContent)); if (b) drawer([r], b.textContent.trim()); });
    $$('#data .tm-in').forEach(d => { const h = d.querySelector('h3'); drawer([d.querySelector('ol')], h.textContent.trim(), { parent: d, before: h }); h.remove(); });
    const who = $$('#clients .sm-cl'); if (who.length) { const l = el('div', 'sf-cl'); who[0].before(l); l.append(...who); swipe(l); }
  }
  // the technologies stand in a drawer
  $$('.txg-b').forEach(b => b.setAttribute('aria-haspopup', 'dialog'));
  $$('.stb-p>.stb-c').forEach(c => { const n = $$(':scope>.stb-pl,:scope>ul,:scope>dl', c), v = small && c.closest('#offer') && c.nextElementSibling; if (n.length) drawer(v ? [...n, v] : n, W.deliver); });
  // Why Rokkun: on a phone the reasons are cards to swipe, so the section fits one screen (st-fit.css)
  $$('.rcp-i').forEach(l => (small ? swipe(l) : rows($$(':scope>li', l), 'div>b', { open: 0, even: true })));
  // cards of equal weight
  ['#stk', '#wgStk', '#ms6Stk', '#tn5', '#gap .hv', '#lmPh'].forEach(q => swipe($(q)));
  // digital twins
  $$('#uses .pb').forEach(p => rows($$(':scope>.pb-g', p), '.pb-gh', { open: 0 }));
  $$('#hood .uhw-k').forEach(k => { const box = k.nextElementSibling; drawer([box], W.itSignsOff, { before: k }); k.remove(); });
  // Private and sovereign AI
  $$('#levels .lvm-r').forEach(d => { const r = [...d.children].slice(2); if (r.length) { const t = drawer(r, W.levelDetails, { parent: d }).row; d.after(t); } });
  $$('#levels .lvm-all').forEach(a => { const p = a.querySelector('p'); drawer([a.querySelector('ul')], p.textContent.trim()); p.remove(); });
  $$('#lyzr .lzm-c').forEach(c => { const p = c.querySelector('.lzm-h'); drawer([c.querySelector('ul')], p.textContent.trim()); p.remove(); });
  // AI-first software
  $$('#scope .rc8-sh').forEach(h => { drawer([h.nextElementSibling], h.textContent.trim(), { before: h }); h.remove(); });
  $$('#ai .rg8-l').forEach(l => keep(l, 2, W.moreRisks));
  // For tech startups
  rows($$('#design .dsn-l>li'), 'h3', { open: 0 });
  $$('#reeng .rgo').forEach(r => { const p = r.querySelector('.rgo-h'); drawer([r.querySelector('ol')], W.modernise); p.remove(); });
  $$('#exposure .tw-rl').forEach(l => drawer([l], W.threatworx));
  $$('#covlant .cv-fx').forEach(l => drawer([l], W.covlant));
  // industries
  $$('#systems #data').forEach(d => { const h = d.querySelector('h3'), n = [...d.children].filter(x => x !== h); drawer(n, h.textContent.trim(), { before: h }); h.remove(); });
  $$('#problems .sp-p>ul').forEach(l => keep(l, 4, W.moreIndustries));
  // case studies
  $$('#offerings .ks-offers>ul').forEach(l => keep(l, 4, W.moreEngineered));
  // About
  rows($$('#believe .sm-bl>li'), 'h3', { open: 0 });
  $$('#people .hm-pr').forEach(l => keep(l, small ? 2 : 3, W.morePairs));
  // privacy and terms
  rows($$('.lg-sec'), 'h2');

  /* the eight boxes of What we build ask for a drawer with their details (st-bento.js) */
  RK.foldBox = (host, title) => { const d = drawer([el('div')], title, { parent: host.parentElement, before: host }); d.row.remove(); return { slot: d.body, open: back => pops.find(p => p.root === d.root).open(back) }; };

  /* ---- the bar with Chapters and Get in touch replaces the closing section ---- */
  const quiet = $('.qt'), hero = $('#hx');
  if (quiet && hero) new IntersectionObserver(es => { const on = !es[es.length - 1].isIntersecting; quiet.classList.toggle('on', on); quiet.inert = !on; }, { rootMargin: '0px 0px -50% 0px' }).observe(hero);
  if (quiet) {
    /* once tapped it stays blue until the next page is there; back on this page it is quiet again */
    quiet.addEventListener('click', () => quiet.classList.add('go'));
    addEventListener('pageshow', () => quiet.classList.remove('go'));
  }
  if ($('#dk,#abD,.qt')) {
    html.classList.add('sfd');
    // Careers: a general application stands under the open roles
    const send = $('#contact [data-apply]'), roles = $('#crGrid');
    if (send && roles) { const ask = el('div', 'sf-ask'); ask.append(el('p', '', $('#contact h2').textContent.trim()), send); (roles.closest('.ab-w') || roles.parentElement).append(ask); }
    $$('a[href="#contact"]').forEach(a => { a.href = '/contact'; });
    const end = $('footer .rf-end'); /* the bar steps aside for the last lines of the footer */
    if (end) new IntersectionObserver(es => { html.classList.toggle('sfe', es[0].isIntersecting || es[0].boundingClientRect.top < 0); dispatchEvent(new Event('scroll')); }, { rootMargin: '0px 0px -72px 0px' }).observe(end);
  }

  /* ---- hand gestures: a sideways swipe on a block with tabs or steps opens the next or the previous one ----
     48px or more, and more than twice the way up or down. Never on something that moves sideways itself, on a slider or a form
     field, from the edge of the screen (there it means "go back") or while the page is zoomed. It stops at the first and the last one. */
  const TABS = '[role=tablist],[role=radiogroup],[role=group]:not(.sf-sw,.ks-fil,.fk,.wh,.pwm-sg)';
  const areas = new Map();
  $$(TABS).filter(t => t.closest('main') && !t.closest('.rk-pop,.ks-fil,.fk') && t.querySelectorAll('button').length > 1).forEach(t => areas.set(t.closest('#rc8') || t.parentElement, () => $$('button', t).filter(b => b.offsetWidth)));
  const picked = b => b.matches('[aria-selected=true],[aria-checked=true],[aria-pressed=true],[aria-current=true],.on');
  const STEPS = [['.rkh-c', '.rkh-bk', '.rkh-nx'], ['.sm-sg', '#smB0', '#smB1'], ['.hm-dl', '#hmD0', '#hmD1']];
  function stepper(path) { /* the innermost block that can turn, or nothing if another part answers to the finger first */
    for (const n of path) {
      if (n.nodeType !== 1) continue; if (n === document.body) return null;
      if (n.matches('input,textarea,select,canvas,.rk-pop,[role=slider]')) return null;
      const c = getComputedStyle(n); if (/none|pan-y/.test(c.touchAction) || /auto|scroll/.test(c.overflowX) && n.scrollWidth > n.clientWidth + 4) return null;
      if (n.rkStep) return n.rkStep;
      const s = STEPS.find(x => n.matches(x[0]));
      if (s) return d => { const b = n.querySelector(d > 0 ? s[2] : s[1]); if (b && !b.disabled && b.offsetWidth) b.click(); };
      if (areas.has(n)) return d => { const bs = areas.get(n)(), b = bs[bs.findIndex(picked) + d]; if (b && bs.some(picked)) b.click(); };
    }
    return null;
  }
  let touch = null;
  document.addEventListener('touchstart', e => {
    const t = e.touches[0]; touch = null;
    if (e.touches.length > 1 || t.clientX < 24 || t.clientX > innerWidth - 24 || (window.visualViewport && visualViewport.scale > 1.05)) return;
    const turn = stepper(e.composedPath()); if (turn) touch = { x: t.clientX, y: t.clientY, turn };
  }, { passive: true });
  document.addEventListener('touchcancel', () => { touch = null; });
  document.addEventListener('touchend', e => {
    if (!touch) return; const t = e.changedTouches[0], x = t.clientX - touch.x, y = t.clientY - touch.y, turn = touch.turn; touch = null;
    if (Math.abs(x) >= 48 && Math.abs(x) > 2 * Math.abs(y)) turn(x < 0 ? 1 : -1);
  });

  /* a swipe along the chapter bar goes to the next or the previous chapter, as on the MOVE pages */
  $$('#dk,#abD').forEach(bar => {
    const parts = bar.id === 'dk' ? $$('main [data-ch]').filter(s => !/^(top|contact)$/.test(s.id)) : $$('.abd-l a[href^="#"]').map(a => $(a.hash)).filter(Boolean);
    bar.style.touchAction = 'pan-y pinch-zoom';
    RK.swipe(bar, { move: () => {}, end: step => { const now = parts.findLastIndex(s => s.getBoundingClientRect().top < innerHeight * .4), to = parts[Math.max(0, now) + step]; if (step && to) to.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' }); } });
  });

  /* the arrow of a link never stands alone on a line */
  $$('main a>[aria-hidden]:last-child').forEach(b => { const t = b.previousSibling; if (t && t.nodeType === 3 && !t.data.trim() && !/flex/.test(getComputedStyle(b.parentElement).display)) t.data = '\u00a0'; });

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
  document.addEventListener('click', e => {
    const by = e.target.closest && e.target.closest('main button'); tap = null;
    if (!by || by.closest('.rk-pop') || by.matches('[aria-expanded],[aria-haspopup]')) return;
    let sec = by.closest('section'); while (sec && sec.parentElement.closest('section')) sec = sec.parentElement.closest('section');
    if (sec) { rest(); tap = { sec, by, was: look(sec), until: performance.now() + 700 }; }
  }, true);

  /* the short texts of a list of rows take the same room */
  function level() {
    evens.forEach(ts => { ts.forEach(t => t.style.removeProperty('--even')); const h = Math.max(...ts.map(t => t.scrollHeight)); ts.forEach(t => t.style.setProperty('--even', h + 'px')); });
  }
  let wide = innerWidth; const settle = () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(level);
  if (document.readyState === 'complete') settle(); else addEventListener('load', settle);
  addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; level(); } });

  /* a link to something inside a drawer or a closed row opens it */
  function reach(hash) {
    let t = null; try { t = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return; }
    if (!t) return;
    const p = pops.find(x => x.root.contains(t)); if (p) { p.open(p.b); t.scrollIntoView({ block: 'nearest' }); const q = t.querySelector('button[aria-expanded=false]'); if (q) q.click(); }
    const r = t.closest('.sf-i'); if (r && !r.classList.contains('sf-on')) { r.querySelector('.sf-b').click(); if (!p) setTimeout(() => t.scrollIntoView(), 60); }
  }
  addEventListener('hashchange', () => reach(location.hash));
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) reach(a.hash); });
  setTimeout(() => reach(location.hash), 700);
})();
