/* Life at Rokkun on phones and tablets (23 Dec 2026): the habits wheel, the phone calendar, the photo wall and the photo viewer.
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

  /* four habits: a wheel. Scrolling turns it while the screen holds; otherwise a tap does */
  var hold = $('lmHw'), stage = hold.firstElementChild, names = $$('#lmHt button'), tells = $$('.lm-hp>div'), at0 = -1;
  function held() { return getComputedStyle(stage).position === 'sticky'; }
  function turn(v) {
    names.forEach(function (b, i) { b.style.setProperty('--d', (i - v).toFixed(3)); });
    var k = Math.round(v);
    if (k === at0) return;
    m.pick(names, tells, k);
    if (at0 >= 0) m.swap(tells[k].querySelectorAll('.d,li'), 'translateY(' + (k > at0 ? 12 : -12) + 'px)');
    at0 = k;
  }
  function jump(k) {
    if (held()) scrollTo({ top: hold.getBoundingClientRect().top + scrollY - 72 + (hold.offsetHeight - stage.offsetHeight) * (k + .5) / 4, behavior: m.still ? 'auto' : 'smooth' });
    else turn(k);
  }
  names.forEach(function (b, i) { b.addEventListener('click', function () { jump(i); }); });
  m.keys(tiles, jump);
  turn(0);
  m.scroll(function () {
    var on = held(), r = hold.getBoundingClientRect(), room = r.height - stage.offsetHeight, gone = 72 - r.top;
    hold.classList.toggle('free', !on);
    document.documentElement.classList.toggle('ab-pin', on && gone > -innerHeight * .4 && gone < room + innerHeight * .3);
    if (!on) return;
    /* each name rests for most of its turn, then rolls to the next */
    var p = m.clamp(gone / room) * 4 - .5, k = Math.max(0, Math.min(3, Math.floor(p))), f = m.clamp((p - k - .3) / .4);
    turn(Math.max(0, Math.min(3, k + f * f * (3 - 2 * f))));
  });

  /* the week opens on today in Bengaluru; Monday at the weekend */
  var panels = $$('.lm-dp>div'), days = tabs($('lmDy'), panels, 'h3,dl>div', 'translateX(24px)');
  var day = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).getDay() - 1;
  if (day >= 0 && day < 5) { days[day].classList.add('now'); panels[day].querySelector('em').hidden = false; m.pick(days, panels, day); }

  /* photos: each picture moves a little inside its frame */
  var frames = $$('.lm-ph button');
  if (!m.still) m.scroll(function () {
    frames.forEach(function (b) {
      var r = b.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) b.style.setProperty('--y', ((r.top + r.height / 2) / innerHeight * 2 - 1).toFixed(3));
    });
  });
  var all = frames, pop = RK.pop($('lmV')), at = 0, pic = $('lmVi');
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
