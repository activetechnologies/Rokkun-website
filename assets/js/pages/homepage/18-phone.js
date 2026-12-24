/* Phones only (640px and below): the parts of the homepage that work differently there. Styles: 13-phone.css.
   Everything moves with transform and opacity, so scrolling never waits for it. */
(() => {
  const phone = matchMedia('(max-width:640px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, ease = 'cubic-bezier(.22,1,.36,1)';

  /* For tech startups: three tiles. The chosen one opens and the tiles after it slide up or down to make room.
     Every tile has its full height all the time and is cut off below its name while closed, so the section keeps one height */
  const tr = document.querySelector('.tr');
  if (tr) {
    const GAP = 8, tiles = [...tr.children], part = tiles.map(s => ({ s, head: s.querySelector('.trn'), body: s.querySelector('.trl'), btn: s.querySelector('button') }));
    let open = 0, heads = [], body = 0, wide = 0;
    const top = k => heads.slice(0, k).reduce((a, h) => a + h + GAP, 0) + (k > open ? body : 0);
    const place = () => tiles.forEach((s, k) => { s.style.setProperty('--y', top(k) + 'px'); s.style.setProperty('--cut', (k === open ? 0 : body) + 'px'); });
    const measure = () => {
      if (!phone.matches) { if (tr.classList.contains('stk')) { tr.classList.remove('stk'); tr.removeAttribute('style'); tiles.forEach(s => s.removeAttribute('style')); } return; }
      wide = innerWidth; open = Math.max(0, tiles.findIndex(s => s.classList.contains('on'))); tr.classList.add('stk');
      heads = part.map(p => p.head.offsetHeight); body = Math.max(...part.map(p => p.body.offsetHeight));
      tiles.forEach((s, k) => s.style.height = heads[k] + body + 'px'); tr.style.height = heads.reduce((a, h) => a + h + GAP, body - GAP) + 'px'; place();
    };
    tiles.forEach((s, k) => s.addEventListener('click', () => {
      if (!phone.matches || k === open) return; open = k;
      part.forEach((p, i) => { p.s.classList.toggle('on', i === k); p.btn.setAttribute('aria-expanded', i === k); }); place();
      /* the chosen tile may end up behind the header: the page follows it */
      const y = tr.getBoundingClientRect().top + top(k), min = 80; if (y < min) scrollBy({ top: y - min, behavior: calm ? 'instant' : 'smooth' });
    }));
    measure(); document.fonts.ready.then(measure); phone.addEventListener('change', measure);
    /* only a new width matters: the browser's address bar changes the height while people scroll */
    addEventListener('resize', () => { if (innerWidth !== wide) measure(); });
    requestAnimationFrame(() => requestAnimationFrame(() => tr.classList.add('ready')));
  }

  /* Entrances. Every headline comes up word by word, then its lead line and link; rows and cards follow as they are reached.
     Each plays once. What follows the scroll itself is in the CSS (animation-timeline), so the browser can run it on its own */
  if (phone.matches && !calm && 'IntersectionObserver' in window) {
    const main = document.querySelector('main'), all = q => [...main.querySelectorAll(q)];
    const words = h => { const out = [], walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType !== 3) { if (c.nodeName !== 'BR') walk(c); return; }
      const f = document.createDocumentFragment();
      c.data.split(/([ \n\t]+)/).forEach(t => { if (!t.trim()) { f.append(t); return; } const o = document.createElement('span'), i = document.createElement('span'); o.className = 'wd'; i.textContent = t; o.append(i); f.append(o); out.push(i); });
      c.replaceWith(f); }); walk(h); return out; };
    const up = (x, delay, y = 28, ms = 800) => x.animate([{ opacity: 0, transform: `translate3d(0,${y}px,0)` }, { opacity: 1, transform: 'none' }], { duration: ms, delay, easing: ease, fill: 'backwards' });
    const word = (x, delay) => x.animate([{ transform: 'translate3d(0,112%,0) rotate(5deg)' }, { transform: 'none' }], { duration: 900, delay, easing: ease, fill: 'backwards' });
    /* the banner, on arrival */
    words(main.querySelector('h1')).forEach((x, i) => word(x, 80 + i * 70)); all('.hx-lead,.hero .btn,.hero .rate').forEach((x, i) => up(x, 520 + i * 110));
    const jobs = new Map(), hide = x => x.classList.add('pre'), show = x => x.classList.remove('pre');
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, n) => { io.unobserve(e.target); jobs.get(e.target)(n); }), { rootMargin: '0px 0px -12% 0px' });
    const add = (x, parts, play) => { if (x.getBoundingClientRect().top < innerHeight) return; parts.forEach(hide); jobs.set(x, n => { parts.forEach(show); play(n); }); io.observe(x); };
    all('section h2').forEach(h => { const s = h.closest('section'), before = s.querySelector('.k'), after = [...s.querySelectorAll('.st-lead,.csh a.lk,.wyh a.lk,.top a.lk,.nxr .btn')], w = words(h);
      add(h, [h, before, ...after], () => { up(before, 0, 16, 600); w.forEach((x, i) => word(x, 60 + i * 55)); after.forEach((x, i) => up(x, 260 + w.length * 30 + i * 100)); }); });
    all('.wall .sg-l,.wall .sg-m,.ent .obl,.wyl li>*,.fx li>*,.cs .pg').forEach(x => add(x, [x], n => up(x, n * 80)));
    /* MOVE: the words of a sheet arrive one after another once the sheet is there */
    all('.mwc>li').forEach(s => { const p = [...s.querySelectorAll('.mwk,h3,.mwt,.mwd li,.mwg')]; add(s, p, () => p.forEach((x, i) => up(x, 60 + i * 55, 36))); });
    all('.inp a').forEach(a => { const p = [a.querySelector('.ina'), a.querySelector('.int')]; add(a, p, n => { p.forEach((x, i) => x.animate([{ opacity: 0, transform: `translate3d(${i ? 40 : -24}px,0,0)` }, { opacity: 1, transform: 'none' }], { duration: 850, delay: n * 90 + i * 70, easing: ease, fill: 'backwards' })); }); });
  }
})();
