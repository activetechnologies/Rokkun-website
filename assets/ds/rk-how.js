/* How we work. Desktop: draws the gradient line as the steps enter. Phone and tablet: one step at a time. (23 Dec 2026) */
(function () {
  document.querySelectorAll('.rkh-c').forEach(function (c) {
    var steps = [].slice.call(c.querySelectorAll('.rkh-v>li'));
    var bars = c.querySelectorAll('.rkh-pg i');
    var back = c.querySelector('.rkh-bk');
    var next = c.querySelector('.rkh-nx');
    var words = next.querySelector('.btn-lb span');
    var name = next.querySelector('em');
    var at = 0;
    function show(k) {
      at = k;
      steps.forEach(function (s, j) { s.classList.toggle('in', j === k); });
      bars.forEach(function (b, j) { b.classList.toggle('in', j <= k); });
      back.disabled = k === 0;
      var more = k < steps.length - 1;
      words.textContent = more ? 'Next:' : 'Back to';
      name.textContent = more ? steps[k + 1].querySelector('h3').textContent : 'the first step';
      next.classList.toggle('back', !more);
    }
    back.addEventListener('click', function () {
      show(at - 1);
      if (back.disabled) next.focus();
    });
    next.addEventListener('click', function () { show((at + 1) % steps.length); });
    c.classList.add('on');
    show(0);
  });

  var els = document.querySelectorAll('.rkh-l');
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
