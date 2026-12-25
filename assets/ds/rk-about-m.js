/* About pages on phones and tablets (23 Dec 2026): the chapter bar, its drawer, and helpers the page scripts use.
   Load after ds/rk-pop.js and before the page's phone script. Runs only when the phone layout is on the page.
   RK.m.scroll(fn)   run fn on scroll and resize, once per frame
   RK.m.swap(els)    a short rise-in for content that has just changed (nothing with reduced motion)
   RK.m.keys(list, go) arrow keys, Home and End for a row of tabs */
window.RK = window.RK || {};
RK.m = (function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, EASE = 'cubic-bezier(.22,1,.36,1)';
  var jobs = [], due = false;
  function run() { due = false; jobs.forEach(function (f) { f(); }); }
  function ask() { if (!due) { due = true; requestAnimationFrame(run); } }
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  addEventListener('load', ask);
  return {
    still: RM,
    scroll: function (f) { jobs.push(f); ask(); },
    clamp: function (v) { return Math.max(0, Math.min(1, v)); },
    swap: function (els, by) {
      if (RM) return;
      [].slice.call(els).forEach(function (e, i) {
        e.animate([{ opacity: 0, transform: by || 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 50, easing: EASE, fill: 'backwards' });
      });
    },
    keys: function (list, go) {
      var b = [].slice.call(list.querySelectorAll('button'));
      list.addEventListener('keydown', function (e) {
        var i = b.indexOf(document.activeElement), k = e.key, n = null;
        if (i < 0) return;
        if (k === 'ArrowRight' || k === 'ArrowDown') n = (i + 1) % b.length;
        else if (k === 'ArrowLeft' || k === 'ArrowUp') n = (i - 1 + b.length) % b.length;
        else if (k === 'Home') n = 0;
        else if (k === 'End') n = b.length - 1;
        if (n === null) return;
        e.preventDefault(); b[n].focus(); go(n);
      });
    },
    /* mark one of a row of tabs as picked, and show its panel */
    pick: function (tabs, panels, k) {
      tabs.forEach(function (t, i) { t.setAttribute('aria-selected', i === k); t.tabIndex = i === k ? 0 : -1; });
      (panels || []).forEach(function (p, i) { p.classList.toggle('on', i === k); p.inert = i !== k; });
    }
  };
})();
(function () {
  'use strict';
  var dock = document.getElementById('abD');
  if (!dock) return;
  var $ = function (id) { return document.getElementById(id); };
  var links = [].slice.call(document.querySelectorAll('#abCh .abd-l a')), hero = $('top') || $('hx'), end = $('contact');
  links = links.filter(function (a) { return $(a.hash.slice(1)); });
  var secs = links.map(function (a) { return $(a.hash.slice(1)); });
  var quiet = [].slice.call(document.querySelectorAll('[data-nodock]')); /* blocks that hold their own bar at the bottom of the screen */
  var ring = dock.querySelector('.abd-r'), parts = [].slice.call(dock.querySelectorAll('button,a')), cur = -1, timer = 0, part = '';
  var pop = RK.pop($('abCh'));
  function go(k) { secs[k].scrollIntoView({ behavior: RK.m.still ? 'auto' : 'smooth' }); }
  function sync() {
    var mid = innerHeight * .4, k = 0;
    secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < mid) k = i; });
    var r = secs[k].getBoundingClientRect();
    var on = scrollY > 40 /* never on the first screen, however short the banner */ && hero.getBoundingClientRect().bottom < innerHeight * .5 && (!end || !end.getClientRects().length /* phones: the bar stands in for the closing section */ || end.getBoundingClientRect().top > innerHeight * .75) && !document.documentElement.classList.contains('ab-pin')
      && !quiet.some(function (q) { var b = q.getBoundingClientRect(); return b.top < innerHeight - 60 && b.bottom > innerHeight - 140; });
    if (on !== dock.classList.contains('on')) {
      dock.classList.toggle('on', on); dock.setAttribute('aria-hidden', !on);
      parts.forEach(function (p) { p.tabIndex = on ? 0 : -1; });
    }
    var p = RK.m.clamp((mid - r.top) / r.height).toFixed(2);
    if (on && p !== part) { part = p; ring.style.setProperty('--p', p); }
    if (k === cur) return;
    cur = k;
    $('abDn').textContent = k + 1; $('abDs').textContent = 'Chapter ' + (k + 1) + ' of ' + secs.length;
    $('abDl').textContent = links[k].querySelector('span').textContent;
    links.forEach(function (a, i) {
      if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      a.querySelector('em').hidden = i !== k;
    });
    dock.classList.add('wide'); clearTimeout(timer);
    timer = setTimeout(function () { dock.classList.remove('wide'); }, 2600);
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); pop.close(); history.replaceState(null, '', a.hash); go(i); });
  });
  $('abDc').addEventListener('click', function () { pop.open(this); });
  /* a sideways swipe on the bar moves to the next or previous chapter */
  var x0 = null;
  dock.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  dock.addEventListener('touchend', function (e) {
    var d = e.changedTouches[0].clientX - x0;
    if (Math.abs(d) > 48) go(Math.max(0, Math.min(secs.length - 1, cur + (d < 0 ? 1 : -1))));
  });
  RK.m.scroll(sync);
})();
