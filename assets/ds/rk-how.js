/* How we work: draws the gradient line as the steps enter (23 Dec 2026). */
(function () {
  var els = document.querySelectorAll('.rkh-l,.rkh-v>li');
  if (!els.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var o = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } });
  }, { threshold: 0.3 });
  els.forEach(function (e) { o.observe(e); });
})();
