/* The way on, on phones and upright tablets (docs/STYLE.md, "Next page"; components/shared/NextPage.tsx).
   A row rises out of the chapter bar once 60% of the page has been seen, or when a finger races down the page. It goes when the reader turns back up.
     It names one page, the next one that this visitor has not read, and never changes its mind while the page is open: slow, fast, up or down.
     More, beside it, opens a drawer with the other sections and our AI. When the section is over the whole row opens it: "Where to next?".
   Chapters and Get in touch keep their place, so nothing moves under a thumb.
   A page counts as read once the row has come up by reading, for this visit only: the list stays in this tab (sessionStorage), is never sent, and is
   forgotten after 30 minutes without a page read. An iPhone keeps a tab open for days. */
(() => {
  'use strict';
  const wait = document.getElementById('nxpT'), bar = document.querySelector('#dk,#abD,.pk-dock');
  if (!wait || !bar || !matchMedia('(max-width:980px)').matches) return;
  const parts = wait.content.cloneNode(true), row = parts.querySelector('.nxp'), ask = row.querySelector('button.nxp-w'), more = row.querySelector('.nxp-m'), links = [...row.querySelectorAll('a')], root = parts.querySelector('.nxp-pop');
  const foot = document.querySelector('footer'), KEY = 'rk-read', clean = p => p.replace(/\.html$|\/$/, '');
  const here = clean(location.pathname);
  const VISIT = 30 * 60e3, visit = () => { try { const v = JSON.parse(sessionStorage.getItem(KEY)); return Date.now() - v.at < VISIT ? v.pages : []; } catch { return []; /* nothing yet, or storage is off */ } };
  const finish = () => { const read = visit(); if (!read.includes(here)) read.push(here); try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), pages: read })); } catch { /* storage is off */ } };

  const groups = root ? [...root.querySelectorAll('.nxp-g')] : [], items = root ? [...root.querySelectorAll('.nxp-g li')] : [];
  let next = null;
  /* What is still unread, worked out when the page is shown, also when the visitor comes back to it */
  const plan = () => {
    const done = new Set([...visit(), here]);
    next = links.find(a => !done.has(a.getAttribute('href'))) || (ask ? null : links[0]);
    if (!ask) return;
    /* a section leads to its first page that is still unread; one that has been read through is left out. Of the reader's own section only the next unread page is shown, by its own name */
    const to = li => { const page = JSON.parse(li.dataset.pages).filter(p => !done.has(p.path)); return 'own' in li.dataset && next ? page.find(p => p.path === next.getAttribute('href')) : page[0]; };
    const all = !items.some(to);
    for (const li of items) {
      const page = to(li), a = li.querySelector('a');
      li.hidden = !page && !all;
      if (!page) continue;
      a.href = page.path;
      if ('own' in li.dataset) { li.querySelector('small').textContent = next ? next.querySelector('small').textContent : li.dataset.own; li.querySelector('b').textContent = page.name; }
    }
    for (const g of groups) g.hidden = ![...g.querySelectorAll('li')].some(li => !li.hidden);
  };
  plan();
  const say = what => { for (const x of [...links, ask]) if (x) x.hidden = x !== what; if (more) more.hidden = what === ask; };
  bar.prepend(row);

  if (ask) {
    (document.querySelector('main.pk-m') || document.body).append(root);
    const field = root.querySelector('#nxpQ'), pop = RK.pop(root, { onClose: () => field.blur() });
    guide(root.querySelector('.nxp-f'), pop);
    root.getBoundingClientRect(); /* drawn once below the screen, so that it slides up the first time too */
    for (const b of [ask, more]) if (b) b.addEventListener('click', () => pop.open(b));
    /* An iPhone moves the whole page, and the drawer with it, for a field that its keyboard would cover. On a phone the drawer therefore fills the
       screen (st-next.css), so the field already stands in the upper half, and it gets the focus without a scroll (as the Get in touch drawer, st-ask.js) */
    let touch = null;
    root.addEventListener('touchstart', e => { const t = e.touches[0]; touch = { x: t.clientX, y: t.clientY }; }, { passive: true });
    field.addEventListener('touchend', e => {
      const t = e.changedTouches[0];
      if (field === document.activeElement || !touch || Math.hypot(t.clientX - touch.x, t.clientY - touch.y) > 10) return;
      e.preventDefault(); field.focus({ preventScroll: true });
    });
    /* a finger that moves on to the list puts the keyboard away, which covers it */
    root.addEventListener('touchmove', e => {
      const t = e.touches[0];
      if (field === document.activeElement && e.target !== field && touch && Math.abs(t.clientY - touch.y) > 10) field.blur();
    }, { passive: true });
    /* back from the next page: the drawer is closed */
    addEventListener('pagehide', () => pop.close());
  }
  addEventListener('pageshow', e => { if (!e.persisted) return; plan(); if (on) say(next || ask); });

  /* "Ask our AI anything" (worker/guide.ts). While someone types, /api/find names pages, without the AI. The arrow asks /api/guide: a question brings one line and one
     link, a topic every page that fits, each with a marker of its kind. They take the place of the sections, so the drawer never gets crowded.
     The question moves out of the field onto a card with its answer, so the next one can be typed at once. The cards stand in a row that the finger moves: one shows at
     a time, with the edge of the next beside it. They last until the page is left. */
  function guide(form, pop) {
    const W = JSON.parse(form.dataset.words), field = form.elements.text, out = form.querySelector('.nxp-r'); let busy = false, asked = 0, due = 0;
    const make = (tag, cls = '', text = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
    const line = (text, cls) => make('p', cls, text);
    const way = (path, small, name) => {
      const a = root.querySelector('li a').cloneNode(true), s = a.querySelector('span'); a.href = path;
      a.querySelector('small').textContent = small; a.querySelector('b').textContent = name; s.prepend(s.querySelector('small'));
      return a;
    };
    const show = (...x) => { out.replaceChildren(...x); root.classList.toggle('found', !!out.querySelector('a,.nxp-c')); };
    const others = pages => (pages || []).filter(p => p.path !== here).map(p => way(p.path, p.kind, p.title));
    const post = async (url, text, ms) => { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, answers: true }), signal: AbortSignal.timeout(ms) }); return { r, j: await r.json() }; };

    /* the newest question stands first, on the edge of the field; the earlier ones follow to its right, as in the site's other swipe cards */
    const row = make('div', 'nxp-cs'), bar = line('', 'nxp-n'), mark = make('i'), all = make('button', 'nxp-all', W.all), cards = []; let at = 0;
    bar.append(mark); bar.setAttribute('aria-hidden', 'true'); row.tabIndex = 0; row.setAttribute('role', 'group'); row.setAttribute('aria-label', W.cards);
    all.type = 'button'; all.addEventListener('click', () => show());
    const follow = () => { mark.style.transform = `translate3d(${Math.min(1, Math.max(0, row.scrollLeft / Math.max(1, row.scrollWidth - row.clientWidth))) * (cards.length - 1) * 100}%,0,0)`; };
    const left = i => Math.min(cards[i].offsetLeft - cards[0].offsetLeft, row.scrollWidth - row.clientWidth);
    const go = (i, glide) => { at = i; row.scrollTo({ left: left(i), behavior: glide && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant' }); follow(); };
    /* the row goes from edge to edge of the drawer, and comes back on the card it was left on */
    const open = () => {
      row.replaceChildren(...cards); show(row, bar, all); row.style.setProperty('--side', getComputedStyle(form.parentElement).paddingLeft);
      row.classList.toggle('many', cards.length > 1); bar.hidden = cards.length < 2; bar.style.setProperty('--n', cards.length); go(at);
    };
    row.addEventListener('scroll', () => { if (!row.isConnected) return; at = cards.reduce((b, _, k) => (Math.abs(left(k) - row.scrollLeft) < Math.abs(left(b) - row.scrollLeft) ? k : b), 0); follow(); }, { passive: true });
    row.addEventListener('animationend', () => row.classList.remove('nudge'));
    row.addEventListener('touchstart', () => row.classList.remove('nudge'), { passive: true });

    field.addEventListener('input', () => {
      const text = field.value.trim(), mine = ++asked; clearTimeout(due);
      if (!text) { if (cards.length) open(); else show(); return; }
      if (text.length < 3 || busy) return;
      due = setTimeout(async () => {
        try { const { r, j } = await post('/api/find', text, 5000), pages = others(r.ok && j.pages); if (mine === asked && !busy) show(...pages); } catch { /* the arrow still asks */ }
      }, 180);
    });
    form.addEventListener('submit', async e => {
      e.preventDefault(); if (busy) return;
      const text = field.value.trim(); asked++; clearTimeout(due);
      if (text.length < 2) { if (!cards.length || text) show(line(W.tooShort)); field.focus({ preventScroll: true }); return; }
      const card = make('div', 'nxp-c'), part = (cls, ...x) => { const e = make('div', cls); e.append(...x); return e; };
      /* what is said stands on its own tint, over the pages it leads to */
      const fill = (said, label, ...ways) => card.replaceChildren(part('nxp-t', line(text, 'nxp-q'), ...said), ...ways.length ? [part('nxp-l', ...label ? [line(label)] : [], ...ways)] : []);
      card.dataset.q = text; fill([line(W.reading)]); cards.unshift(card);
      field.value = ''; field.placeholder = W.next; field.blur(); /* the keyboard makes room for the answer */
      busy = true; form.classList.add('wait'); at = Math.min(1, cards.length - 1); open(); go(0, true);
      let r, j = {};
      try { ({ r, j } = await post('/api/guide', text, 12000)); } catch { /* the way to a person */ }
      busy = false; form.classList.remove('wait');
      if (r && r.status === 429) { /* the words go back into the field, for another try */
        cards.shift(); at = 0; if (!field.value) field.value = text;
        show(line(W.slow)); return;
      }
      const fit = r && r.ok && j.pages || [], pages = others(fit), said = r && r.ok && j.answer ? [line(j.answer, 'nxp-a')] : [];
      /* never a dead end: a person answers what no page does */
      if (pages.length) fill(said, said.length ? pages.length > 1 ? W.pages : W.page : j.ai ? W.found : W.foundPlain, ...pages);
      else fill(said.length ? said : [line(fit.length ? W.here : W.none)], '', way('/contact#enquiry', W.contactSmall, W.contact));
      if (!row.isConnected) { at = 0; open(); }
      /* the second question: once, the cards lean to the side and come back, so that it is seen that they move */
      if (cards.length === 2) row.classList.add('nudge');
    });
    /* before st-ask.js, which opens the drawer with the form for a link to #enquiry: one drawer goes, the other comes, and the question comes along */
    addEventListener('click', e => {
      const card = e.target.closest('.nxp-c'), i = cards.indexOf(card), a = e.target.closest('.nxp-r a');
      if (card && i !== at) { e.preventDefault(); e.stopImmediatePropagation(); go(i, true); return; } /* the edge of a neighbour brings it to the middle */
      if (!a || !out.contains(a)) return;
      const text = card ? card.dataset.q : field.value.trim(), person = a.hash === '#enquiry';
      if (person || a.pathname === location.pathname) pop.close();
      if (person) setTimeout(() => { const m = document.querySelector('.rk-pop.on #gdMsg'); if (m && !m.value) m.value = text; });
    }, true);
  }

  const FAST = 2.5, WITHIN = 1000, SEEN = .6, BACK = 48, ON = 16; /* screens passed within this many ms; how much of the page, footer left out; px up until the row goes, px down until it is back */
  let on = false, seen = false, due = 0, last = scrollY, turn = last, down = false, raced = false, free = false, trail = [];
  const set = v => {
    if (v === on) return;
    if (v) say(next || ask);
    on = v; row.classList.toggle('on', on); row.inert = !on;
  };
  const sync = () => {
    due = 0;
    /* an iPhone's page springs past its ends: that is no turn */
    const now = performance.now(), y = Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
    if (y !== last && y > last !== down) { down = y > last; turn = last; trail = []; }
    if (!trail.length) trail.push([now, last]);
    last = y;
    if (!down) { if (turn - y > BACK) { raced = false; set(false); } return; }
    trail.push([now, y]); while (now - trail[0][0] > WITHIN) trail.shift();
    if (free && y - trail[0][1] > innerHeight * FAST) raced = true;
    const past = !!foot && y + innerHeight >= (foot.getBoundingClientRect().top + scrollY) * SEEN;
    if (past && !raced && !seen) { seen = true; finish(); }
    if (raced || !past || y - turn > ON) set(raced || past);
  };
  /* only the reader's own scrolling can race: a jump to a chapter does not */
  const hand = e => { free = !e.target.closest('.rk-pop,.sh,.dk,.abd,.pk-dock'); trail = []; };
  addEventListener('touchstart', hand, { passive: true }); addEventListener('wheel', e => { if (!free) hand(e); }, { passive: true });
  addEventListener('click', e => { if (e.target.closest('a[href^="#"],.rk-pop,.sh')) { free = false; trail = []; } }, true);
  addEventListener('scroll', () => { due ||= requestAnimationFrame(sync); }, { passive: true });
})();
