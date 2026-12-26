/* The homepage on a phone held sideways: what CSS alone cannot do. Sideways.tsx fetches this file the first time the phone is held that way, never on another screen.
   Styles: st-sideways-home.css. What it adds to the page (.now, .near, .pick, inert, the names) it takes away again when the phone is turned upright. */
(() => {
  const low = matchMedia('(min-width:641px) and (max-width:980px) and (max-height:500px) and (hover:none)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, ease = 'cubic-bezier(.22,1,.36,1)';
  const main = document.querySelector('main'), $ = q => main.querySelector(q), $$ = q => [...main.querySelectorAll(q)];

  /* For enterprises: four sheets beside each other. A tap on a letter, or a swipe, opens another one */
  const ent = $('.ent'), sheets = $$('.ent .mwc>li'), names = $$('.ent .mwn button');
  let open = 0, last = 0;
  const show = k => {
    open = k; last = performance.now();
    names.forEach((t, i) => { t.setAttribute('aria-current', i === k); t.classList.toggle('near', i > 0 && i <= k); });
    sheets.forEach((s, i) => { s.classList.toggle('now', i === k); s.classList.toggle('near', i > 0 && i <= k); s.inert = i !== k; });
  };
  const label = on => sheets.forEach((s, i) => s.toggleAttribute('data-name', on) && (s.dataset.name = [...names[i].childNodes].filter(n => n.nodeName !== 'I').map(n => n.textContent).join('')));
  names.forEach((t, k) => t.addEventListener('click', () => { if (low.matches && k !== open) show(k); }));
  /* the upright page has a swipe of its own on the same card, which presses the next name: never two steps for one swipe */
  RK.swipe(ent.querySelector('.mst'), { move() {}, end: step => { if (low.matches && step && performance.now() - last > 80 && sheets[open + step]) show(open + step); } });

  /* For tech startups: the chosen sheet trades places with the large one. The page stays where it is */
  const team = $('.tr'), tiles = [...team.children];
  const trade = x => {
    const big = team.querySelector('.on'); if (x === big) return;
    const place = x.classList.contains('a') ? 'a' : 'b';
    tiles.forEach(t => t.classList.remove('out')); big.classList.remove('on'); big.classList.add(place, 'out'); x.classList.remove(place); x.classList.add('on');
    tiles.forEach(t => t.querySelector('button').setAttribute('aria-expanded', t === x));
  };
  team.addEventListener('click', e => { if (!low.matches || e.target.closest('a')) return; const x = e.target.closest('.trt'); if (x) { e.stopPropagation(); trade(x); } }, true);
  RK.swipe(team, { move() {}, end: step => { const to = tiles[tiles.findIndex(t => t.classList.contains('on')) + step]; if (low.matches && step && to) trade(to); } });

  /* Why Rokkun: a tap on a point, or a swipe, slides the blue shape to it and brings its sentence */
  const why = $('.wyl'), points = [...why.children], heads = points.map(p => p.querySelector('h3 span'));
  const pick = k => { why.style.setProperty('--k', k); points.forEach((p, i) => { p.classList.toggle('pick', i === k); heads[i].setAttribute('aria-pressed', i === k); }); };
  const choose = on => {
    why.scrollLeft = 0;
    if (on) { heads.forEach(h => { h.setAttribute('role', 'button'); h.tabIndex = 0; }); pick(Math.max(0, points.findIndex(p => p.matches('.pick')))); return; }
    why.style.removeProperty('--k'); points.forEach(p => p.classList.remove('pick')); heads.forEach(h => ['role', 'tabindex', 'aria-pressed'].forEach(a => h.removeAttribute(a)));
  };
  heads.forEach((h, k) => {
    h.addEventListener('click', () => { if (low.matches) pick(k); });
    h.addEventListener('keydown', e => { if (low.matches && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(k); } });
  });
  RK.swipe(why, { move() {}, end: step => { const to = points.findIndex(p => p.matches('.pick')) + step; if (low.matches && step && points[to]) pick(to); } });

  /* headlines come up word by word, as on the upright page (18-phone.js does it when the page was opened upright) */
  if (!calm && low.matches && !main.querySelector('.wd')) {
    const words = n => [...n.childNodes].flatMap(c => {
      if (c.nodeType !== 3) return c.nodeName === 'BR' ? [] : words(c);
      const f = document.createDocumentFragment(), out = [];
      c.data.split(/([ \n\t]+)/).forEach(t => { if (!t.trim()) { f.append(t); return; } const o = document.createElement('span'), i = document.createElement('span'); o.className = 'wd'; i.textContent = t; o.append(i); f.append(o); out.push(i); });
      c.replaceWith(f); return out;
    });
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.querySelectorAll('.wd>span').forEach((x, i) => x.animate([{ transform: 'translate3d(0,112%,0) rotate(5deg)' }, { transform: 'none' }], { duration: 900, delay: 60 + i * 55, easing: ease, fill: 'backwards' })); }), { rootMargin: '0px 0px -8% 0px' });
    $$('section h2').forEach(h => { if (h.getBoundingClientRect().top > innerHeight) { words(h); io.observe(h); } });
  }

  /* the footer's groups open and close */
  document.querySelectorAll('footer.fz .rf-h').forEach(h => h.addEventListener('click', () => {
    if (low.matches) h.querySelector('.rf-b').setAttribute('aria-expanded', h.parentElement.classList.toggle('open'));
  }));

  /* the header draws itself in a shadow root: a slimmer one, clear of the camera */
  let tries = 0;
  const header = () => {
    const root = document.getElementById('rk-hd').shadowRoot;
    if (!root || !root.querySelector('.hd')) { if (tries++ < 120) requestAnimationFrame(header); return; }
    const s = document.createElement('style');
    s.textContent = `@media ${low.media}{:host{--hd:52px}.hi.hi.hi{padding-inline:var(--side,40px)}.logo.logo svg{width:124px}.mb.mb{width:40px;height:40px}}`; root.append(s);
  };
  header();

  /* Chrome on an iPhone starts the page beside the camera and leaves a strip in the page's own colour: it takes the colour of the section in view */
  const html = document.documentElement, solid = /rgb\((\d+), (\d+), (\d+)\)/;
  let due = 0;
  const edge = () => {
    due = 0; if (!low.matches) return;
    for (let e = document.elementFromPoint(2, innerHeight / 2); e && e !== html; e = e.parentElement) {
      const s = getComputedStyle(e), c = s.backgroundColor, g = /^linear/.test(s.backgroundImage) && s.backgroundImage.match(solid);
      if (/^rgb\(/.test(c) || g) { html.style.backgroundColor = /^rgb\(/.test(c) ? c : g[0]; return; }
    }
  };
  const soon = () => { due ||= requestAnimationFrame(edge); };
  addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon);

  const turn = () => {
    choose(low.matches); label(low.matches);
    if (low.matches) { show(Math.max(0, names.findIndex(t => t.getAttribute('aria-current') === 'true'))); soon(); return; }
    html.style.backgroundColor = ''; sheets.forEach(s => { s.inert = false; });
  };
  low.addEventListener('change', turn); turn();
})();
