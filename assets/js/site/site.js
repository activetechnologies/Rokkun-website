/* Site-wide behaviour that is not part of any one page. Loaded last on every page. */
(function () {
  // Forms without a backend yet (footer subscribe): keep the visitor on the page.
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.hasAttribute && f.hasAttribute('data-rk-nosubmit')) e.preventDefault();
  });
})();
