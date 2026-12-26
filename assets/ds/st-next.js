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
  let read = []; try { read = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { /* storage is off: nothing is left out */ }
  const done = new Set([...read, here]);
  /* who has just come from a page does not want it as the next one */
  try { const u = new URL(document.referrer); if (u.origin === location.origin) done.add(clean(u.pathname)); } catch { /* no page before this one */ }
  const finish = () => { if (read.includes(here)) return; read.push(here); try { sessionStorage.setItem(KEY, JSON.stringify(read)); } catch { /* storage is off */ } };

  const next = links.find(a => !done.has(a.getAttribute('href'))) || (ask ? null : links[0]);
  const say = what => { for (const x of [...links, ask]) if (x) x.hidden = x !== what; };
  bar.prepend(row);

  if (ask) {
    /* a section leads to its first page that is still unread; one that has been read through is left out. Of the reader's own section only the next unread page is shown, by its own name */
    const items = [...root.querySelectorAll('li')], left = items.filter(li => {
      const page = JSON.parse(li.dataset.pages).filter(p => !done.has(p.path)), a = li.querySelector('a');
      const to = 'own' in li.dataset && next ? page.find(p => p.path === next.getAttribute('href')) : page[0];
      if (!to) return false;
      a.href = to.path;
      if ('own' in li.dataset) { const b = li.querySelector('b'), s = li.querySelector('small'); s.textContent = next ? next.querySelector('small').textContent : li.dataset.own; b.textContent = to.name; }
      return true;
    });
    if (left.length) for (const li of items) if (!left.includes(li)) li.remove();
    root.querySelectorAll('.nxp-g').forEach(g => { if (!g.querySelector('li')) g.remove(); });
    (document.querySelector('main.pk-m') || document.body).append(root);
    const pop = RK.pop(root);
    guide(root.querySelector('.nxp-f'));
    root.getBoundingClientRect(); /* drawn once below the screen, so that it slides up the first time too */
    ask.addEventListener('click', () => pop.open(ask));
    /* back from the next page: the drawer is closed */
    addEventListener('pagehide', () => pop.close());
  }

  /* "Tell our AI what you need": /api/guide has Claude name the page that fits (worker/index.ts). Its answer is one of our own pages or none */
  function guide(form) {
    const W = JSON.parse(form.dataset.words), field = form.elements.text, out = form.querySelector('.nxp-r'); let busy = false;
    const line = (tag, text) => { const e = document.createElement(tag); e.textContent = text; return e; };
    form.addEventListener('submit', async e => {
      e.preventDefault(); if (busy) return;
      const text = field.value.trim();
      if (text.length < 3) { out.replaceChildren(line('p', W.tooShort)); field.focus(); return; }
      busy = true; form.classList.add('wait'); out.replaceChildren(line('p', W.reading)); field.blur(); /* the keyboard makes room for the answer */
      try {
        const r = await fetch('/api/guide', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }), signal: AbortSignal.timeout(10000) });
        if (r.status === 429) { out.replaceChildren(line('p', W.slow)); return; }
        const j = await r.json();
        if (!r.ok || !j.page) { out.replaceChildren(line('p', W.none)); return; }
        const a = root.querySelector('li a').cloneNode(true); a.href = j.page.path;
        a.querySelector('small').textContent = j.ai ? W.found : W.foundPlain; a.querySelector('b').textContent = j.page.title;
        const s = a.querySelector('span'); s.prepend(s.querySelector('small'));
        out.replaceChildren(...(j.summary ? [line('p', j.summary)] : []), a);
      } catch { out.replaceChildren(line('p', W.none)); } finally { busy = false; form.classList.remove('wait'); }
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
