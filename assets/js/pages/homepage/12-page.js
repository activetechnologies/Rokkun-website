/* Rokkun homepage behaviour */
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* who we are: the words fill in, the three facts rise one after another, and the lines of the frame draw in */
  const sec = $('#who'), inked = $$('.s1 i', sec);
  /* one wide gradient lies behind all the words; moving it sends the colour through them. It stays in view at the end */
  let spot = [], wide = 0;
  const lay = () => { const a = $('.a', sec).getBoundingClientRect(); wide = Math.min(a.width, 1152); spot = inked.map(x => { const r = x.getBoundingClientRect(); return r.left - a.left + (r.top - a.top) * .55; }); inked.forEach(x => x.style.backgroundSize = wide * 3.6 + 'px 100%'); };
  const tint = p => { const at = wide * 1.36 * p; inked.forEach((x, i) => x.style.backgroundPosition = -(spot[i] + at) + 'px 0'); };
  if (!calm) {
    const el = $$(':is(.s1,.s2) i', sec), facts = $$('li', sec), soft = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }; sec.classList.add('run');
    lay(); document.fonts.ready.then(() => { lay(); run(); });
    const run = () => { const r = sec.getBoundingClientRect(), H = innerHeight, p = Math.min(1, Math.max(0, (H * .6 - r.top) / (r.height - H * .5)));
      el.forEach((x, i) => { const t = soft((p / .45 * (el.length + 2) - i) / 2); x.style.opacity = (.26 + .74 * t).toFixed(3); x.style.transform = `translateY(${((1 - t) * .18).toFixed(3)}em)`; });
      tint(soft((p - .04) / .86));
      facts.forEach((x, k) => { sec.style.setProperty('--o' + k, soft((p - .36 - k * .07) / .16).toFixed(3)); });
      sec.style.setProperty('--r', soft((p - .1) / .8).toFixed(4)); };
    addEventListener('scroll', run, { passive: true }); addEventListener('resize', () => { lay(); run(); }); run();
  } else { const still = () => { lay(); tint(1); }; still(); document.fonts.ready.then(still); addEventListener('resize', still); }

  /* case studies: the scene stays in place while the page scrolls. The next screen sweeps in over the last one, its story takes over, then the result tile arrives.
     The page scrolls natively; only transform, clip-path and opacity change, and the movement eases towards the scroll position so a mouse wheel looks smooth too.
     With reduced motion, or on a very short window, the three stories stay in the page as they are */
  if ($('.cfm') && !calm) {
    const cf = $('.cfm'), pin = $('.cfp', cf), pg = $$('.pg button', cf), HOLD = .5, END = 2 + HOLD;
    const se = $$('.se', cf).map(el => ({ el, tx: $('.tx', el), pc: $('.pc', el), zm: $('.zm', el), a: $('.tx', el).children[0], b: $('.tl', el) }));
    const lerp = (a, b, e) => a + (b - a) * e, clamp = v => Math.min(1, Math.max(0, v)), io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, out = x => 1 - Math.pow(1 - x, 3);
    let W, tall, top, len, cur = -1, raf = 0, last = 0, on = false, lastW = 0;
    const put = (n, v) => cf.style.setProperty(n, v);
    const measure = () => {
      const w = cf.clientWidth, vh = innerHeight, hd = 72, wide = innerWidth > 980;
      if (on && !wide && w === lastW) return; lastW = w;   /* a phone's address bar must not move the scene */
      cf.classList.remove('pin', 'tall'); cf.style.height = ''; on = false; se.forEach(s => [s.pc, s.zm, s.a, s.b].forEach(x => x.style.cssText = ''));
      if (vh < 560) return;
      cf.classList.add('pin'); tall = !wide; cf.classList.toggle('tall', tall); on = true;
      const foot = $('.pg', cf).offsetHeight; let H = Math.round(Math.min(wide ? 540 : 900, vh - hd - foot - (wide ? 56 : 28)));
      if (tall) {
        const t = Math.max(...se.map(s => s.a.offsetHeight + s.b.offsetHeight + parseFloat(getComputedStyle(s.b).marginTop))), p = Math.min(H - t, Math.round(w * (w > 500 ? .74 : 1.02)));
        if (p < 210) { cf.classList.remove('pin', 'tall'); on = false; return; }
        H = Math.ceil(p + t); put('--ry', p + 'px');
      }
      put('--fh', H + 'px'); W = se[0].pc.offsetWidth; top = Math.round(hd + (vh - hd - H - foot) / 2); put('--top', top + 'px');
      len = vh * (tall ? .7 : .8); cf.style.height = Math.round(pin.offsetHeight + END * len) + 'px'; cur = -1; tick();
    };
    const target = () => Math.min(END, Math.max(0, (top - cf.getBoundingClientRect().top) / len));
    const draw = t => {
      const fl = [];
      se.forEach((s, k) => {
        const u = t - k, vis = u < 1 && (!k || u > HOLD - 1); s.el.classList.toggle('vis', vis); if (!vis) return;
        /* come: this screen sweeping in, 0 to 1. go: the next one sweeping over it */
        const come = k ? clamp((u + 1 - HOLD) / (1 - HOLD)) : 1, go = k < 2 ? clamp((u - HOLD) / (1 - HOLD)) : 0, w = io(come);
        s.zm.style.transform = `translate3d(${(1 - w) * W * .22 - io(go) * W * .12}px,0,0)`;
        s.pc.style.clipPath = `inset(0 0 0 ${((1 - w) * 100).toFixed(3)}%)`;
        const ia = out(clamp((come - .34) / .42)), ib = out(clamp((come - .44) / .46)), oa = clamp(go / .36), ob = clamp(go / .36);
        s.a.style.opacity = ia * (1 - oa); s.a.style.transform = `translate3d(0,${(1 - ia) * 36 - oa * 28}px,0)`;
        s.b.style.opacity = clamp(ib * 1.6) * (1 - ob); s.b.style.transform = `translate3d(0,${(1 - ib) * 20}px,0)`;
        s.a.style.visibility = s.b.style.visibility = come <= .34 || go >= .37 ? 'hidden' : '';
        if (k && come > .3) s.el.classList.add('go');
        fl[k] = [1 - w, io(go)];
      });
      pg.forEach((b, k) => { const f = fl[k] || [1, 0]; b.firstElementChild.style.clipPath = `inset(0 ${(f[0] * 100).toFixed(2)}% 0 ${(f[1] * 100).toFixed(2)}%)`; const a = Math.min(2, Math.floor(t + .25)) === k; b.classList.toggle('on', a); a ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    };
    new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); se[0].el.classList.add('go'); } }, { threshold: .4 }).observe(se[0].pc);
    const tick = now => {
      raf = 0; if (!on) return; const g = target(), dt = Math.min(50, (now || 0) - last || 16); last = now || 0;
      cur = cur < 0 ? g : lerp(cur, g, 1 - Math.exp(-dt / 90)); if (Math.abs(g - cur) < .0006) cur = g; draw(cur);
      if (cur !== g) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (on && !raf) { last = performance.now() - 16; raf = requestAnimationFrame(tick); } };
    addEventListener('scroll', wake, { passive: true });
    pg.forEach((b, k) => b.addEventListener('click', () => scrollTo({ top: scrollY + cf.getBoundingClientRect().top - top + (k + (k ? .2 : .05)) * len, behavior: 'smooth' })));
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(measure, 120); });
    measure(); document.fonts && document.fonts.ready.then(() => { lastW = 0; measure(); });
  }

  /* clients: on tablet and phone the two rows of logos move; the button stops and starts them */
  const wall = $('.wall'), wp = $('.wp', wall); wp.hidden = calm;
  { const logos = $$('.sg-c svg', wall), half = logos.length / 2; $$('.sg-r', wall).forEach((row, k) => { const set = logos.slice(k * half, (k + 1) * half); [...set, ...set].forEach(x => { const s = document.createElement('span'), c = x.cloneNode(true); c.removeAttribute('style'); s.append(c); row.append(s); }); }); }
  wp.onclick = () => { const off = wall.classList.toggle('still'); wp.classList.toggle('off', off); wp.setAttribute('aria-label', off ? 'Play the logos' : 'Pause the logos'); };

  /* things rise once as they come in; everything is visible without this */
  if (!calm) {
    const rise = (e, d, y = 36) => e.animate([{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }], { duration: 850, delay: d, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => { const t = e.target; io.unobserve(t); rise(t, i * 90); }), { threshold: .12 });
    $$('.B .top h2, .mh h2, .fx b, .fx em').forEach(e => e.getBoundingClientRect().top > innerHeight && io.observe(e));
    $$('.B h1 span, .hrow > *').forEach((e, i) => rise(e, i * 120, 40));
  }

  /* a link to a section lands on it, now that the sections above have their full height */
  const goal = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (goal) { const land = () => goal.scrollIntoView({ behavior: 'instant' }); land(); addEventListener('load', () => requestAnimationFrame(land), { once: true }); }
}
