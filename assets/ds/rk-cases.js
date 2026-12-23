/* Case studies (23 Dec 2026). Desktop: tabs, which play in turn until the visitor picks one. Phone: rows that open. */
(function () {
  document.querySelectorAll('.rkc-a').forEach(function (list) {
    var items = [].slice.call(list.children);
    items.forEach(function (item) {
      var button = item.querySelector('button');
      if (!button) return;
      button.addEventListener('click', function () {
        var open = !item.classList.contains('on');
        items.forEach(function (x) {
          var on = x === item && open;
          x.classList.toggle('on', on);
          x.querySelector('button').setAttribute('aria-expanded', String(on));
        });
      });
    });
  });

  document.querySelectorAll('[data-rkc]').forEach(function (root) {
    var tabs = [].slice.call(root.querySelectorAll('[role=tab]'));
    var panels = [].slice.call(root.querySelectorAll('.rkc-p'));
    if (tabs.length < 2) return;
    var current = 0;
    var stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(k, focus) {
      current = k;
      tabs.forEach(function (t, i) { t.setAttribute('aria-selected', String(i === k)); t.tabIndex = i === k ? 0 : -1; });
      panels.forEach(function (p, i) { p.classList.toggle('on', i === k); p.setAttribute('aria-hidden', String(i !== k)); });
      if (focus) tabs[k].focus();
    }
    function stop() { stopped = true; root.classList.remove('play'); }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { stop(); show(i); });
      tab.addEventListener('keydown', function (e) {
        var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        stop();
        show((i + step + tabs.length) % tabs.length, true);
      });
      tab.querySelector('i').addEventListener('animationend', function () { if (!stopped) show((current + 1) % tabs.length); });
    });
    root.addEventListener('mouseenter', function () { root.classList.add('hold'); });
    root.addEventListener('mouseleave', function () { root.classList.remove('hold'); });
    root.addEventListener('focusin', stop);
    if (stopped || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (es) {
      if (stopped) return;
      root.classList.toggle('hold', !es[0].isIntersecting);
      if (es[0].isIntersecting) root.classList.add('play');
    }, { threshold: 0.4 }).observe(root.firstElementChild);
  });
})();
