/* The phases of an engagement (src/components/shared/Phases.tsx): one open at a time, by a click or the left and right arrow keys. The page
   never moves. The open sample slides in and plays once: figures come in row by row, the loose list sorts itself into a ranking, bars grow.
   A link with data-ph="2" opens the third phase. */
document.querySelectorAll('.phz').forEach((box) => {
  const names = [...box.querySelectorAll('[role=tab]')], words = [...box.querySelectorAll('.phz-b')], samples = [...box.querySelectorAll('.phz-c')];
  const line = box.querySelector('.phz-k i');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, EASE = 'cubic-bezier(.22,1,.36,1)';
  const go = (e, frames, delay, duration = 900, easing = EASE, pseudoElement) => e.animate(frames, { delay, duration, easing, fill: 'backwards', pseudoElement });
  const rise = [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], show = [{ opacity: 0 }, { opacity: 1 }];
  const grow = (e, delay) => go(e, [{ transform: 'scaleX(0)' }, { transform: 'none' }], delay, 900, EASE, '::after');
  let at = 0, seen = false;
  const lineUp = () => {
    line.style.setProperty('--x', `${names[at].offsetLeft - box.querySelector('.phz-k').offsetLeft}px`);
    line.style.setProperty('--w', `${names[at].offsetWidth}px`);
  };
  const play = () => {
    if (calm || !seen) return;
    const v = samples[at], rows = v.querySelectorAll('.phz-kv li'), ranked = [...v.querySelectorAll('.phz-rk li')];
    v.getAnimations({ subtree: true }).forEach((a) => { if (!(a instanceof CSSTransition)) a.cancel(); });
    rows.forEach((r, i) => go(r, rise, 150 + i * 110, 600));
    v.querySelectorAll('.phz-ts i').forEach((b, i) => grow(b, 250 + (i >> 1) * 140 + (i % 2) * 400));
    const loose = [3, 1, 4, 0, 2], tops = ranked.map((r) => r.offsetTop);
    ranked.forEach((r, i) => {
      const y = `translateY(${tops[loose[i]] - tops[i]}px)`;
      go(r, [{ transform: y, opacity: 0 }, { transform: y, opacity: 1, offset: 0.16 }, { transform: y, opacity: 1, offset: 0.5, easing: 'cubic-bezier(.6,0,.2,1)' }, { transform: 'none', opacity: 1 }], 0, 1900, 'linear');
      go(r.querySelector('small'), show, 1750, 350);
      grow(r.querySelector('i'), 250 + loose[i] * 70);
    });
    go(v.querySelector('.phz-s>p'), show, rows.length ? 600 : 1000, 500);
  };
  const open = (k) => {
    if (k === at || !names[k]) return;
    const from = k > at ? 48 : -48;
    at = k;
    names.forEach((n, i) => { n.setAttribute('aria-selected', String(i === k)); n.tabIndex = i === k ? 0 : -1; });
    [words, samples].forEach((set) => set.forEach((e, i) => e.classList.toggle('on', i === k)));
    lineUp();
    if (!calm) {
      go(samples[k].firstElementChild, [{ transform: `translateX(${from}px)` }, { transform: 'none' }], 0, 700);
      go(words[k], [{ transform: 'translateY(8px)' }, { transform: 'none' }], 0, 600);
    }
    play();
  };
  names.forEach((n, k) => {
    n.addEventListener('click', () => open(k));
    n.addEventListener('keydown', (e) => {
      const to = k + (e.key === 'ArrowRight') - (e.key === 'ArrowLeft');
      if (to !== k && names[to]) { e.preventDefault(); open(to); names[to].focus({ preventScroll: true }); }
    });
  });
  /* the link that leads on disappears with its phase, so the keyboard moves on to the new name */
  box.querySelectorAll('[data-to]').forEach((b) => b.addEventListener('click', () => { open(Number(b.dataset.to)); names[at].focus({ preventScroll: true }); }));
  document.querySelectorAll('a[data-ph]').forEach((a) => a.addEventListener('click', () => open(Number(a.dataset.ph))));
  new ResizeObserver(lineUp).observe(box);
  document.fonts.ready.then(lineUp);
  new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { o.disconnect(); seen = true; play(); } }, { threshold: 0.35 }).observe(box);
});
