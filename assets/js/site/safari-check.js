/* Staging only, for one look (26 Dec 2026): three ways to say which theme the page has, on the real pages. ?safari=1 to 3. */
(function () {
  var n = +(new URLSearchParams(location.search).get('safari') || 0), html = document.documentElement;
  if (!n) return;
  if (n > 1) { var m = document.createElement('meta'); m.name = 'color-scheme'; m.content = 'light dark'; document.head.append(m); }
  if (n === 2) { var s = document.createElement('style'); s.textContent = 'html:root:root:not([data-theme=dark]){color-scheme:light}'; document.head.append(s); }
  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.createElement('nav'); bar.setAttribute('aria-label', 'Safari check');
    bar.style.cssText = 'position:absolute;z-index:900;left:20px;top:88px;display:flex;background:#fff;box-shadow:0 0 0 1px rgba(23,44,80,.12);font:500 18px/48px Inter,Arial,sans-serif;text-align:center';
    [1, 2, 3].forEach(function (i) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = i;
      b.style.cssText = 'width:56px;height:48px;padding:0;border:0;font:inherit;' + (i === n ? 'background:#2456DE;color:#fff' : 'background:#fff;color:#143DB2');
      b.addEventListener('click', function () { location.search = 'safari=' + i; }); bar.append(b);
    });
    document.body.append(bar);
  });
})();
