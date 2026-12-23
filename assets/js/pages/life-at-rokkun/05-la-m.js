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

  /* four habits: a wheel that goes round. Tap a name or swipe sideways; the page itself always scrolls freely */
  var wheel = $('lmHw'), names = $$('#lmHt button'), tells = $$('.lm-hp>div'), N = names.length, now = 0, goal = 0, frame = 0, last = 0;
  function wrap(v) { return (v % N + N) % N; }
  function draw() {
    var s = names[0].offsetHeight;
    names.forEach(function (b, i) {
      /* d: 0 on top, 1 and 2 waiting below, down to -1 on its way out over the top */
      var d = wrap(i - now + 1) - 1, far = Math.min(1, Math.abs(d));
      b.style.transform = 'translate3d(0,' + (d * s).toFixed(2) + 'px,0) scale(' + (1 - .14 * far).toFixed(4) + ')';
      b.style.opacity = m.clamp(d < 0 ? 1 + d * 1.6 : 3 - d).toFixed(3);
    });
  }
  function step(t) {
    var gone = Math.max(0, Math.min(48, t - last));
    last = t;
    now += (goal - now) * (1 - Math.exp(-gone / 110));
    if (Math.abs(goal - now) < .001) { now = goal = wrap(goal); frame = 0; draw(); return; }
    draw(); frame = requestAnimationFrame(step);
  }
  function turn(by) {
    if (!by) return;
    goal += by;
    var k = wrap(goal);
    m.pick(names, tells, k);
    m.swap(tells[k].querySelectorAll('.d,.k,li'), 'translateY(' + (by > 0 ? 12 : -12) + 'px)');
    if (m.still) { now = goal; draw(); return; }
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
  }
  /* turn the short way round */
  function habit(i) { var by = wrap(i - goal); turn(by === N - 1 ? -1 : by); }
  names.forEach(function (b, i) { b.addEventListener('click', function () { habit(i); }); });
  m.keys(tiles, habit);
  m.pick(names, tells, 0); draw();
  addEventListener('resize', draw);
  var sx = 0, sy = 0;
  wheel.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  wheel.addEventListener('touchend', function (e) {
    var x = e.changedTouches[0].clientX - sx, y = e.changedTouches[0].clientY - sy;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5) turn(x < 0 ? 1 : -1);
  }, { passive: true });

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
