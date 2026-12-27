/* The light around the field of our AI (docs/STYLE.md, "Next page"; styles in st-next-ai.css; used by st-next-ai.js).
   The field wakes: two lights leave its left edge, draw the line and meet at the arrow. The AI reads: one light circles the question.
   The answer: the light runs down and the card opens behind it. Without motion only the line around the field is left. */
window.RK = window.RK || {};
RK.nextLight = function (box) {
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), NS = 'http://www.w3.org/2000/svg', EASE = 'cubic-bezier(.22,1,.36,1)';
  const move = (e, frames, o) => { const a = e.animate(frames, { easing: EASE, fill: 'both', ...o }); a.done = a.finished.catch(() => {}); return a; };
  const el = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  const add = (to, cls, path) => { const e = document.createElement('div'); e.className = cls; e.setAttribute('aria-hidden', 'true'); if (path) e.style.offsetPath = `path("${path}")`; to.append(e); return e; };
  const ring = (to, paths) => { const s = el('svg', { class: 'nxp-lr', 'aria-hidden': 'true' }); s.append(...paths.map(d => el('path', { d, pathLength: 1 }))); to.append(s); return s; };
  const out = (e, ms) => move(e, { opacity: [getComputedStyle(e).opacity, 0] }, { duration: calm.matches ? 0 : ms, easing: 'ease-out' }).done.then(() => e.remove());
  const field = box.querySelector('input'), arrow = box.querySelector('button svg'); let awake = null, wide = 0;
  const sleep = () => { const old = awake; awake = null; if (old) for (const e of old) out(e, 260); };
  const wake = () => {
    if (awake) return;
    const w = wide = box.clientWidth, h = box.clientHeight, m = h / 2, paths = [`M1 ${m}V1H${w - 1}V${m}`, `M1 ${m}V${h - 1}H${w - 1}V${m}`];
    const line = ring(box, paths), halo = add(box, 'nxp-lh'), defs = el('defs'), blue = el('linearGradient', { id: 'nxpL', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: w, y2: 0, spreadMethod: 'repeat' });
    blue.append(...[0, .35, .6, .8, 1].map(offset => el('stop', { offset }))); defs.append(blue); line.prepend(defs); awake = [line, halo];
    if (calm.matches) return;
    /* the gradient drifts along the edge while the field is open */
    blue.append(el('animateTransform', { attributeName: 'gradientTransform', type: 'translate', from: '0 0', to: `${w} 0`, dur: '5s', repeatCount: 'indefinite' }));
    const T = 950, easing = 'cubic-bezier(.45,.05,.25,1)';
    for (const p of line.querySelectorAll('path')) { p.style.strokeDasharray = '1 1'; move(p, { strokeDashoffset: [1, 0] }, { duration: T, easing }); }
    for (const d of paths) { const g = add(box, 'nxp-lg', d); awake.push(g); move(g, { offsetDistance: ['0%', '100%'] }, { duration: T, easing }); move(g, { opacity: [0, 1, .9, 0] }, { duration: T - 60, easing: 'linear' }); }
    move(halo, { opacity: [0, .5] }, { duration: 700, delay: T - 250 });
    move(arrow, { transform: ['none', 'translateX(5px)', 'none'] }, { duration: 700, delay: T - 180 });
  };
  field.addEventListener('focus', wake); field.addEventListener('blur', sleep);
  addEventListener('resize', () => { if (awake && box.clientWidth !== wide) { for (const e of awake) e.remove(); awake = null; } }); /* the phone was turned: the plain line stays */
  return {
    /* circles a card until the answer is there; gives back what ends it */
    circle(card) {
      if (calm.matches) return () => {};
      const w = card.clientWidth, h = card.clientHeight, d = `M1 1H${w - 1}V${h - 1}H1Z`, n = 28, line = ring(card, Array(n).fill(d)), glow = add(card, 'nxp-lg', d), lap = { duration: 1700, iterations: Infinity, easing: 'linear' };
      /* the tail: pieces of one line on top of each other, each shorter and deeper than the one before */
      line.querySelectorAll('path').forEach((p, i) => {
        const L = .46 * (1 - i / n), k = (i + 1) / n, [a, b, at] = k < .6 ? ['--l2', '--l3', k / .6] : ['--l1', '--l2', (k - .6) / .4];
        p.style.strokeDasharray = `${L} ${1 - L}`; p.style.strokeOpacity = .06 + .1 * k; p.style.stroke = `color-mix(in srgb,var(${a}) ${Math.round(at * 100)}%,var(${b}))`;
        move(p, { strokeDashoffset: [L, L - 1] }, lap);
      });
      move(glow, { offsetDistance: ['0%', '100%'] }, lap); for (const e of [line, glow]) move(e, { opacity: [0, 1] }, { duration: 300 });
      const drop = move(card.firstChild, { transform: ['translateY(-22px)', 'none'], opacity: [0, 1] }, { duration: 420 }); drop.done.then(() => drop.cancel());
      return () => { for (const e of [line, glow]) out(e, 320); };
    },
    /* from the height that the card had to the one it has now */
    open(card, from) {
      const k = card.firstChild, to = k.offsetHeight, T = 1000; if (calm.matches || to <= from) return;
      const edge = add(k, 'nxp-le'), glow = add(card, 'nxp-ld'), said = k.querySelector('.nxp-q+p');
      const grow = move(k, { height: [`${from}px`, `${to}px`] }, { duration: T }); grow.done.then(() => { grow.cancel(); edge.remove(); glow.remove(); });
      move(edge, { opacity: [0, 1, 1, 0] }, { duration: T, easing: 'linear' }); move(glow, { opacity: [0, 1, .8, 0] }, { duration: T, easing: 'linear' });
      if (said) { said.style.webkitMask = 'linear-gradient(100deg,#000 40%,transparent 60%) 0 0/250% 100%'; const a = move(said, { webkitMaskPosition: ['100% 0', '0% 0'] }, { duration: 1000, delay: 120, easing: 'ease-out' }); a.done.then(() => { a.cancel(); said.style.webkitMask = ''; }); }
      k.querySelectorAll('.nxp-l>*').forEach((e, i) => { const a = move(e, { opacity: [0, 1], transform: ['translateY(12px)', 'none'] }, { duration: 520, delay: 200 + i * 80 }); a.done.then(() => a.cancel()); });
    },
  };
};
