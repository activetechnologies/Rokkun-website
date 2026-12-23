/* Our story on phones and tablets (23 Dec 2026): the chart to drag, the held chapters, the people switch, the logos and the seals.
   Helpers come from ds/rk-about-m.js (RK.m). Does nothing on desktop. */
(function () {
  'use strict';
  var why = document.getElementById('smWhy');
  if (!why || !window.RK || !RK.m) return;
  var m = RK.m, $ = function (id) { return document.getElementById(id); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  function seen(el, fn, at) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: at || .4 });
    io.observe(el);
  }

  /* why we exist: the slider moves a dot along each line; the words follow */
  var R = $('smR'), A = $('smA'), B = $('smB'), words = $$('.sm-ps li'), at = 1, run = 0;
  function height(path, x) { /* where the line is at x (0 to 1), as a share of the chart height */
    var lo = 0, hi = path.getTotalLength(), i, p;
    for (i = 0; i < 16; i++) { p = path.getPointAtLength((lo + hi) / 2); if (p.x < x * 300) lo = (lo + hi) / 2; else hi = (lo + hi) / 2; }
    return p.y / 150;
  }
  function draw(v) {
    var k = v < 35 ? 0 : v > 65 ? 2 : 1;
    why.style.setProperty('--x', v / 100);
    why.style.setProperty('--a', height(A, v / 100)); why.style.setProperty('--b', height(B, v / 100));
    why.classList.toggle('k1', k === 1);
    words.forEach(function (w, i) { w.classList.toggle('on', i === k); });
    if (k !== at) at = k;
    R.setAttribute('aria-valuetext', words[k].querySelector('b').textContent);
  }
  R.addEventListener('input', function () { cancelAnimationFrame(run); draw(+R.value); });
  draw(50);
  if (!m.still) seen(why, function () { /* glide once from the smaller partner to the middle */
    var t0 = performance.now();
    (function step(t) {
      var k = m.clamp((t - t0) / 1600), v = 50 * (1 - Math.pow(1 - k, 3));
      R.value = v; draw(v);
      if (k < 1) run = requestAnimationFrame(step);
    })(t0);
  }, .5);

  /* how we got here: scrolling through the track sets the chapter */
  var track = $('smT'), stage = track.firstElementChild, layers = $$('.sm-ly li'), arts = $$('.sm-cs article'), ticks = $$('.sm-sq i'), cur = -1;
  var back = $('smB0'), next = $('smB1');
  function chapter(k) {
    if (k === cur) return;
    cur = k;
    arts.forEach(function (a, i) { a.classList.toggle('on', i === k); });
    layers.forEach(function (l, i) { l.classList.toggle('in', i <= k); l.classList.toggle('now', i === k); });
    ticks.forEach(function (l, i) { l.classList.toggle('on', i <= k); });
    back.disabled = k === 0; next.disabled = k === arts.length - 1;
  }
  back.addEventListener('click', function () { chapter(cur - 1); });
  next.addEventListener('click', function () { chapter(cur + 1); });
  chapter(0);
  m.scroll(function () {
    var held = getComputedStyle(stage).position === 'sticky', r = track.getBoundingClientRect(), room = r.height - stage.offsetHeight, gone = 72 - r.top;
    document.documentElement.classList.toggle('ab-pin', held && gone > -innerHeight * .4 && gone < room + innerHeight * .3);
    if (held) chapter(Math.min(arts.length - 1, Math.floor(m.clamp(gone / room) * arts.length)));
  });

  /* the people: one switch */
  var tabs = $$('#smPt button'), panels = $$('.sm-pp>div');
  function group(k) { m.pick(tabs, panels, k); m.swap(panels[k].firstElementChild.children, 'translateY(14px)'); }
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { group(i); }); });
  m.keys($('smPt'), group);
  m.pick(tabs, panels, 0);

  /* logos rest while a finger is on them */
  $$('.sm-mq').forEach(function (q) {
    q.addEventListener('pointerdown', function () { q.classList.add('off'); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (e) { q.addEventListener(e, function () { q.classList.remove('off'); }); });
  });

  var seals = $('smSe');
  if (m.still) seals.classList.add('on'); else seen(seals, function () { seals.classList.add('on'); });
})();
