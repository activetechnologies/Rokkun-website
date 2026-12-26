/* Staging only, to be removed once settled (26 Dec 2026): variants of the header for Safari on an iPhone, chosen with ?safari=1 to 5. */
(function () {
  var n = +(new URLSearchParams(location.search).get('safari') || 0), html = document.documentElement;
  if (!n) return;
  var css = '', add = function (t) { var s = document.createElement('style'); s.textContent = t; document.head.append(s); };
  var ground = function () { return html.dataset.theme === 'dark' ? '#0B1120' : '#fff'; };
  if (n === 3) document.querySelector('meta[name=viewport]').content = 'width=device-width, initial-scale=1, minimum-scale=1';
  if (n === 5) css = 'html:root:root{color-scheme:light}';
  document.addEventListener('DOMContentLoaded', function () {
    if (css) add(css);
    if (n === 2) add('html body #rk-hd.rk-hd.rk-hd.rk-hd{background:' + ground() + '!important}');
    if (n === 4) { var strip = document.createElement('div'); strip.style.cssText = 'position:fixed;z-index:1001;top:0;left:0;right:0;height:11px;background-color:' + ground(); document.body.append(strip); }
    var bar = document.createElement('nav'); bar.setAttribute('aria-label', 'Safari check');
    bar.style.cssText = 'position:fixed;z-index:1002;left:0;top:40%;display:grid;background:#fff;box-shadow:0 0 0 1px rgba(23,44,80,.12);font:500 16px/44px Inter,Arial,sans-serif;text-align:center';
    for (var i = 1; i < 6; i++) { var a = document.createElement('a'); a.href = '?safari=' + i; a.textContent = i; a.style.cssText = 'width:44px;height:44px;text-decoration:none;' + (i === n ? 'background:#2456DE;color:#fff' : 'color:#143DB2'); bar.append(a); }
    document.body.append(bar);
  });
})();
