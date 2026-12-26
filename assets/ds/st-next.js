/* The way on, on phones and upright tablets (docs/STYLE.md, "Next page"; components/shared/NextPage.tsx).
   A row rises out of the chapter bar once 60% of the page has been seen, or when a finger races down the page. It goes when the reader turns back up.
     Read on:   it names the next page of the section that this visitor has not read yet.
     Section over, or a race down (this page is not what they need): it asks where to go, and a drawer shows the other sections.
   Chapters and Get in touch keep their place, and the row never changes while it stands, so nothing moves under a thumb.
   Pages count as read once the row has come up by reading. The list is kept in this tab only (sessionStorage) and never sent. */
(() => {
  'use strict';
  const wait = document.getElementById('nxpT'), bar = document.querySelector('#dk,#abD,.pk-dock');
  if (!wait || !bar || !matchMedia('(max-width:980px)').matches) return;
  const parts = wait.content.cloneNode(true), row = parts.querySelector('.nxp'), ask = row.querySelector('button'), links = [...row.querySelectorAll('a')], root = parts.querySelector('.nxp-pop');
  const foot = document.querySelector('footer'), KEY = 'rk-read', clean = p => p.replace(/\.html$|\/$/, '');
  const here = clean(location.pathname);
  const store = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { return []; /* storage is off: nothing is left out */ } };
  const finish = () => { const read = store(); if (read.includes(here)) return; read.push(here); try { sessionStorage.setItem(KEY, JSON.stringify(read)); } catch { /* storage is off */ } };
  /* who has just come from a page does not want it as the next one */
  let came = ''; try { const u = new URL(document.referrer); if (u.origin === location.origin) came = clean(u.pathname); } catch { /* no page before this one */ }

  const groups = root ? [...root.querySelectorAll('.nxp-g')] : [], items = root ? [...root.querySelectorAll('.nxp-g li')] : [];
  let next = null;
  /* What is still unread, worked out when the page is shown, also when the visitor comes back to it */
  const plan = () => {
    const done = new Set([...store(), here, came]);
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
  const say = what => { for (const x of [...links, ask]) if (x) x.hidden = x !== what; };
  bar.prepend(row);

  if (ask) {
    (document.querySelector('main.pk-m') || document.body).append(root);
    const field = root.querySelector('#nxpQ'), pop = RK.pop(root, { onClose: () => field.blur() });
    guide(root.querySelector('.nxp-f'));
    root.getBoundingClientRect(); /* drawn once below the screen, so that it slides up the first time too */
    ask.addEventListener('click', () => pop.open(ask));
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

  /* "Tell our AI what you need": /api/guide has Claude name the page that fits (worker/index.ts). Its answer is one of our own pages or none */
  function guide(form) {
    const W = JSON.parse(form.dataset.words), field = form.elements.text, out = form.querySelector('.nxp-r'); let busy = false;
    const line = (tag, text) => { const e = document.createElement(tag); e.textContent = text; return e; };
    const way = (path, small, name) => {
      const a = root.querySelector('li a').cloneNode(true), s = a.querySelector('span'); a.href = path;
      a.querySelector('small').textContent = small; a.querySelector('b').textContent = name; s.prepend(s.querySelector('small'));
      return a;
    };
    /* never a dead end: a person answers what no page does */
    const none = () => out.replaceChildren(line('p', W.none), way('/contact', W.contactSmall, W.contact));
    form.addEventListener('submit', async e => {
      e.preventDefault(); if (busy) return;
      const text = field.value.trim();
      if (text.length < 3) { out.replaceChildren(line('p', W.tooShort)); field.focus({ preventScroll: true }); return; }
      busy = true; form.classList.add('wait'); out.replaceChildren(line('p', W.reading)); field.blur(); /* the keyboard makes room for the answer */
      try {
        const r = await fetch('/api/guide', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }), signal: AbortSignal.timeout(10000) });
        if (r.status === 429) { out.replaceChildren(line('p', W.slow)); return; }
        const j = await r.json();
        if (!r.ok || !j.page) { none(); return; }
        out.replaceChildren(...(j.summary ? [line('p', j.summary)] : []), way(j.page.path, j.ai ? W.found : W.foundPlain, j.page.title));
      } catch { none(); } finally { busy = false; form.classList.remove('wait'); }
    });
  }

  const FAST = 2.5, WITHIN = 1000, SEEN = .6, BACK = 48, ON = 16; /* screens passed within this many ms; how much of the page, footer left out; px up until the row goes, px down until it is back */
  let on = false, due = 0, last = scrollY, turn = last, down = false, raced = false, free = false, trail = [];
  const set = v => {
    if (v === on) return;
    if (v) say(raced && ask || next || ask);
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
    if (past && !raced) finish();
    if (raced || !past || y - turn > ON) set(raced || past);
  };
  /* only the reader's own scrolling can race: a jump to a chapter does not */
  const hand = e => { free = !e.target.closest('.rk-pop,.sh,.dk,.abd,.pk-dock'); trail = []; };
  addEventListener('touchstart', hand, { passive: true }); addEventListener('wheel', e => { if (!free) hand(e); }, { passive: true });
  addEventListener('click', e => { if (e.target.closest('a[href^="#"],.rk-pop,.sh')) { free = false; trail = []; } }, true);
  addEventListener('scroll', () => { due ||= requestAnimationFrame(sync); }, { passive: true });
})();
