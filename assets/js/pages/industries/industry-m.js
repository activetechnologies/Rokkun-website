/* Industry pages on phones and tablets: what moves in each section. Runs only when that layout is on the page.
   Uses RK.m (ds/rk-about-m.js: swap, keys, pick) and RK.pop (ds/rk-pop.js). Styles: industry-m.css.
   Nothing here runs on every scroll step, on purpose: a phone scrolls ahead of its scripts, so anything tied to the
   scroll position judders. Hold things with position: sticky, or add a class once and let CSS move it. */
(function () {
  'use strict';
  var main = document.querySelector('main.im');
  if (!main) return;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var still = RK.m.still, clamp = RK.m.clamp;
  /** Calls fn(true) when el comes into view and fn(false) when it leaves. */
  function view(el, fn, t) { new IntersectionObserver(function (e) { fn(e[e.length - 1].isIntersecting); }, { threshold: t || 0.35 }).observe(el); }
  /** Adds .on to each element once, when its top has come up to the given share of the screen. CSS does the moving. */
  function once(els, share) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { root: document, rootMargin: '0px 0px -' + Math.round((1 - share) * 100) + '% 0px' });
    els.forEach(function (x) { if (still) x.classList.add('on'); else io.observe(x); });
  }
  var sizers = [];
  function size() { sizers.forEach(function (f) { f(); }); }
  var width = innerWidth;
  addEventListener('resize', function () { if (innerWidth !== width) { width = innerWidth; size(); } });
  if (document.fonts) document.fonts.ready.then(size);

  /* the problem: the line above our answer draws in */
  once($$('.hv>li'), 0.6);

  /* use cases: the player, and the drawer with everything about one */
  (function () {
    var box = $('#pl'), tabs = $$('.pl-t button', box), lists = $$('.pl-q', box), screen = $('.pl-v', box), stage = $('.pl-m', box);
    var head = $('.pl-x h3', box), line = $('.pl-x p', box), play = $('.pl-p', box);
    var all = $$('#cs article'), rows = $$('.pl-q button', box), cur = 0, timer = 0, seen = false, on = !still;
    var word = function (a, s) { return $(s, a).textContent; };
    function fill(k) {
      screen.replaceChildren($('.sm', all[k]).cloneNode(true));
      head.textContent = word(all[k], 'h3'); line.textContent = word(all[k], '.cs-b');
    }
    /* the tallest use case sets the height, so nothing below moves when the player goes on */
    function measure() {
      var m = [0, 0], v = ['--vh', '--xh'], e = [screen, head.parentElement];
      v.forEach(function (n) { box.style.setProperty(n, 0); });
      all.forEach(function (a, k) { fill(k); e.forEach(function (x, i) { m[i] = Math.max(m[i], x.offsetHeight); }); });
      v.forEach(function (n, i) { box.style.setProperty(n, m[i]); });
      fill(cur);
    }
    function run() {
      clearTimeout(timer);
      var go = on && seen;
      box.classList.toggle('play', go);
      if (go) timer = setTimeout(function () {
        var mine = rows.filter(function (b) { return b.closest('.pl-q').classList.contains('on'); });
        show(rows.indexOf(mine[(mine.indexOf(rows[cur]) + 1) % mine.length]));
      }, 6000);
    }
    function show(k) {
      cur = k; fill(k);
      rows.forEach(function (b, i) { if (i === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      var row = rows[k].closest('.pl-q'); /* on a phone the names stand in one row that moves sideways */
      row.scrollTo({ left: rows[k].offsetLeft - row.offsetLeft - 20, behavior: still ? 'auto' : 'smooth' });
      box.classList.remove('play'); void box.offsetWidth;
      if (!still) { screen.classList.add('play'); RK.m.swap([screen, head, line]); }
      run();
    }
    function team(g, k) {
      RK.m.pick(tabs, null, g);
      lists.forEach(function (l, i) { l.classList.toggle('on', i === g); });
      var t = tabs[g], s = t.parentElement;
      s.scrollTo({ left: t.offsetLeft - s.offsetLeft - parseFloat(getComputedStyle(s).paddingLeft), behavior: still ? 'auto' : 'smooth' });
      show(k === undefined ? rows.indexOf($('button', lists[g])) : k);
    }
    function hold(stop) { on = !stop; play.classList.toggle('off', stop); play.setAttribute('aria-label', stop ? play.dataset.play : play.dataset.pause); run(); }
    tabs.forEach(function (t, g) { t.addEventListener('click', function () { team(g); }); });
    RK.m.keys(tabs[0].parentElement, team);
    rows.forEach(function (b, k) {
      b.addEventListener('click', function () {
        hold(true); show(k);
        var y = box.getBoundingClientRect().top - 72; /* bring the screen back when it has gone off the top */
        if (y < -48) scrollBy({ top: y, behavior: still ? 'auto' : 'smooth' });
      });
    });
    play.addEventListener('click', function () { hold(on); });
    view(stage, function (v) { seen = v; run(); });

    var root = $('#cs'), title = $('#csT'), body = $('.rk-pop-b', root), before = $('.cs-p', root), after = $('.cs-n', root), was = on;
    var pop = RK.pop(root, { onClose: function () { hold(!was); } });
    function full(k) {
      all.forEach(function (a, i) { a.hidden = i !== k; });
      title.textContent = all[k].dataset.name; body.scrollTop = 0;
      [[before, k - 1], [after, k + 1]].forEach(function (x) {
        var a = all[x[1]];
        x[0].style.visibility = a ? '' : 'hidden'; $('span', x[0]).textContent = a ? a.dataset.name : '';
      });
      var s = $('.cs-s', all[k]); s.classList.remove('play'); void s.offsetWidth; s.classList.add('play');
    }
    function groupOf(k) { return lists.indexOf(rows[k].closest('.pl-q')); }
    function open(k, from) { if (!pop.isOpen()) was = on; hold(true); full(k); pop.open(from); }
    function step(d) { var k = cur + d; if (!all[k]) return; if (groupOf(k) !== groupOf(cur)) team(groupOf(k), k); else show(k); full(k); RK.m.swap(all[k].children); }
    $('.pl-o', box).addEventListener('click', function () { open(cur, this); });
    before.addEventListener('click', function () { step(-1); });
    after.addEventListener('click', function () { step(1); });

    /* a link such as #use-contract-review opens that use case */
    function fromHash() {
      if (!/^#use-[a-z0-9-]+$/.test(location.hash)) return;
      var k = all.findIndex(function (a) { return '#' + a.id === location.hash; });
      if (k < 0) return;
      team(groupOf(k), k); $('#use-cases').scrollIntoView(); open(k, $('.pl-o', box));
    }
    sizers.push(measure); measure(); show(0); play.classList.toggle('off', still);
    if (still) hold(true);
    addEventListener('hashchange', fromHash); addEventListener('load', fromHash);
  })();

  /* who stays in control: slide (or tap) to hand each piece to the team; the next one opens */
  (function () {
    var items = $$('#ib>li');
    function open(k) { items.forEach(function (x, i) { x.classList.toggle('on', i === k); $('.ib-h', x).setAttribute('aria-expanded', i === k); }); }
    items.forEach(function (x, k) {
      var h = $('.ib-h', x), s = $('.ib-s', x);
      h.addEventListener('click', function () { open(x.classList.contains('on') ? -1 : k); });
      if (!s) return;
      var from = null, by = 0, moved = false, room = function () { return s.clientWidth - 56; };
      function put(v) { by = Math.max(0, Math.min(room(), v)); s.style.setProperty('--x', by); s.style.setProperty('--o', by / room() * 1.6); }
      function done() {
        s.classList.add('go'); put(room());
        setTimeout(function () {
          x.classList.add('done'); $('small', h).textContent = $('small', h).dataset.done;
          var next = items.findIndex(function (y) { return !y.classList.contains('done'); });
          setTimeout(function () { open(next < 0 ? k : next); if (next >= 0) $('.ib-h', items[next]).focus({ preventScroll: true }); }, still ? 0 : 900);
        }, still ? 0 : 350);
      }
      s.addEventListener('pointerdown', function (e) { from = e.clientX - by; moved = false; s.classList.remove('go', 'hint'); });
      s.addEventListener('pointermove', function (e) {
        if (from === null) return;
        if (!moved && Math.abs(e.clientX - from) > 6) { moved = true; s.setPointerCapture(e.pointerId); }
        if (moved) put(e.clientX - from);
      });
      function drop() { if (from === null) return; from = null; if (!moved) return; if (by > room() * 0.6) done(); else { s.classList.add('go'); put(0); } }
      s.addEventListener('pointerup', drop); s.addEventListener('pointercancel', drop);
      s.addEventListener('click', function () { if (!moved && !x.classList.contains('done')) done(); });
    });
    view($('#ib'), function (v) { var s = $('.ib-s', items[0]); if (v && s) s.classList.add('hint'); });
  })();

  /* systems: one after another sends its data to the assistant, until the reader picks one */
  (function () {
    var box = $('#or'), map = $('.or-m', box), svg = $('.or-l', box), c = $('.or-c', box), tabs = $$('button', map), panels = $$('.or-g>div', box), NS = 'http://www.w3.org/2000/svg';
    var cur = 0, timer = 0, seen = false, on = !still, paths = [];
    function el(t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); return svg.appendChild(e); }
    function draw() {
      svg.replaceChildren(); paths = [];
      var r = map.getBoundingClientRect(), m = c.getBoundingClientRect(), x = m.left + m.width / 2 - r.left, y = m.top + m.height / 2 - r.top;
      tabs.forEach(function (b) { var q = $('svg', b).getBoundingClientRect(); paths.push(el('path', { d: 'M' + (q.left + q.width / 2 - r.left) + ' ' + (q.top + q.height / 2 - r.top) + 'L' + x + ' ' + y })); });
      paths[cur].classList.add('on');
    }
    function send() {
      $$('circle', svg).forEach(function (d) { d.remove(); });
      if (still) return;
      var p = paths[cur], n = p.getTotalLength(), t0 = performance.now(), dot = el('circle', { r: 4 });
      (function f(t) { var k = clamp((t - t0) / 800), a = p.getPointAtLength(n * k); dot.setAttribute('cx', a.x); dot.setAttribute('cy', a.y); if (k < 1 && dot.isConnected) requestAnimationFrame(f); else dot.remove(); })(t0);
    }
    function show(k) {
      cur = k; RK.m.pick(tabs, panels, k);
      paths.forEach(function (p, i) { p.classList.toggle('on', i === k); });
      box.classList.remove('play'); void box.offsetWidth; box.classList.add('play'); send(); run();
    }
    function run() { clearTimeout(timer); if (on && seen) timer = setTimeout(function () { show((cur + 1) % tabs.length); }, 4200); }
    function pick(k) { on = false; show(k); }
    tabs.forEach(function (b, k) { b.addEventListener('click', function () { pick(k); }); });
    RK.m.keys(map, pick);
    sizers.push(draw); draw();
    var first = true;
    view(box, function (v) { seen = v; if (v && first) { first = false; show(cur); } else run(); });
  })();

  /* how we would start: each letter lights as it comes up the screen; the switch changes the example */
  (function () {
    var box = $('#mv'), tabs = $$('.rk-sw button', box), items = $$('li', box), words = $$('[data-o]', box);
    function pick(k) {
      RK.m.pick(tabs, null, k); $('#mvp').setAttribute('aria-labelledby', 'mvt' + k);
      words.forEach(function (w) { w.hidden = +w.dataset.o !== k; });
      RK.m.swap(words.filter(function (w) { return !w.hidden; }));
    }
    tabs.forEach(function (t, k) { t.addEventListener('click', function () { pick(k); }); });
    RK.m.keys(tabs[0].parentElement, pick);
    once(items, 0.6);
  })();

  /* founders: swipe the top card away to the left, or pull the one before it back */
  (function () {
    if (!$('#fk')) return;
    var box = $('#fk'), pile = $('ol', box), cards = $$('li', pile), back = $('.fk-p', box), next = $('.fk-x', box), num = $('.fk-c b', box);
    var cur = 0, from = null, y0 = 0, by = 0, held = null;
    function show(k) {
      cur = k;
      cards.forEach(function (c, i) {
        var d = i - k;
        c.className = d < 0 ? 'was' + (d === -1 ? ' was-1' : '') : d === 0 ? 'on' : d < 3 ? 'd' + d : '';
        c.inert = d !== 0;
      });
      num.textContent = k + 1; back.disabled = k === 0; next.disabled = k === cards.length - 1;
    }
    function step(d) { if (cards[cur + d]) show(cur + d); }
    back.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    pile.addEventListener('pointerdown', function (e) { if (e.isPrimary) { from = e.clientX; y0 = e.clientY; by = 0; held = null; } });
    pile.addEventListener('pointermove', function (e) {
      if (from === null) return;
      var x = e.clientX - from;
      if (!held) {
        if (Math.abs(x) < 8 || Math.abs(x) < Math.abs(e.clientY - y0)) return;
        held = x > 0 && cur ? cards[cur - 1] : cards[cur];
        pile.setPointerCapture(e.pointerId); pile.classList.add('drag');
      }
      /* the first and the last card give a little and come back */
      by = held === cards[cur] ? (x > 0 || cur === cards.length - 1 ? x * 0.2 : x) : Math.max(0, x);
      held.style.setProperty('--x', by);
    });
    function drop() {
      if (from === null) return;
      from = null;
      if (!held) return;
      pile.classList.remove('drag'); held.style.removeProperty('--x');
      if (held !== cards[cur]) { if (by > 56) step(-1); } else if (by < -56) step(1);
    }
    pile.addEventListener('pointerup', drop); pile.addEventListener('pointercancel', drop);
    pile.addEventListener('click', function (e) { if (held) { e.preventDefault(); held = null; } }, true);
    pile.addEventListener('dragstart', function (e) { e.preventDefault(); });
    show(0);
  })();
})();
