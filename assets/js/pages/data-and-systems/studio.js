/* Data and systems: the signs to tick and the five conditions. Runs once on whichever layout is in place. */
document.querySelectorAll('.sgn').forEach((box) => {
  const signs = [...box.querySelectorAll('[role=checkbox]')], bars = [...box.querySelectorAll('.sgn-b i')];
  const line = box.querySelector('.sgn-s'), sums = JSON.parse(box.dataset.sum);
  signs.forEach((s) => s.addEventListener('click', () => {
    s.setAttribute('aria-checked', String(s.getAttribute('aria-checked') !== 'true'));
    const n = signs.filter((x) => x.getAttribute('aria-checked') === 'true').length;
    bars.forEach((b, i) => b.classList.toggle('on', i < n));
    line.textContent = sums[n];
  }));
});
/* the conditions stand ticked in the page; the first time they are seen they are confirmed one after another */
document.querySelectorAll('.rdy').forEach((list) => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window)) return;
  const rows = [...list.children], count = list.parentElement.querySelector('[data-ready]');
  const tell = () => { count.textContent = rows.filter((r) => r.classList.contains('on')).length; };
  rows.forEach((r) => r.classList.remove('on'));
  tell();
  const io = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).forEach((e, i) => {
    io.unobserve(e.target);
    setTimeout(() => { e.target.classList.add('on'); tell(); }, 250 + i * 260);
  }), { threshold: 0.6 });
  rows.forEach((r) => io.observe(r));
});
