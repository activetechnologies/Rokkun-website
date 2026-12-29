/* Rokkun homepage behaviour */
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* who we are: the words fill in, the three facts rise one after another, and the lines of the frame draw in */
  const sec = $('#who'), inked = $$('.s1 i', sec);
  /* one wide gradient lies behind all the words; moving it sends the colour through them. It stays in view at the end */
  let spot = [], wide = 0;
  const lay = () => { const a = $('.a', sec).getBoundingClientRect(); wide = Math.min(a.width, 1152); spot = inked.map(x => { const r = x.getBoundingClientRect(); return r.left - a.left + (r.top - a.top) * .55; }); inked.forEach(x => x.style.backgroundSize = wide * 3.6 + 'px 100%'); };
  let at0 = 0, sway = 0;
  const paint = () => { const at = wide * (1.36 * at0 + sway); inked.forEach((x, i) => x.style.backgroundPosition = -(spot[i] + at) + 'px 0'); };
  const tint = p => { at0 = p; paint(); };
  /* the blue never stands still: while the section is in view it drifts slowly through the words and back (Akshay, 25 Dec 2026) */
  if (!calm) { let on = false; const drift = t => { if (!on) return; sway = .42 * Math.sin(t / 1000 * Math.PI * 2 / 7); paint(); requestAnimationFrame(drift); };
    new IntersectionObserver(es => { const now = es[es.length - 1].isIntersecting; if (now && !on) { on = true; requestAnimationFrame(drift); } else on = now; }).observe(sec); }
  /* phones: nothing holds the page. While the section passes, the blue runs through the words and the figures count up;
     the words and facts themselves rise by CSS (13-phone.css) */
  const small = matchMedia('(max-width:640px)');
  if (small.matches && !calm) {
    const figures = $$('.fc b', sec).map(b => { const n = b.firstChild, to = n.data.trim(); return { b, n, to, end: +to.replace(/,/g, ''), part: (to.split('.')[1] || '').length }; });
    let near = false, tick = 0;
    const run = () => { tick = 0; const H = innerHeight, r = sec.getBoundingClientRect(), row = figures[0].b.closest('ul').getBoundingClientRect().top;
      tint(Math.min(1.15, Math.max(0, (H * .75 - r.top) / (H * .75 + r.height * .5))));
      figures.forEach((f, k) => { const o = Math.min(1, Math.max(0, (H * .98 - row) / (H * .16) - k * .12)), now = o < 1 ? (f.end * (1 - (1 - o) ** 2)).toLocaleString('en-US', { minimumFractionDigits: f.part, maximumFractionDigits: f.part }) : f.to; if (f.n.data !== now) f.n.data = now; }); };
    const fit = () => { lay(); run(); }; fit(); document.fonts.ready.then(fit); let wideNow = innerWidth; addEventListener('resize', () => { if (innerWidth !== wideNow) { wideNow = innerWidth; fit(); } });
    new IntersectionObserver(es => { near = es[es.length - 1].isIntersecting; run(); }).observe(sec);
    addEventListener('scroll', () => { if (near && !tick) tick = requestAnimationFrame(run); }, { passive: true });
    inked.forEach((x, i) => x.style.setProperty('--i', i));
    if (!CSS.supports('animation-timeline:view()') && sec.getBoundingClientRect().top > innerHeight * .8) { sec.classList.add('wait'); new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); sec.classList.remove('wait'); } }, { rootMargin: '0px 0px -30% 0px' }).observe($('.a', sec)); }
  } else if (!calm) {
    const el = $$(':is(.s1,.s2) i', sec), facts = $$('li', sec), soft = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }; sec.classList.add('run');
    lay(); document.fonts.ready.then(() => { lay(); run(); });
    const run = () => { const r = sec.getBoundingClientRect(), H = innerHeight, p = Math.min(1, Math.max(0, (H * .6 - r.top) / (r.height - H * .5)));
      el.forEach((x, i) => { const t = soft((p / .45 * (el.length + 2) - i) / 2); x.style.opacity = (.26 + .74 * t).toFixed(3); x.style.transform = `translateY(${((1 - t) * .18).toFixed(3)}em)`; });
      tint(soft((p - .04) / .86));
      facts.forEach((x, k) => { sec.style.setProperty('--o' + k, soft((p - .36 - k * .07) / .16).toFixed(3)); });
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
      mark();
    };
    const at = now => from < 0 || !start ? 1 : clamp((now - start) / TIME);
    /* the stories share one box, as tall as the longest needs */
    const mark = () => pg.forEach((b, k) => { b.classList.toggle('on', k === open); if (k === open) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    const cfp = $('.cfp', cf), tray = $('.pg', cf);
    /* phones: the names stand above the story, and CSS gives the stories one shared height, so nothing is measured here */
    const flat = () => { cancelAnimationFrame(raf); from = -1; cf.classList.add('pin'); cf.classList.remove('tall'); if (cfp.firstElementChild !== tray) cfp.prepend(tray); se.forEach((s, k) => { [s.el, s.zm, s.pc, s.a, s.b].forEach(x => x.removeAttribute('style')); s.el.classList.toggle('vis', k === open); }); mark(); };
    /* the chosen story slides in from its own side while the open one fades; only position and opacity move */
    const slide = k => {
      const old = se[open], s = se[k], dir = k > open ? 1 : -1, ease = 'cubic-bezier(.22,1,.36,1)'; open = k; mark();
      se.forEach(x => { x.el.classList.toggle('vis', x === s); x.el.classList.toggle('old', x === old && !calm); });
      if (calm) { s.el.classList.add('go'); return; }
      const come = (x, px, d, ms) => x.animate([{ opacity: 0, transform: `translate3d(${dir * px}px,0,0)` }, { opacity: 1, transform: 'none' }], { duration: ms, delay: d, easing: ease, fill: 'backwards' });
      /* the new picture slides over the open one, which gives way a little; the old words are gone before the new ones arrive */
      const left = [old.a, old.b].map(x => x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'both' }));
      left.push(old.pc.animate([{ transform: 'none' }, { transform: `translate3d(${dir * -18}%,0,0)` }], { duration: 560, easing: ease, fill: 'both' }));
      s.pc.animate([{ transform: `translate3d(${dir * 100}%,0,0)` }, { transform: 'none' }], { duration: 560, easing: ease }).onfinish = () => { if (se[open] !== old) old.el.classList.remove('old'); left.forEach(a => a.cancel()); };
      come(s.a, 28, 130, 520); come(s.b, 28, 190, 520);
      setTimeout(() => s.el.classList.add('go'), 180);
    };
    const measure = () => {
      if (small.matches) return flat(); if (cfp.lastElementChild !== tray) cfp.append(tray);
      const w = cf.clientWidth, vh = innerHeight, tall = innerWidth <= 980;
      cf.classList.add('pin'); cf.classList.toggle('tall', tall); put('--fh', 'auto');
      const words = Math.max(...se.map(s => s.a.offsetHeight + s.b.offsetHeight + (parseFloat(getComputedStyle(s.b).marginTop) || 0) + (tall ? 0 : parseFloat(getComputedStyle(s.a.parentNode).rowGap) || 0)));
      /* the section fits one screen: the picture takes the height that the headline, the words, the choices and the space around them
         leave. It never gets too small to read, so on a very short window the section runs on */
      put('--fh', '0px'); const rest = cf.closest('section').offsetHeight;
      if (tall) { const p = Math.round(Math.max(240, Math.min(w * .74, vh - rest - words))); put('--ry', p + 'px'); put('--fh', Math.ceil(p + words) + 'px'); }
      else put('--fh', Math.ceil(Math.max(words, 288, Math.min(540, vh - rest))) + 'px');
      W = se[open].pc.offsetWidth; draw(at(performance.now()));
    };
    const step = now => { const p = at(now); draw(p); raf = p < 1 ? requestAnimationFrame(step) : 0; };
    pg.forEach((b, k) => b.addEventListener('click', () => {
      if (k === open) return; if (small.matches) return slide(k); cancelAnimationFrame(raf); from = open; open = k;
      if (calm) { se[k].el.classList.add('go'); draw(1); return; }
      start = performance.now(); raf = requestAnimationFrame(step);
    }));
    new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); se[0].el.classList.add('go'); } }, { threshold: .4 }).observe(se[0].pc);
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(measure, 120); });
    measure(); document.fonts.ready.then(measure);
  }

  /* clients: on tablet and phone the two rows of logos move; the button stops and starts them */
  const wall = $('.wall'), wp = $('.wp', wall); wp.hidden = calm;
  { const logos = $$('.sg-c svg', wall), half = logos.length / 2; $$('.sg-r', wall).forEach((row, k) => { const set = logos.slice(k * half, (k + 1) * half); set.forEach((x, i) => { const s = document.createElement('span'), c = x.cloneNode(true); c.removeAttribute('style'); s.style.setProperty('--i', k ? i : set.length - i); s.append(c); row.append(s); }); }); }
  wp.onclick = () => { const off = wall.classList.toggle('still'); wp.classList.toggle('off', off); wp.setAttribute('aria-label', off ? 'Play the logos' : 'Pause the logos'); };

  /* things rise once as they come in; everything is visible without this */
  if (!calm && !small.matches) { /* phones have their own entrances: 18-phone.js */
    const rise = (e, d, y = 36) => e.animate([{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }], { duration: 850, delay: d, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => { const t = e.target; io.unobserve(t); rise(t, i * 90); }), { threshold: .12 });
    $$('.B .top h2, .mh h2, .fx b, .fx em').forEach(e => e.getBoundingClientRect().top > innerHeight && io.observe(e));
    $$('.B h1 span, .hrow > *').forEach((e, i) => rise(e, i * 120, 40));
  }

  /* a link to a section lands on it, now that the sections above have their full height */
  const goal = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (goal) { const land = () => goal.scrollIntoView({ behavior: 'instant' }); land(); addEventListener('load', () => requestAnimationFrame(land), { once: true }); }
}
