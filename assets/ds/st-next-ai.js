/* "Ask our AI anything" (worker/guide.ts). While someone types, /api/find names pages, without the AI. The arrow asks /api/guide: a question brings one line and one
   link, a topic every page that fits, each with a marker of its kind. They take the place of the sections, so the drawer never gets crowded.
   The question moves out of the field onto a card with its answer, so the next one can be typed at once. The cards stand in a row that the finger moves: one shows at
   a time, with the edge of the next beside it. They last until the page is left.
   `here`: the page they are on, which is never suggested. Styles in st-next-ai.css; the light in st-next-light.js. */
window.RK = window.RK || {};
RK.nextAI = function (form, pop, here) {
  const root = form.closest('.nxp-pop'), field = form.elements.text, out = form.querySelector('.nxp-r'), W = JSON.parse(form.dataset.words), light = RK.nextLight(form.querySelector('.nxp-i'));
  let busy = false, asked = 0, due = 0;
  const make = (tag, cls = '', text = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
  const line = (text, cls) => make('p', cls, text);
  const way = (path, small, name) => {
    const a = root.querySelector('li a').cloneNode(true), s = a.querySelector('span'); a.href = path;
    a.querySelector('small').textContent = small; a.querySelector('b').textContent = name; s.prepend(s.querySelector('small'));
    return a;
  };
  const show = (...x) => { out.replaceChildren(...x); root.classList.toggle('found', !!out.querySelector('a,.nxp-c')); };
  const others = pages => (pages || []).filter(p => p.path !== here).map(p => way(p.path, p.kind, p.title));
  const post = async (url, text, ms) => { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }), signal: AbortSignal.timeout(ms) }); return { r, j: await r.json() }; };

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
    const card = make('div', 'nxp-c busy'), body = make('div', 'nxp-k'), part = (cls, ...x) => { const e = make('div', cls); e.append(...x); return e; };
    /* what is said stands on its own tint, over the pages it leads to */
    const fill = (said, label, ...ways) => body.replaceChildren(part('nxp-t', line(text, 'nxp-q'), ...said), ...ways.length ? [part('nxp-l', ...label ? [line(label)] : [], ...ways)] : []);
    card.append(body); card.dataset.q = text; fill([line(W.reading)]); cards.unshift(card);
    field.value = ''; field.placeholder = W.next; field.blur(); /* the keyboard makes room for the answer */
    busy = true; form.classList.add('wait'); at = Math.min(1, cards.length - 1); open(); go(0, true);
    const settle = light.circle(card);
    let r, j = {};
    try { ({ r, j } = await post('/api/guide', text, 12000)); } catch { /* the way to a person */ }
    busy = false; form.classList.remove('wait'); settle(); const height = body.offsetHeight; card.classList.remove('busy');
    if (r && r.status === 429) { /* the words go back into the field, for another try */
      cards.shift(); at = 0; if (!field.value) field.value = text;
      show(line(W.slow)); return;
    }
    const fit = r && r.ok && j.pages || [], pages = others(fit), said = r && r.ok && j.answer ? [line(j.answer, 'nxp-a')] : [];
    /* never a dead end: a person answers what no page does */
    if (pages.length) fill(said, said.length ? pages.length > 1 ? W.pages : W.page : j.ai ? W.found : W.foundPlain, ...pages);
    else fill(said.length ? said : [line(fit.length ? W.here : W.none)], '', way('/contact#enquiry', W.contactSmall, W.contact));
    if (!row.isConnected) { at = 0; open(); }
    light.open(card, height);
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
};
