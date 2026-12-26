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
