/* Rokkun homepage behaviour */
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* who we are: the words fill in, the three facts rise one after another, and the lines of the frame draw in */
  const sec = $('#who'), inked = $$('.s1 i', sec);
  /* one wide gradient lies behind all the words; moving it sends the colour through them. It stays in view at the end */
  let spot = [], wide = 0;
  const lay = () => { const a = $('.a', sec).getBoundingClientRect(); wide = Math.min(a.width, 1152); spot = inked.map(x => { const r = x.getBoundingClientRect(); return r.left - a.left + (r.top - a.top) * .55; }); inked.forEach(x => x.style.backgroundSize = wide * 3.6 + 'px 100%'); };
  const tint = p => { const at = wide * 1.36 * p; inked.forEach((x, i) => x.style.backgroundPosition = -(spot[i] + at) + 'px 0'); };
  /* phones: the same scene with more movement in it, because the screen is small and the words are close */
  const small = matchMedia('(max-width:640px)'), figures = $$('.fc b', sec).map(b => { const n = b.firstChild, to = n.data.trim(); return { n, to, part: (to.split('.')[1] || '').length }; });
  if (!calm) {
    const el = $$(':is(.s1,.s2) i', sec), facts = $$('li', sec), soft = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }; sec.classList.add('run');
    lay(); document.fonts.ready.then(() => { lay(); run(); });
    const run = () => { const dim = small.matches ? .1 : .26, far = small.matches ? .55 : .18, r = sec.getBoundingClientRect(), H = innerHeight, p = Math.min(1, Math.max(0, (H * .6 - r.top) / (r.height - H * .5)));
      el.forEach((x, i) => { const t = soft((p / .45 * (el.length + 2) - i) / 2); x.style.opacity = (dim + (1 - dim) * t).toFixed(3); x.style.transform = `translate3d(0,${((1 - t) * far).toFixed(3)}em,0)`; });
      tint(soft((p - .04) / .86));
      facts.forEach((x, k) => { const o = soft((p - .36 - k * .07) / .16), f = figures[k]; sec.style.setProperty('--o' + k, o.toFixed(3));
        /* phones: the figure counts up while its row arrives */
        const now = small.matches && o < 1 ? (f.to * o).toFixed(f.part) : f.to; if (f.n.data !== now) f.n.data = now; });
      if (small.matches) sec.style.setProperty('--p', p.toFixed(4));
      sec.style.setProperty('--r', soft((p - .1) / .8).toFixed(4)); };
    addEventListener('scroll', run, { passive: true }); addEventListener('resize', () => { lay(); run(); }); run();
  } else { const still = () => { lay(); tint(1); }; still(); document.fonts.ready.then(still); addEventListener('resize', still); }

  /* case studies: the first story is open; the others open when their name is chosen, never by scrolling.
     The chosen screen sweeps in over the open one, its story takes over, then the result arrives. With reduced motion it simply changes */
  if ($('.cfm')) {
    const cf = $('.cfm'), pg = $$('.pg button', cf), TIME = 1100;
    const se = $$('.se', cf).map(el => ({ el, pc: $('.pc', el), zm: $('.zm', el), a: $('.tx', el).children[0], b: $('.tl', el) }));
    const clamp = v => Math.min(1, Math.max(0, v)), io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, out = x => 1 - Math.pow(1 - x, 3);
    let W = 0, open = 0, from = -1, start = 0, raf = 0;
    const put = (n, v) => cf.style.setProperty(n, v);
    const draw = p => {
      const w = io(p), dir = from < open ? 1 : -1;
      se.forEach((s, k) => {
        const inc = k === open, old = k === from && p < 1; s.el.classList.toggle('vis', inc || old); s.el.style.zIndex = inc ? 2 : 1; if (!inc && !old) return;
        const come = inc ? p : 1, go = inc ? 0 : p, cut = inc ? ((1 - w) * 100).toFixed(3) + '%' : '0';
        s.zm.style.transform = inc ? `translate3d(${dir * (1 - w) * W * .22}px,0,0)` : `translate3d(${-dir * w * W * .12}px,0,0)`;
        s.pc.style.clipPath = dir > 0 ? `inset(0 0 0 ${cut})` : `inset(0 ${cut} 0 0)`;
        const ia = out(clamp((come - .34) / .42)), ib = out(clamp((come - .44) / .46)), gone = clamp(go / .36);
        s.a.style.opacity = ia * (1 - gone); s.a.style.transform = `translate3d(0,${(1 - ia) * 36 - gone * 28}px,0)`;
        s.b.style.opacity = clamp(ib * 1.6) * (1 - gone); s.b.style.transform = `translate3d(0,${(1 - ib) * 20}px,0)`;
        s.a.style.visibility = s.b.style.visibility = come <= .34 || go >= .37 ? 'hidden' : '';
        if (from >= 0 && inc && come > .3) s.el.classList.add('go');
      });
      pg.forEach((b, k) => { b.classList.toggle('on', k === open); if (k === open) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    };
    const at = now => from < 0 || !start ? 1 : clamp((now - start) / TIME);
    /* the stories share one box, as tall as the longest needs */
    const measure = () => {
      const w = cf.clientWidth, vh = innerHeight, tall = innerWidth <= 980;
      cf.classList.add('pin'); cf.classList.toggle('tall', tall); put('--fh', 'auto');
      const words = Math.max(...se.map(s => s.a.offsetHeight + s.b.offsetHeight + (parseFloat(getComputedStyle(s.b).marginTop) || 0)));
      if (tall) { const p = Math.round(Math.max(240, Math.min(w * (w > 500 ? .74 : 1.02), vh - 160 - words))); put('--ry', p + 'px'); put('--fh', Math.ceil(p + words) + 'px'); }
      else put('--fh', Math.ceil(Math.max(words, 460, Math.min(540, vh - 440))) + 'px');
      W = se[open].pc.offsetWidth; draw(at(performance.now()));
    };
    const step = now => { const p = at(now); draw(p); raf = p < 1 ? requestAnimationFrame(step) : 0; };
    pg.forEach((b, k) => b.addEventListener('click', () => {
      if (k === open) return; cancelAnimationFrame(raf); from = open; open = k;
      if (calm) { se[k].el.classList.add('go'); draw(1); return; }
      start = performance.now(); raf = requestAnimationFrame(step);
    }));
    new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); se[0].el.classList.add('go'); } }, { threshold: .4 }).observe(se[0].pc);
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(measure, 120); });
    measure(); document.fonts.ready.then(measure);
  }

  /* clients: on tablet and phone the two rows of logos move; the button stops and starts them */
  const wall = $('.wall'), wp = $('.wp', wall); wp.hidden = calm;
  { const logos = $$('.sg-c svg', wall), half = logos.length / 2; $$('.sg-r', wall).forEach((row, k) => { const set = logos.slice(k * half, (k + 1) * half); [...set, ...set].forEach(x => { const s = document.createElement('span'), c = x.cloneNode(true); c.removeAttribute('style'); s.append(c); row.append(s); }); }); }
  wp.onclick = () => { const off = wall.classList.toggle('still'); wp.classList.toggle('off', off); wp.setAttribute('aria-label', off ? 'Play the logos' : 'Pause the logos'); };

  /* things rise once as they come in; everything is visible without this */
  if (!calm && !small.matches) { /* phones: 18-phone.js */
    const rise = (e, d, y = 36) => e.animate([{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }], { duration: 850, delay: d, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => { const t = e.target; io.unobserve(t); rise(t, i * 90); }), { threshold: .12 });
    $$('.B .top h2, .mh h2, .fx b, .fx em').forEach(e => e.getBoundingClientRect().top > innerHeight && io.observe(e));
    $$('.B h1 span, .hrow > *').forEach((e, i) => rise(e, i * 120, 40));
  }

  /* a link to a section lands on it, now that the sections above have their full height */
  const goal = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (goal) { const land = () => goal.scrollIntoView({ behavior: 'instant' }); land(); addEventListener('load', () => requestAnimationFrame(land), { once: true }); }
}
