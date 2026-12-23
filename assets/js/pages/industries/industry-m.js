/* Industry pages on phones and tablets: what moves in each section. Runs only when that layout is on the page.
   Uses RK.m (ds/rk-about-m.js: scroll, swap, keys, pick) and RK.pop (ds/rk-pop.js). Styles: industry-m.css. */
(function () {
  'use strict';
  var main = document.querySelector('main.im');
  if (!main) return;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var still = RK.m.still, clamp = RK.m.clamp;
  /** Calls fn(true) when el comes into view and fn(false) when it leaves. */
  function view(el, fn, t) { new IntersectionObserver(function (e) { fn(e[e.length - 1].isIntersecting); }, { threshold: t || 0.35 }).observe(el); }
  var sizers = [];
  function size() { sizers.forEach(function (f) { f(); }); }
  var width = innerWidth;
  addEventListener('resize', function () { if (innerWidth !== width) { width = innerWidth; size(); } });
  if (document.fonts) document.fonts.ready.then(size);

  /* the problem: scrolling brings our answer over each team's day, then the next team */
  (function () {
    if (still) return;
    var box = $('#hv'), items = $$('.hv-l>li', box), marks = $$('.hv-n i', box), STEP = 300;
    function measure() {
      box.classList.remove('live');
      var h = Math.max.apply(null, items.map(function (x) { return x.offsetHeight; })) + 14;
      if (h > innerHeight - 100) return; /* too tall to hold still (a phone on its side): stays a list */
      box.style.setProperty('--h', h); box.style.setProperty('--n', items.length); box.style.setProperty('--step', STEP);
      box.classList.add('live'); draw();
    }
    function draw() {
      if (!box.classList.contains('live')) { items.forEach(function (x) { x.style.cssText = ''; x.children[0].style.cssText = x.children[1].style.cssText = ''; }); return; }
      var top = parseFloat(getComputedStyle(box.firstElementChild).top), at = (top - box.getBoundingClientRect().top) / STEP;
      items.forEach(function (x, i) {
        var p = at - i, last = i === items.length - 1, a = x.children[0], b = x.children[1];
        var come = i ? clamp((p + 0.12) / 0.24) : 1, help = clamp((p - 0.2) / 0.3), leave = last ? 0 : clamp((p - 0.88) / 0.2);
        marks[i].style.setProperty('--p', clamp(p));
        x.classList.toggle('on', come > 0 && leave < 1);
        x.style.opacity = Math.min(come, 1 - leave);
        x.style.transform = 'translateY(' + ((1 - come) * 48 - leave * 48) + 'px)';
        a.style.transform = 'scale(' + (1 - help * 0.03) + ')';
        b.style.opacity = clamp(help * 2);
        b.style.transform = 'translateY(' + (1 - help) * 72 + 'px)';
      });
    }
    sizers.push(measure); measure(); RK.m.scroll(draw);
  })();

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

  /* how we would start: the line and the letters follow the scroll; the switch changes the example */
  (function () {
    var box = $('#mv'), tabs = $$('.rk-sw button', box), items = $$('li', box), words = $$('[data-o]', box);
    function pick(k) {
      RK.m.pick(tabs, null, k); $('#mvp').setAttribute('aria-labelledby', 'mvt' + k);
      words.forEach(function (w) { w.hidden = +w.dataset.o !== k; });
      RK.m.swap(words.filter(function (w) { return !w.hidden; }));
    }
    tabs.forEach(function (t, k) { t.addEventListener('click', function () { pick(k); }); });
    RK.m.keys(tabs[0].parentElement, pick);
    if (still) { items.forEach(function (x) { x.classList.add('on'); x.style.setProperty('--q', 1); }); return; }
    RK.m.scroll(function () {
      var y = innerHeight * 0.6;
      items.forEach(function (x) { var r = x.getBoundingClientRect(); x.classList.toggle('on', r.top < y); x.style.setProperty('--q', clamp((y - r.top - 56) / (r.height - 56))); });
    });
  })();

  /* founders: each need inks in word by word as it comes up the screen */
  (function () {
    if (still) return;
    var heads = $$('#ik h3');
    heads.forEach(function (h) {
      var words = h.textContent.split(' ');
      h.replaceChildren.apply(h, words.reduce(function (l, w, i) { var s = document.createElement('span'); s.textContent = w; if (i) l.push(' '); l.push(s); return l; }, []));
    });
    RK.m.scroll(function () {
      heads.forEach(function (h) {
        var r = h.getBoundingClientRect(), k = clamp((innerHeight * 0.84 - r.top) / (innerHeight * 0.3)), n = h.children.length;
        [].forEach.call(h.children, function (s, i) { s.classList.toggle('on', i < Math.ceil(k * n)); });
      });
    });
  })();
})();
