/* Case studies (23 Dec 2026). Desktop: tabs, which play in turn until the visitor picks one. Phone: one story at a time under tabs. */
(function () {
  /* phone: one story at a time. A swipe on the card comes from st-fold.js, which taps the tab beside it */
  document.querySelectorAll('[data-rkc-m]').forEach(function (card) {
    var tabs = [].slice.call(card.querySelectorAll('[role=tab]'));
    var stories = [].slice.call(card.querySelectorAll('.rkc-m'));
    var next = card.querySelector('.rkc-nx');
    if (tabs.length < 2) return;
    var now = 0;
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(k) {
      if (k === now) return;
      var side = k > now ? 28 : -28;
      now = k;
      card.style.setProperty('--k', k);
      tabs.forEach(function (t, i) { t.setAttribute('aria-selected', String(i === k)); t.tabIndex = i === k ? 0 : -1; });
      stories.forEach(function (s, i) { s.classList.toggle('on', i === k); s.setAttribute('aria-hidden', String(i !== k)); });
      var last = k === tabs.length - 1;
      next.classList.toggle('back', last);
      next.querySelector('.btn-lb span').textContent = last ? next.dataset.back : next.dataset.next;
      next.querySelector('em').textContent = tabs[last ? 0 : k + 1].textContent;
      if (!calm) stories[k].animate([{ opacity: 0, transform: 'translate3d(' + side + 'px,0,0)' }, { opacity: 1, transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { show(i); });
      tab.addEventListener('keydown', function (e) {
        var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        show((i + step + tabs.length) % tabs.length);
        tabs[now].focus();
      });
    });
    next.addEventListener('click', function () { show((now + 1) % tabs.length); });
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
