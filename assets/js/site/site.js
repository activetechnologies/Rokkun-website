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
  // Two-finger zoom: bars that float over the page step aside until the page is back at its own size (ds/st-lock.css).
  var vv = window.visualViewport;
  if (vv) vv.addEventListener('resize', function () { document.documentElement.classList.toggle('zoomed', vv.scale > 1.05); });
})();
