/* The homepage on a phone held sideways: what CSS alone cannot do. Sideways.tsx fetches this file the first time the phone is held that way, never on another screen.
   Styles: st-sideways-home.css. What it adds to the page (.now, .near, inert, the scenes) it takes away again when the phone is turned upright. */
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

  /* Why Rokkun: a scene for each reason. w: when a part starts, in milliseconds */
  const part = (tag, cls, at, w = 0, more = '') => `<${tag} class="${cls}" ${at} style="--w:${w};${more}"/>`, box = (x, y, w = 20, h = w) => `x="${x}" y="${y}" width="${w}" height="${h}"`;
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const scenes = [
    /* R&D: five prototypes stand above the project; the one that works drops into its place */
    () => each(5, i => part('rect', i === 3 ? 'b v-in' : 'c v-in', box(36 + i * 32, 40, 28), i * 90, i === 3 ? 'opacity:.4' : '')) + part('path', 'ds', 'd="M146 76V140"')
      + each(12, i => i === 3 ? '' : part('rect', i % 5 === 1 ? 'b v-in' : 'c v-in', box(36 + (i % 6) * 32, i < 6 ? 144 : 176, 28), 250 + i * 45))
      + part('rect', 'a v-drop', box(132, 144, 28), 1100, '--fx:0px;--fy:-104px') + part('rect', 'y v-in', box(142, 154, 8), 2100),
    /* a systems discipline: every one of your own cases is tested; the one that fails is seen and put right */
    () => each(40, i => { const x = i % 8, y = i / 8 | 0; return part('rect', 'c', box(28 + x * 26, 52 + y * 26)) + part('rect', 'a v-in', box(28 + x * 26, 52 + y * 26), 200 + (x + y) * 110) + (i === 21 ? part('rect', 'y v-in', box(28 + x * 26, 52 + y * 26), 700) + part('rect', 'a v-in', box(28 + x * 26, 52 + y * 26), 2100) : ''); }) + part('path', 'tk v-draw', 'pathLength="1" d="M163 114l4 4 7-8"', 2500),
    /* velocity: lines are written fast; then a review passes over every one of them */
    () => each(6, i => part('rect', i % 3 === 1 ? 'b v-wide' : 'c v-wide', box(32 + (i % 3 ? 16 : 0), 42 + i * 26, [120, 96, 132, 146, 84, 118][i], 10), i * 110) + part('path', 'ln v-draw', `pathLength="1" d="M206 ${47 + i * 26}l5 5 9-10"`, 1050 + i * 190))
      + part('rect', 'a v-scan', box(24, 186, 204, 2), 900),
    /* enterprise-ready: releases inside your own frame; the newest goes back one step */
    () => part('rect', 'ds', box(20, 36, 220, 160)) + part('path', 'ln v-draw', 'pathLength="1" d="M44 124H216"', 100) + each(4, i => part('rect', 'c v-in', box(36 + i * 52, 108, 32), 250 + i * 160))
      + part('path', 'ds v-in', 'd="M208 96C202 60 162 60 156 88"', 1900) + part('rect', 'a v-back', box(140, 108, 32), 700) + part('rect', 'y v-in', box(152, 120, 8), 2900),
  ];
  const why = $('.wyl'), cards = [...why.children], tab = why.tabIndex;
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('play'); }), { threshold: .75 });
  const draw = on => {
    cards.forEach((c, i) => {
      const old = c.querySelector('.sws');
      if (on && !old) { const d = document.createElement('div'); d.className = 'sws'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = `<svg viewBox="0 0 260 232" preserveAspectRatio="xMidYMid meet">${scenes[i]()}</svg>`; c.append(d); seen.observe(c); }
      if (!on && old) { old.remove(); seen.unobserve(c); c.classList.remove('play'); }
    });
    why.scrollLeft = 0; why.tabIndex = on ? 0 : tab;
  };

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
    draw(low.matches); label(low.matches);
    if (low.matches) { show(Math.max(0, names.findIndex(t => t.getAttribute('aria-current') === 'true'))); soon(); return; }
    html.style.backgroundColor = ''; sheets.forEach(s => { s.inert = false; });
  };
  low.addEventListener('change', turn); turn();
})();
