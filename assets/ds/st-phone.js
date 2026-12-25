/* The MOVE pages on phones and upright tablets (980px and below). Markup: src/components/phone/kit.tsx. Styles: st-phone.css.
   Only position, opacity and clipping move, so scrolling never waits. A choice never changes the height of the page; a row that opens
   lets everything below it glide. What follows the finger is in the CSS (animation-timeline). */
(() => {
  const main = document.querySelector('main.pk-m'); if (!main) return;
  const all = (q, c = main) => [...c.querySelectorAll(q)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches, ease = 'cubic-bezier(.22,1,.36,1)';
  const arrive = (x, delay, from = 'translate3d(0,28px,0)', ms = 800) => x.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], { duration: ms, delay, easing: ease, fill: 'backwards' });

  /* one card, one choice at a time */
  const decks = new Map();
  all('[data-deck]').forEach(d => {
    const own = q => all(q, d).filter(x => x.closest('[data-deck]') === d);
    const tabs = own('.pk-t'), row = tabs[0].parentElement, panels = own('.pk-p'), next = own('.pk-nx')[0], names = next && JSON.parse(next.dataset.names), end = next && next.dataset.last && JSON.parse(next.dataset.last);
    let now = 0;
    const show = (k, move = !calm) => {
      const old = panels[now], el = panels[k], dir = k > now ? 1 : -1, last = k === tabs.length - 1; now = k;
      d.style.setProperty('--k', k); d.dataset.step = k;
      tabs.forEach((t, i) => { t.setAttribute('aria-current', i === k); t.classList.toggle('done', i < k); });
      if (row.scrollWidth > row.clientWidth) { const t = tabs[k]; row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: move ? 'smooth' : 'instant' }); }
      if (next) { const [a, b] = next.children; a.textContent = last ? (end ? '' : next.dataset.back) : next.dataset.next; b.textContent = last ? (end ? end.label : names[0]) : names[k + 1]; next.classList.toggle('back', last && !end); }
      if (old === el) return;
      panels.forEach(p => { p.classList.toggle('on', p === el); p.classList.remove('old'); });
      if (!move) return;
      old.classList.add('old');
      const out = old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'both' });
      out.onfinish = () => { old.classList.remove('old'); out.cancel(); };
      const parts = all('.in', el).filter(x => x.closest('.pk-p') === el);
      (parts.length ? parts : [...el.children]).forEach((x, i) => arrive(x, 70 + Math.min(i, 9) * 40, `translate3d(${dir * 28}px,0,0)`, 560));
    };
    tabs.forEach((t, k) => t.addEventListener('click', () => { if (k !== now) show(k); }));
    if (next) next.addEventListener('click', () => {
      if (now < tabs.length - 1 || !end) return show((now + 1) % tabs.length);
      if (end.href[0] === '#') document.querySelector(end.href)?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' }); else location.href = end.href;
    });
    decks.set(d, show);
    /* a finger on the card goes to the next or the previous choice: the words follow it, and so does the line over the choices. A card inside a card stays with its taps */
    if (tabs.length < 2 || d.parentElement.closest('[data-deck]')) return;
    let held = null;
    RK.swipe(d, {
      move: dx => {
        held ||= panels[now]; d.classList.add('drag');
        const stuck = (dx > 0 && !now) || (dx < 0 && now === tabs.length - 1), by = stuck ? dx * .2 : dx;
        held.style.setProperty('--dx', by + 'px'); if (!calm) d.style.setProperty('--k', now - (stuck ? 0 : Math.max(-1, Math.min(1, dx / d.offsetWidth))));
      },
      end: step => {
        const el = held, to = now + step; held = null; d.classList.remove('drag'); d.style.setProperty('--k', now); if (!el) return;
        const by = el.style.getPropertyValue('--dx'); el.style.removeProperty('--dx');
        const go = step && tabs[to];
        if (!calm) [...el.children].forEach(x => x.animate([{ transform: `translate3d(${by},0,0)` }, { transform: go ? `translate3d(${-step * 60 + parseFloat(by)}px,0,0)` : 'none' }], { duration: go ? 140 : 320, easing: ease }));
        if (go) show(to);
      },
    });
  });

  /* sheets on top of each other: the stack keeps one height, the sheets after the open one slide */
  const sheets = all('[data-sheets]').map(box => {
    const list = [...box.children], head = list.map(s => s.querySelector('.pk-sn')), body = list.map(s => s.querySelector('.pk-sb')), btn = head.map(h => h.firstElementChild);
    let open = 0, hs = [], tall = 0, wide = 0;
    const top = k => hs.slice(0, k).reduce((a, h) => a + h, 0) + (k > open ? tall : 0);
    const place = () => list.forEach((s, k) => s.style.setProperty('--y', top(k) + 'px'));
    const measure = () => {
      wide = innerWidth; body.forEach(b => { b.style.minHeight = ''; }); hs = head.map(h => h.offsetHeight); tall = Math.max(...body.map(b => b.offsetHeight));
      body.forEach(b => { b.style.minHeight = tall + 'px'; }); box.style.height = hs.reduce((a, h) => a + h, tall) + 'px';
      list.forEach((s, k) => { s.style.height = hs[k] + tall + (k < list.length - 1 ? 120 : 0) + 'px'; }); place();
    };
    const choose = (k, follow = true) => {
      if (k === open) return; open = k;
      list.forEach((s, i) => { s.classList.toggle('on', i === k); btn[i].setAttribute('aria-expanded', i === k); }); place();
      const y = box.getBoundingClientRect().top + top(k); if (follow && y < 80) scrollBy({ top: y - 80, behavior: calm ? 'instant' : 'smooth' });
    };
    list.forEach((s, k) => s.addEventListener('click', () => choose(k)));
    box.classList.add('set'); measure(); document.fonts.ready.then(measure); addEventListener('load', measure);
    addEventListener('resize', () => { if (innerWidth !== wide) measure(); }); /* the address bar changes only the height */
    requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('ready')));
    return { btn, choose };
  });

  /* rows that open: one at a time in a list. The tapped row stays under the finger: the new places are set at once, and everything around it glides there from where it stood */
  const around = x => { const out = []; for (let e = x; e && e !== document.body; e = e.parentElement) for (const s of e.parentElement.children) if (s !== e && s.getClientRects().length && !/fixed|sticky/.test(getComputedStyle(s).position)) out.push(s); return out; }; /* never the header or the chapter bar: they stand still on the screen */
  all('[data-rows]').forEach(list => {
    const rows = [...list.children].map(row => ({ row, b: row.querySelector('h3>button'), box: row.querySelector('.pk-ra') }));
    let settle = () => {};
    rows.forEach(me => me.b.addEventListener('click', () => {
      settle();
      const open = me.b.getAttribute('aria-expanded') !== 'true', shut = rows.filter(r => r.b.getAttribute('aria-expanded') === 'true');
      const things = [...rows.map(r => r.row), ...around(list)], was = things.map(x => x.getBoundingClientRect().top);
      const set = (r, on) => { r.b.setAttribute('aria-expanded', on); r.row.classList.toggle('open', on); };
      shut.forEach(r => { set(r, false); if (calm) r.box.hidden = true; else r.box.classList.add('bye'); });
      if (open) { set(me, true); me.box.hidden = false; }
      const at = was[rows.indexOf(me)], by = me.row.getBoundingClientRect().top - Math.max(at, open ? 80 : at); if (Math.abs(by) > .5) scrollBy({ top: by, behavior: 'instant' });
      if (calm) return;
      const o = { duration: open ? 520 : 380, easing: ease }, runs = [];
      things.forEach((x, k) => { const z = x.getBoundingClientRect(), by = was[k] - z.top; if (Math.abs(by) > .5 && Math.min(z.top, was[k]) < innerHeight && Math.max(z.top, was[k]) + z.height > 0) runs.push(x.animate([{ transform: `translate3d(0,${by}px,0)` }, { transform: 'translate3d(0,0,0)' }], o)); });
      const veil = [{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }, { clipPath: 'inset(0 0 0 0)', opacity: 1 }];
      if (open) runs.push(me.box.animate(veil, o));
      shut.forEach(r => runs.push(r.box.animate([...veil].reverse(), { ...o, fill: 'forwards' })));
      const done = settle = () => { if (settle !== done) return; settle = () => {}; shut.forEach(r => { r.box.hidden = true; r.box.classList.remove('bye'); }); runs.forEach(a => a.cancel()); };
      runs[runs.length - 1].onfinish = done;
    }));
  });

  /* links that open the right sheet or step on their way */
  const sheetOf = hash => sheets.forEach(s => s.btn.forEach((b, k) => { if ('#' + b.id === hash) s.choose(k, false); }));
  main.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    if (a.dataset.stepTo) { const d = document.querySelector(a.hash + ' [data-deck]'); if (d) decks.get(d)(+a.dataset.stepTo, false); }
    sheetOf(a.hash);
  });
  sheetOf(location.hash);

  /* a drawer from the bottom (ds/rk-pop.js). It moves to the end of the page first, so no card can hold or cut it */
  all('[data-drawer]').forEach(b => {
    const box = b.nextElementSibling, pop = RK.pop(box); main.append(box);
    b.addEventListener('click', () => pop.open(b));
    box.addEventListener('click', e => { if (e.target.closest('a[href]')) pop.close(); });
  });

  /* the chapter bar: from the end of the banner to the end of the page */
  all('[data-dock]').forEach(d => {
    const links = [...document.querySelectorAll('.pk-dl a')], parts = links.map(a => document.querySelector(a.hash)), hero = main.querySelector('.pk-hero'), num = d.querySelector('b'), ring = d.querySelector('.pk-dn');
    let due = 0, now = -1, on = false;
    const sync = () => {
      due = 0; const mid = innerHeight * .4, tops = parts.map(x => x.getBoundingClientRect()), k = Math.max(0, tops.findLastIndex(r => r.top < mid));
      const show = hero.getBoundingClientRect().bottom < innerHeight * .5 && scrollY + innerHeight < document.documentElement.scrollHeight - 72 && !(visualViewport?.scale > 1.05); /* aside for the last lines of the footer, and while the page is zoomed */
      if (show !== on) { on = show; d.classList.toggle('on', on); d.inert = !on; }
      ring.style.setProperty('--f', Math.min(1, Math.max(0, (mid - tops[k].top) / tops[k].height)).toFixed(2));
      if (k !== now) { now = k; num.textContent = k + 1; links.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }
    };
    /* a swipe along the bar goes to the next or the previous chapter */
    RK.swipe(d, { move: () => {}, end: step => { const to = parts[now + step]; if (step && to) to.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' }); } });
    const ask = () => { due ||= requestAnimationFrame(sync); };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); window.visualViewport?.addEventListener('resize', ask); sync();
  });

  /* cards to swipe: the browser scrolls, the line under them follows. Arrow keys go card by card */
  all('[data-swipe]').forEach(s => {
    const row = s.firstElementChild, line = s.querySelector('p>i'), n = row.children.length;
    let due = 0;
    const draw = () => { due = 0; const k = row.scrollLeft / Math.max(1, row.scrollWidth - row.clientWidth); line.style.transform = `translate3d(${Math.min(1, Math.max(0, k)) * (n - 1) * 100}%,0,0)`; };
    row.addEventListener('scroll', () => { due ||= requestAnimationFrame(draw); }, { passive: true });
    row.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); row.scrollBy({ left: d * row.children[0].offsetWidth, behavior: calm ? 'instant' : 'smooth' }); } });
  });

  /* signs to tick: the count and the words follow */
  all('[data-signs]').forEach(f => {
    const words = JSON.parse(f.dataset.signs), title = f.querySelector('.pk-sgt'), n = f.querySelector('.pk-sgn');
    f.addEventListener('change', () => {
      const c = f.querySelectorAll('input:checked').length; f.style.setProperty('--c', c); n.textContent = c; title.textContent = words[c];
      if (!calm) { arrive(title, 0, 'translate3d(0,8px,0)', 400); n.animate([{ transform: 'scale(.6)' }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.3,1.6,.5,1)' }); }
    });
  });

  /* two pictures of one screen: the line between them follows the finger or the arrow keys */
  all('[data-compare]').forEach(f => { const r = f.querySelector('input'), set = () => f.style.setProperty('--w', r.value); r.addEventListener('input', set); set(); });

  /* figures and the letters answer a tap: a phone has no hover */
  document.addEventListener('click', e => { const hit = e.target.closest('.pk-fx>li'); all('.pk-fx>li').forEach(x => x.classList.toggle('tap', x === hit)); });

  if (calm || !('IntersectionObserver' in window)) return;

  /* graphics play when they are first seen */
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); e.target.classList.remove('wait'); } }), { rootMargin: '0px 0px -22% 0px' });
  all('.pk-dk,.pk-ox,.pk-sh,.pk-card').forEach(x => { if (x.getBoundingClientRect().top > innerHeight) { x.classList.add('wait'); seen.observe(x); } });
  /* endless movement rests while it is out of view */
  const rest = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('rest', !e.isIntersecting)));
  all('.pk-hero,.pk-ox,.pk:has(.pm-cs)').forEach(x => rest.observe(x));

  /* headlines come up word by word, then the lead line; cards and rows rise as they are reached. Each plays once */
  const words = h => { const out = [], walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType !== 3) return walk(c);
    const f = document.createDocumentFragment();
    c.data.split(/([ \n\t]+)/).forEach(t => { if (!t.trim()) return f.append(t); const o = document.createElement('span'), i = document.createElement('span'); o.className = 'wd'; i.textContent = t; o.append(i); f.append(o); out.push(i); });
    c.replaceWith(f); }); walk(h); return out; };
  const word = (x, delay) => x.animate([{ transform: 'translate3d(0,112%,0) rotate(5deg)' }, { transform: 'none' }], { duration: 900, delay, easing: ease, fill: 'backwards' });
  words(main.querySelector('h1')).forEach((x, i) => word(x, 80 + i * 60));
  all('.pk-hx>:not(h1)').forEach((x, i) => arrive(x, i ? 420 + i * 100 : 0));
  const jobs = new Map(), io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, n) => { io.unobserve(e.target); jobs.get(e.target)(n); }), { rootMargin: '0px 0px -10% 0px' });
  const add = (x, parts, play) => { if (x.getBoundingClientRect().top < innerHeight) return; parts.forEach(p => p.classList.add('pre')); jobs.set(x, n => { parts.forEach(p => p.classList.remove('pre')); play(n); }); io.observe(x); };
  all('.pk-hd').forEach(b => { const h = b.querySelector('h2'), rest2 = [...b.children].filter(x => x !== h), w = words(h); add(h, [h, ...rest2], () => { w.forEach((x, i) => word(x, 60 + i * 45)); rest2.forEach((x, i) => arrive(x, i ? 240 + w.length * 24 + i * 80 : 0, `translate3d(0,${i ? 24 : 14}px,0)`)); }); });
  all('.pk-w>:not(.pk-hd,.pk-sh,.pk-dr,.pk-fx,.pk-ul,.pk-rs,.pk-ink,.pk-qs),.pk-dr>div,.pk-fx>li>*,.pk-w>.pk-ul>li,.pk-qs li,.pk-r').filter(x => !x.closest('.rk-pop,.pk-sh')).forEach(x => add(x, [x], n => arrive(x, n * 70)));

  /* figures count up to their value, which stands in the page from the start */
  all('[data-n]').forEach(x => {
    const to = parseFloat(x.textContent), places = (x.textContent.split('.')[1] || '').length, text = x.textContent; if (x.getBoundingClientRect().top < innerHeight) return;
    x.textContent = (0).toFixed(places);
    const o = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; o.disconnect(); const t0 = performance.now();
      const f = t => { const k = Math.min(1, Math.max(0, (t - t0) / 1300)); x.textContent = k < 1 ? (to * (1 - (1 - k) ** 4)).toFixed(places) : text; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }, { rootMargin: '0px 0px -12% 0px' });
    o.observe(x);
  });
  all('.pk-ink').forEach(p => words(p).forEach((x, i, l) => x.parentElement.style.setProperty('--i', (i / l.length).toFixed(3))));
})();
