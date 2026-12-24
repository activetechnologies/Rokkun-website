/* The phases of an engagement (src/components/shared/Phases.tsx): one open at a time, by a click only. The open sample plays once:
   figures come in row by row, the loose list sorts itself into a ranking, bars grow. A link with data-ph="2" opens the third phase. */
document.querySelectorAll('.phz').forEach((box) => {
  const items = [...box.querySelectorAll('.phz-i')], samples = [...box.querySelectorAll('.phz-v')];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, EASE = 'cubic-bezier(.22,1,.36,1)';
  const go = (e, frames, delay, duration = 900, easing = EASE, pseudoElement) => e.animate(frames, { delay, duration, easing, fill: 'backwards', pseudoElement });
  const rise = [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], show = [{ opacity: 0 }, { opacity: 1 }];
  const grow = (e, delay) => go(e, [{ transform: 'scaleX(0)' }, { transform: 'none' }], delay, 900, EASE, '::after');
  const play = (k) => {
    if (calm) return;
    const v = samples[k], note = v.querySelector('.phz-s>p');
    const rows = v.querySelectorAll('.phz-kv li'), ranked = [...v.querySelectorAll('.phz-rk li')];
    rows.forEach((r, i) => go(r, rise, i * 120, 600));
    v.querySelectorAll('.phz-ts i').forEach((b, i) => grow(b, 150 + (i >> 1) * 160 + (i % 2) * 500));
    const loose = [3, 1, 4, 0, 2], tops = ranked.map((r) => r.offsetTop);
    ranked.forEach((r, i) => {
      const y = `translateY(${tops[loose[i]] - tops[i]}px)`;
      go(r, [{ transform: y, opacity: 0 }, { transform: y, opacity: 1, offset: 0.16 }, { transform: y, opacity: 1, offset: 0.5, easing: 'cubic-bezier(.6,0,.2,1)' }, { transform: 'none', opacity: 1 }], 0, 1900, 'linear');
      go(r.querySelector('small'), show, 1750, 350);
      grow(r.querySelector('i'), 250 + loose[i] * 70);
    });
    go(note, show, rows.length ? 600 : 1000, 500);
  };
  const open = (k) => {
    if (items[k].classList.contains('on')) return;
    const y = items[k].getBoundingClientRect().top;
    items.forEach((e, i) => {
      e.classList.toggle('on', i === k);
      samples[i].classList.toggle('on', i === k);
      e.querySelector('button').setAttribute('aria-expanded', String(i === k));
    });
    window.scrollBy({ top: items[k].getBoundingClientRect().top - y, behavior: 'instant' });
    play(k);
  };
  items.forEach((e, k) => e.querySelector('button').addEventListener('click', () => open(k)));
  document.querySelectorAll('a[data-ph]').forEach((a) => a.addEventListener('click', () => open(Number(a.dataset.ph))));
  new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { o.disconnect(); play(items.findIndex((e) => e.classList.contains('on'))); } }, { threshold: 0.35 }).observe(box);
});
