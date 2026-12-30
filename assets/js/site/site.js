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
  // Two-finger zoom: bars that float over the page step aside until the page is back at its own size (ds/st-lock.css).
  var vv = window.visualViewport;
  if (vv) vv.addEventListener('resize', function () { document.documentElement.classList.toggle('zoomed', vv.scale > 1.05); });
  // The blue ring is for the keyboard (ds/st-tap.css). After a click a browser shows it at the next key of any kind, also the keys for a screenshot. It waits for a key that moves on the page.
  var root = document.documentElement;
  addEventListener('pointerdown', function () { root.classList.add('by-mouse'); }, true);
  addEventListener('keydown', function (e) { if (/^(Tab|F6)$/.test(e.key) || (e.defaultPrevented && /^(Arrow|Home|End)/.test(e.key))) root.classList.remove('by-mouse'); });
})();

/* What a page needs only after a phone is turned stands in a file of its own (js/site/turned.js). It is not even fetched before the first turn;
   from then on the pages opened in the same tab have it too. Computers never get it. */
(function () {
  var file = document.currentScript.getAttribute('data-turned'), width = innerWidth, store;
  if (!file || !window.matchMedia('(hover:none)').matches) return;
  try { store = sessionStorage; } catch (x) { store = {}; }
  function fetchIt() { removeEventListener('resize', turned); var s = document.createElement('script'); s.src = file; document.body.append(s); }
  function turned() { if (innerWidth === width || (window.visualViewport && visualViewport.scale > 1.05)) return; try { store['rk-turned'] = 1; } catch (x) { /* full */ } fetchIt(); }
  if (store['rk-turned']) fetchIt(); else addEventListener('resize', turned);
})();
