/* Life at Rokkun on phones and tablets (23 Dec 2026): habit tiles, the phone calendar, drifting photos and the photo viewer.
   The lit statement is in 03-la.js. Helpers: ds/rk-about-m.js (RK.m). Does nothing on desktop. */
(function () {
  'use strict';
  var tiles = document.getElementById('lmHt');
  if (!tiles || !window.RK || !RK.m) return;
  var m = RK.m, $ = function (id) { return document.getElementById(id); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  function tabs(list, panels, rows, by) {
    var b = [].slice.call(list.querySelectorAll('button'));
    function go(k) { m.pick(b, panels, k); m.swap(panels[k].querySelectorAll(rows), by); }
    b.forEach(function (t, i) { t.addEventListener('click', function () { go(i); }); });
    m.keys(list, go);
    m.pick(b, panels, 0);
    return b;
  }
  tabs(tiles, $$('.lm-hp>div'), '.d,li', 'translateX(-12px)');

  /* the week opens on today in Bengaluru; Monday at the weekend */
  var panels = $$('.lm-dp>div'), days = tabs($('lmDy'), panels, 'h3,dl>div', 'translateX(24px)');
  var day = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).getDay() - 1;
  if (day >= 0 && day < 5) { days[day].classList.add('now'); panels[day].querySelector('em').hidden = false; m.pick(days, panels, day); }

  /* photos: the wide ones settle, the two columns drift past each other */
  var two = document.querySelector('.lm-ph .two'), wide = $$('.lm-ph .big');
  if (!m.still) m.scroll(function () {
    var h = innerHeight, r = two.getBoundingClientRect();
    two.style.setProperty('--q', m.clamp((h - r.top) / (h + r.height)).toFixed(4));
    wide.forEach(function (w) { var b = w.getBoundingClientRect(); w.style.setProperty('--p', m.clamp((h - b.top) / h).toFixed(4)); });
  });
  var all = $$('.lm-ph button').sort(function (a, b) { return a.dataset.i - b.dataset.i; }), pop = RK.pop($('lmV')), at = 0, pic = $('lmVi');
  function show(k, dir) {
    at = (k + all.length) % all.length;
    var src = all[at].firstElementChild;
    pic.src = src.currentSrc || src.src; pic.alt = src.alt;
    $('lmVn').textContent = 'Photo ' + (at + 1) + ' of ' + all.length;
    if (dir) m.swap([pic], 'translateX(' + dir * 32 + 'px)');
  }
  all.forEach(function (b, i) { b.addEventListener('click', function () { show(i, 0); pop.open(b); }); });
  $('lmV0').addEventListener('click', function () { show(at - 1, -1); });
  $('lmV1').addEventListener('click', function () { show(at + 1, 1); });
})();
