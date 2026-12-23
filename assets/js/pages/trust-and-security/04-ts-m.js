/* Trust and security on phones and tablets (23 Dec 2026): the record's route and its drawer, the standards that
   apply where your users are, the questionnaire bar. The document checklist is counted by 03-ts.js. Helpers: ds/rk-about-m.js (RK.m). Does nothing on desktop. */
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

  /* where the users are lights the standards that apply there; a tap on a standard opens it */
  var opts = $$('#tmRo button'), stds = $$('.tm-sd button'), held = $$('.tm-ce li').length, total = held + stds.length;
  var names = { in: 'India', eu: 'the EU and UK', us: 'the United States', ae: 'the UAE' };
  function region(k) {
    var r = opts[k].dataset.r, n = held;
    opts.forEach(function (o, i) { o.setAttribute('aria-checked', i === k); o.tabIndex = i === k ? 0 : -1; });
    stds.forEach(function (b) {
      var ok = r === 'all' || b.dataset.r === 'all' || b.dataset.r === r;
      b.classList.toggle('no', !ok); if (ok) n++;
    });
    $('tmCo').textContent = r === 'all' ? 'All ' + total + ' standards, the two certificates included.' : n + ' of ' + total + ' standards apply to users in ' + names[r] + ', the two certificates included.';
  }
  opts.forEach(function (o, i) { o.addEventListener('click', function () { region(i); }); });
  m.keys($('tmRo'), region);
  region(0);
  var std = RK.pop($('tmSd')), infos = $$('.tm-si');
  stds.forEach(function (b, i) {
    b.addEventListener('click', function () { infos.forEach(function (x, j) { x.hidden = j !== i; }); std.open(b); });
  });

  /* the bar fills as the sheet arrives */
  var q = $('tmQ');
  if (m.still) q.style.setProperty('--p', 1);
  else { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); q.style.setProperty('--p', 1); } }, { threshold: .2 }); io.observe(q); }
})();
