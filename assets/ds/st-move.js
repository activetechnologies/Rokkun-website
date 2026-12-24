/* Rokkun MOVE on a stage page: the first time the row is seen, the letters fill in turn; then all but the page's own empty again. */
(() => {
  const row = [...document.querySelectorAll('.stm')].find(e => e.offsetParent);
  if (!row || matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window)) return;
  const li = [...row.children]; row.classList.add('wait');
  new IntersectionObserver((es, io) => {
    if (!es.some(e => e.isIntersecting)) return;
    io.disconnect(); row.classList.remove('wait');
    li.forEach((l, i) => {
      const own = l.classList.contains('on'); l.classList.remove('on');
      setTimeout(() => l.classList.add(own ? 'on' : 'fill'), 150 + i * 260);
      if (!own) setTimeout(() => l.classList.remove('fill'), 1900 + i * 160);
    });
  }, { threshold: 0.45 }).observe(row);
})();
