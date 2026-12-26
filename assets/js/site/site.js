/* Site-wide behaviour that is not part of any one page. Loaded last on every page. */
(function () {
  // Forms without a backend yet (data-rk-nosubmit): keep the visitor on the page.
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.hasAttribute && f.hasAttribute('data-rk-nosubmit')) e.preventDefault();
  });
  // Footer: groups fold on phones, and the page being read is marked.
  document.querySelectorAll('footer .rf-b').forEach(function (b) {
    b.addEventListener('click', function () {
      b.setAttribute('aria-expanded', String(b.closest('.rf-g').classList.toggle('open')));
    });
  });
  var here = location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('footer .rf-l a').forEach(function (a) {
    if (a.origin === location.origin && !a.hash && (a.pathname.replace(/\/$/, '') || '/') === here) a.setAttribute('aria-current', 'page');
  });
  // The end of the page: while the footer is in view the page behind it has the footer's colour, so a bounce shows no white below (ds/st-theme.css).
  var foot = document.querySelector('footer.fz');
  if (foot && window.IntersectionObserver) new IntersectionObserver(function (e) { document.documentElement.classList.toggle('at-end', e[e.length - 1].isIntersecting); }).observe(foot);
  // A phone held sideways: some browsers start the page beside the camera and leave a strip in the page's own colour. It takes the colour of the section in view.
  var low = window.matchMedia('(min-width:641px) and (max-width:980px) and (max-height:500px)'), html = document.documentElement, due = 0, solid = /rgb\((\d+), (\d+), (\d+)\)/g;
  function edge() {
    due = 0; if (!low.matches) { html.style.backgroundColor = ''; return; }
    for (var e = document.elementFromPoint(2, innerHeight / 2); e && e !== html; e = e.parentElement) {
      var s = getComputedStyle(e), c = s.backgroundColor, g = /^linear/.test(s.backgroundImage) && s.backgroundImage.match(solid);
      if (/^rgb\(/.test(c) || g) { html.style.backgroundColor = /^rgb\(/.test(c) ? c : g[0]; return; }
    }
  }
  function soon() { if (!due) due = requestAnimationFrame(edge); }
  addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon); addEventListener('load', soon); soon();
  // Two-finger zoom: bars that float over the page step aside until the page is back at its own size (ds/st-lock.css).
  var vv = window.visualViewport;
  if (vv) vv.addEventListener('resize', function () { document.documentElement.classList.toggle('zoomed', vv.scale > 1.05); });
})();

/* After a phone is turned, some browsers (Chrome on an iPhone) keep the old screen height in the units svh and lvh, and the banner no longer fills the screen
   (Akshay, 26 Dec 2026). lvh is never less than the window, and svh is less by the browser's bars only: when either is, the banner takes the window's own height. */
(function () {
  if (!window.matchMedia('(hover:none) and (max-width:980px)').matches) return;
  var parts = document.querySelectorAll('main>section:first-of-type,main>:first-child>section:first-child,.say .sb'), width = 0, timers = [];
  function unit(u) {
    var d = document.createElement('i'); d.style.cssText = 'position:absolute;visibility:hidden;width:0;height:100' + u; document.body.append(d);
    var h = d.getBoundingClientRect().height; d.remove(); return h;
  }
  function check() {
    parts.forEach(function (e) { if (e.dataset.tall) { e.style.removeProperty('min-height'); delete e.dataset.tall; } });
    var small = unit('svh'), large = unit('lvh'), all = innerHeight;
    if (window.visualViewport && visualViewport.scale > 1.05 || large >= all - 2 && small >= all - 140) return;
    parts.forEach(function (e) {
      var own = parseFloat(getComputedStyle(e).minHeight);
      if (own === 600 && small < 600) own = small; /* the MOVE pages: 100svh, and never less than 600px */
      /* a part is as high as the screen, or the screen less the header */
      var less = [large, small, large - 64, small - 64, large - 72, small - 72].findIndex(function (h) { return Math.abs(own - h) < 1.5; });
      if (less < 0) return;
      e.style.setProperty('min-height', all - [0, 64, 72][less >> 1] + 'px', 'important'); e.dataset.tall = 1;
    });
  }
  function turned() {
    if (innerWidth === width) return; /* the browser's bars come and go: nothing moves */
    width = innerWidth; timers.forEach(clearTimeout); timers = [0, 250, 700, 1500].map(function (t) { return setTimeout(check, t); });
  }
  addEventListener('resize', turned); addEventListener('orientationchange', function () { width = 0; setTimeout(turned, 60); }); turned();
})();
