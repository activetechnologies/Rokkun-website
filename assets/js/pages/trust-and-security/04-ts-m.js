/* Trust and security on phones and tablets (23 Dec 2026): the record's route and its drawer, the promises and the region filter,
   the questionnaire bar. The document checklist is counted by 03-ts.js. Helpers: ds/rk-about-m.js (RK.m). Does nothing on desktop. */
(function () {
  'use strict';
  var route = document.getElementById('tmRt');
  if (!route || !window.RK || !RK.m) return;
  var m = RK.m, S = window.TS.stops, $ = function (id) { return document.getElementById(id); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  /* the route: each stop says what happens there, and the record moves down the line with the page */
  var rows = $$('#tmRt li:not(.ln)'), line = route.querySelector('.ln');
  rows.forEach(function (r, i) { r.querySelector('em').textContent = S[i].w; });
  m.scroll(function () {
    var r = line.getBoundingClientRect(), p = m.clamp((innerHeight * .55 - r.top) / r.height);
    if (m.still) p = 1;
    line.style.setProperty('--p', p.toFixed(4));
    rows.forEach(function (x) { x.classList.toggle('in', m.still || x.firstElementChild.getBoundingClientRect().top + 24 <= r.top + p * r.height + 4); });
  });

  /* one stop, in a drawer that moves on to the next */
  var pop = RK.pop($('tmDr')), at = 0, body = $('tmDr').querySelector('.rk-pop-b');
  function show(k, moved) {
    at = k;
    var s = S[k], last = k === S.length - 1, list = $('tmP');
    $('tmDrT').textContent = s.n; $('tmN').textContent = k + 1; $('tmW').textContent = s.w; $('tmC').textContent = s.c;
    list.textContent = '';
    s.p.forEach(function (x) {
      var li = document.createElement('li'), t = document.createElement('span');
      li.innerHTML = '<i class="ts-tk" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg></i>';
      t.textContent = x; li.appendChild(t); list.appendChild(li);
    });
    $('tmBk').disabled = k === 0;
    $('tmNx').querySelector('.btn-lb').textContent = last ? 'Done' : 'Next: ' + S[k + 1].n;
    body.scrollTop = 0;
    if (moved) m.swap(body.children, 'translateX(' + moved * 24 + 'px)'); else m.swap(list.children, 'translateX(-12px)');
  }
  rows.forEach(function (r, i) { r.firstElementChild.addEventListener('click', function () { show(i, 0); pop.open(this); }); });
  $('tmBk').addEventListener('click', function () { show(at - 1, -1); });
  $('tmNx').addEventListener('click', function () { if (at === S.length - 1) pop.close(); else show(at + 1, 1); });

  /* three promises, and where the users are */
  var tabs = $$('#tmCt button'), panels = $$('.tm-cp>div'), items = $$('.tm-cp li'), names = { all: 'everywhere', in: 'India', eu: 'the EU and UK', us: 'the United States', ae: 'the UAE' };
  function tier(k) { m.pick(tabs, panels, k); m.swap(panels[k].querySelectorAll('li:not([hidden])')); }
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { tier(i); }); });
  m.keys($('tmCt'), tier);
  m.pick(tabs, panels, 0);
  var reg = RK.pop($('tmRd')), opts = $$('#tmRo button');
  function region(b) {
    var r = b.dataset.r, n = 0;
    opts.forEach(function (o) { o.setAttribute('aria-checked', o === b); });
    items.forEach(function (x) {
      var ok = r === 'all' || x.dataset.r === 'all' || x.dataset.r === r;
      x.hidden = !ok; x.classList.toggle('hit', r !== 'all' && x.dataset.r === r); if (ok) n++;
    });
    tabs.forEach(function (t, i) {
      var all = panels[i].querySelectorAll('li').length, k = panels[i].querySelectorAll('li:not([hidden])').length;
      t.querySelector('small').textContent = k === all ? all : k + ' of ' + all;
    });
    $('tmRgN').textContent = b.textContent;
    $('tmCo').textContent = r === 'all' ? 'Showing all ' + items.length + ' standards.' : n + ' of ' + items.length + ' standards apply to users in ' + names[r] + '.';
  }
  region(opts[0]);
  $('tmRg').addEventListener('click', function () { reg.open(this); });
  opts.forEach(function (o) {
    o.addEventListener('click', function () {
      region(o);
      /* show the promise that has a rule for this region, when the open one has none */
      var k = tabs.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; });
      if (o.dataset.r !== 'all' && !panels[k].querySelector('.hit')) k = 1;
      setTimeout(function () { reg.close(); tier(k); }, 220);
    });
  });
  m.keys($('tmRo'), function () {});

  /* the bar fills as the sheet arrives */
  var q = $('tmQ');
  if (m.still) q.style.setProperty('--p', 1);
  else { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); q.style.setProperty('--p', 1); } }, { threshold: .2 }); io.observe(q); }
})();
