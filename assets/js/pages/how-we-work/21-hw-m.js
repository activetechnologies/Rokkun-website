/* How we work on phones and tablets (23 Dec 2026, built from the ground up): one block per section, in page order.
   Helpers: ds/rk-about-m.js (RK.m), ds/rk-pop.js (drawers). Runs with the phone layout only. Styles: css/pages/how-we-work/13-hw-m.css. */
(function () {
  'use strict';
  if (!document.querySelector('.hm') || !window.RK || !RK.m) return;
  var m = RK.m, $ = function (id) { return document.getElementById(id); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function seen(el, fn, part) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: part });
    io.observe(el);
  }
  function only(list, k) { list.forEach(function (x, i) { x.classList.toggle('on', i === k); }); }

  /* four habits: a stack of cards. Swipe the front one either way, or use the arrows */
  var deck = $('hmK'), stack = $$('li', deck), dots = $$('.hm-kc i'), order = stack.map(function (c, i) { return i; }), drag = null;
  function lay() {
    order.forEach(function (k, r) {
      var c = stack[k];
      c.style.setProperty('--r', r); c.style.zIndex = stack.length - r; c.style.transform = '';
      c.classList.toggle('on', !r); c.inert = r > 0;
    });
    only(dots, order[0]);
    $('hmKn').textContent = order[0] + 1;
  }
  function drawing(c) {
    if (m.still) return;
    $$('svg>:not(.t)', c).forEach(function (p, i) {
      var n = Math.ceil(p.getTotalLength()) + 2, late = p.classList.contains('d') ? 500 : i * 60;
      p.animate([{ strokeDasharray: n, strokeDashoffset: n }, { strokeDasharray: n, strokeDashoffset: 0 }], { duration: 900, delay: late, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    });
  }
  /* next: the front card slides off to the side and goes to the back. Previous: the back card slides in on top */
  function deal(by, from) {
    var c, side = innerWidth;
    if (by > 0) { c = stack[order[0]]; order.push(order.shift()); } else { order.unshift(order.pop()); c = stack[order[0]]; }
    lay();
    if (!m.still) {
      if (by > 0) {
        c.style.zIndex = stack.length + 1;
        c.animate([{ transform: 'translate3d(' + from + 'px,0,0) rotate(' + from / 40 + 'deg)' }, { transform: 'translate3d(' + -side + 'px,0,0) rotate(-8deg)' }], { duration: 340, easing: 'cubic-bezier(.4,0,.6,1)' }).onfinish = function () {
          if (!c.classList.contains('on')) c.style.zIndex = stack.length - order.indexOf(stack.indexOf(c));
          c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
        };
        c.classList.add('leave'); setTimeout(function () { c.classList.remove('leave'); }, 340);
      } else c.animate([{ transform: 'translate3d(' + -side + 'px,0,0) rotate(-8deg)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    drawing(stack[order[0]]);
  }
  $('hmK0').addEventListener('click', function () { deal(-1, 0); });
  $('hmK1').addEventListener('click', function () { deal(1, 0); });
  deck.addEventListener('pointerdown', function (e) {
    var c = stack[order[0]];
    if (c.contains(e.target) && e.isPrimary && !e.button) drag = { c: c, x: e.clientX, y: e.clientY, t: performance.now(), d: 0, on: false };
  });
  addEventListener('pointermove', function (e) {
    if (!drag || !e.isPrimary) return;
    var x = e.clientX - drag.x, y = e.clientY - drag.y;
    if (!drag.on) {
      if (Math.abs(x) < 8 && Math.abs(y) < 8) return;
      if (Math.abs(x) <= Math.abs(y)) { drag = null; return; }
      drag.on = true; drag.c.classList.add('drag');
    }
    drag.d = x;
    drag.c.style.transform = 'translate3d(' + x + 'px,0,0) rotate(' + (x / 40).toFixed(2) + 'deg)';
  }, { passive: true });
  function drop(e) {
    var g = drag;
    drag = null;
    if (!g || !g.on) return;
    var fast = g.d / Math.max(1, performance.now() - g.t), far = g.c.offsetWidth * .22;
    g.c.classList.remove('drag');
    if (e.type === 'pointerup' && (g.d < -far || fast < -.45)) deal(1, g.d);
    else if (e.type === 'pointerup' && (g.d > far || fast > .45)) deal(-1, 0);
    else lay();
    deck.dataset.moved = '1'; setTimeout(function () { delete deck.dataset.moved; }, 50);
  }
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  deck.addEventListener('dragstart', function (e) { e.preventDefault(); });
  deck.addEventListener('click', function (e) { if (deck.dataset.moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  deck.classList.add('go');
  lay();
  /* on arrival the drawing draws itself and the card leans to the left once, to show that it moves */
  if (!m.still) seen(deck, function () {
    drawing(stack[order[0]]);
    if (!drag) stack[order[0]].animate([{ transform: 'none' }, { transform: 'translate3d(-32px,0,0) rotate(-1.5deg)' }, { transform: 'none' }], { duration: 1100, delay: 700, easing: 'cubic-bezier(.4,0,.6,1)' });
  }, .5);

  /* Rokkun MOVE: while the screen holds, scrolling fills the word; a full letter passes its gate */
  var track = $('hmT'), stage = track.firstElementChild, letters = $$('#hmW button'), parts = $$('.hm-st article'), step = -1, base = 80, intro = track.previousElementSibling, after = $('hmMn'), word = $('hmW'), eased = 0;
  /* the block holds in the middle of the screen; if it is taller than the screen, nothing holds and the letters are tabs */
  function held() { return !track.classList.contains('flat'); }
  function place() {
    var tall = document.documentElement.clientHeight, own = stage.offsetHeight;
    track.classList.toggle('flat', own + 72 > tall || innerWidth <= 980); /* phones never hold the page (Akshay, 24 Dec 2026) */
    base = 72 + Math.max(0, Math.round((tall - 72 - own) / 2));
    stage.style.top = base + 'px';
  }
  place(); addEventListener('resize', place); if (document.fonts) document.fonts.ready.then(place);
  function goStep(k) {
    if (k === step) return;
    step = k;
    m.pick(letters, parts, k);
  }
  function fill(v) { /* v: 0 to 4 letters */
    letters.forEach(function (b, i) {
      var f = m.clamp((v - i) / .8);
      b.style.setProperty('--f', f.toFixed(3)); b.classList.toggle('ok', f === 1);
    });
  }
  function jump(k) {
    /* the screen is held, so the page can move at once and only the letters and the text are seen to change */
    word.classList.add('tap'); clearTimeout(eased); eased = setTimeout(function () { word.classList.remove('tap'); }, 700);
    if (held()) scrollTo({ top: track.getBoundingClientRect().top + scrollY - base + (track.offsetHeight - stage.offsetHeight) * (k + .85) / 4, behavior: 'instant' });
    else { goStep(k); fill(k + 1); }
  }
  letters.forEach(function (b, i) { b.style.setProperty('--n', i); b.addEventListener('click', function () { jump(i); }); });
  m.keys(word, jump);
  goStep(0);
  if (!held()) fill(1);
  m.scroll(function () {
    var on = held(), r = track.getBoundingClientRect(), room = r.height - stage.offsetHeight, gone = base - r.top;
    var html = document.documentElement, pin = on && gone > -innerHeight * .4 && gone < room + innerHeight * .1;
    if (pin !== html.classList.contains('ab-pin')) { html.classList.toggle('ab-pin', pin); dispatchEvent(new Event('scroll')); /* the chapter bar steps aside at once */ }
    /* only the MOVE block shows while it holds; above and below it fade with the scroll */
    intro.style.opacity = on ? m.clamp((-gone - 16) / 140).toFixed(2) : '';
    after.style.opacity = on ? m.clamp((gone - room) / 120).toFixed(2) : '';
    if (!on) return;
    var v = m.clamp(gone / room) * 4;
    fill(v); goStep(Math.min(3, Math.floor(v)));
  });
  var full = RK.pop($('hmS')), sheets = $$('.hm-sd');
  $$('.hm-st .btn').forEach(function (b, i) {
    b.addEventListener('click', function () {
      sheets.forEach(function (s, j) { s.hidden = j !== i; });
      full.open(b);
    });
  });

  /* four ways: one card out of the wallet at a time */
  var cards = $$('#hmL article');
  cards.forEach(function (c) {
    c.querySelector('button').addEventListener('click', function () {
      var open = !c.classList.contains('on');
      cards.forEach(function (x) { x.classList.toggle('on', x === c && open); x.querySelector('button').setAttribute('aria-expanded', x === c && open); });
      /* a longer card closing above can carry this one off the top of the screen */
      if (open) setTimeout(function () { var t = c.getBoundingClientRect().top; if (t < 84) scrollBy({ top: t - 92, behavior: m.still ? 'auto' : 'smooth' }); }, m.still ? 0 : 580);
    });
  });
  var pricing = RK.pop($('obp')), plan = $('hmO'), sides = $$('.rk-sw button', plan);
  sides.forEach(function (b) {
    b.addEventListener('click', function () {
      plan.dataset.s = b.dataset.s;
      sides.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    });
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#obp"]');
    if (a) { e.preventDefault(); pricing.open(a); }
  });
  function hash() { if (location.hash === '#obp') { $('ways').scrollIntoView(); pricing.open(cards[0].querySelector('.ab-lk')); } }
  addEventListener('hashchange', hash); hash();

  /* the rhythm: a ring for each meeting */
  var dial = $('hmD'), rings = $$('g', dial), days = $$('text', dial), often = $$('.ct span', dial), names = $$('.nm b', dial), notes = $$('.tx>div', dial), meeting = 0;
  function meet(k) {
    k = (k + rings.length) % rings.length;
    names[meeting].style.setProperty('--x', k > meeting ? '-24px' : '24px');
    names[k].style.setProperty('--x', k > meeting ? '24px' : '-24px');
    void names[k].offsetWidth;
    meeting = k;
    [rings, often, names, notes].forEach(function (l) { only(l, k); });
    var hit = $$('path', rings[k]).map(function (p) { return p.classList.contains('h'); });
    days.forEach(function (d, i) { d.classList.toggle('on', hit[i]); });
  }
  rings.forEach(function (g, i) { g.addEventListener('click', function () { meet(i); }); });
  $('hmD0').addEventListener('click', function () { meet(meeting - 1); });
  $('hmD1').addEventListener('click', function () { meet(meeting + 1); });
  meet(0);
  if (!m.still) { dial.classList.add('wait'); seen(dial, function () { dial.classList.remove('wait'); }, .4); }

  /* the people: the halves meet as the pair comes up the screen */
  var sets = $$('.hm-pr'), who = $$('#hmA button'), pairs = $$('.hm-pr li');
  function join() {
    if (m.still) return;
    pairs.forEach(function (li) {
      var b = li.getBoundingClientRect();
      if (!b.height || b.top > innerHeight + 200) return;
      var p = m.clamp((innerHeight * .96 - b.top) / (innerHeight * .26));
      li.style.setProperty('--j', (1 - Math.pow(1 - p, 2)).toFixed(3));
      li.classList.toggle('apart', p < .9);
    });
  }
  who.forEach(function (b, i) {
    b.addEventListener('click', function () {
      who.forEach(function (x, j) { x.setAttribute('aria-pressed', j === i); sets[j].hidden = j !== i; });
      join(); m.swap(sets[i].children);
    });
  });
  m.scroll(join);

  /* the checks: the change runs down the list; the tests fail once and send it back to review */
  var run = $('hmC'), rows = $$('li', run), said = $('hmCf'), again = $('hmCr'), timer = 0;
  var words = run.dataset, script = [[0, 1], [1, 1], [2, 1], [3, 0], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1]];
  function open(k) {
    rows.forEach(function (r, i) { r.classList.toggle('on', i === k); r.querySelector('button').setAttribute('aria-expanded', i === k); });
  }
  function mark(k, state) {
    rows[k].classList.remove('ok', 'run', 'bad');
    if (state) rows[k].classList.add(state);
    rows[k].querySelector('em').textContent = state === 'run' ? words.run : k === 6 ? words.live : words.pass;
  }
  function done() { clearTimeout(timer); rows.forEach(function (r, i) { mark(i, 'ok'); }); said.textContent = ''; again.hidden = false; }
  function play() {
    var at = -1;
    clearTimeout(timer); again.hidden = true; said.textContent = '';
    rows.forEach(function (r, i) { mark(i, ''); });
    (function next() {
      if (at >= 0) {
        var was = script[at];
        mark(was[0], was[1] ? 'ok' : 'bad');
        if (!was[1]) said.textContent = said.dataset.t;
        if (at === 5) said.textContent = '';
      }
      if (++at === script.length) { again.hidden = false; return; }
      timer = setTimeout(function () {
        mark(script[at][0], 'run'); open(script[at][0]);
        timer = setTimeout(next, 1900);
      }, at && !script[at - 1][1] ? 1300 : 250);
    })();
  }
  rows.forEach(function (r, i) { r.querySelector('button').addEventListener('click', function () { done(); open(r.classList.contains('on') ? -1 : i); }); });
  again.addEventListener('click', play);
  /* the open row changes height, so the list keeps the height of its tallest state */
  var list = run.querySelector('ol');
  function room() { list.style.minHeight = 16 + 48 * rows.length + Math.max.apply(null, $$('.b>div', run).map(function (x) { return x.scrollHeight; })) + 'px'; }
  room(); addEventListener('resize', room); if (document.fonts) document.fonts.ready.then(room);
  if (m.still) again.hidden = true; else seen(run, play, .5);

  /* the handover: five rising steps */
  var own = $('hmN'), ups = $$('.up button', own), tells = $$('.pn>div', own);
  function moment(k) { m.pick(ups, tells, k); m.swap(tells[k].children); }
  ups.forEach(function (b, i) { b.addEventListener('click', function () { moment(i); }); });
  m.keys(own.querySelector('.up'), moment);
  m.pick(ups, tells, 0);
  if (!m.still) { own.classList.add('wait'); seen(own, function () { own.classList.remove('wait'); }, .3); }

  /* questions: one open at a time; #faq-N opens that one */
  var qs = $$('#hmF .fq-i');
  function ask(q, open) {
    qs.forEach(function (x) { var on = x === q && open; x.classList.toggle('open', on); x.querySelector('.fq-b').setAttribute('aria-expanded', on); });
  }
  qs.forEach(function (q) { q.querySelector('.fq-b').addEventListener('click', function () { ask(q, !q.classList.contains('open')); }); });
  function toAsk() {
    var q = /^#faq-\d+$/.test(location.hash) && $(location.hash.slice(1));
    if (q) { ask(q, true); setTimeout(function () { q.scrollIntoView({ block: 'center', behavior: m.still ? 'auto' : 'smooth' }); }, 60); }
  }
  $$('a[href^="#faq-"]').forEach(function (a) { a.addEventListener('click', function () { if (location.hash === a.hash) setTimeout(toAsk, 0); }); });
  addEventListener('hashchange', toAsk); toAsk();

  /* the last card: a field of working days that fills week by week; demo days shine */
  var cv = $('hmE'), x = cv.getContext('2d'), W, H, cells = [], n = 0, raf = 0, last = 0, owed = 0;
  function box(px, py, s, r) { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + s, py, px + s, py + s, r); x.arcTo(px + s, py + s, px, py + s, r); x.arcTo(px, py + s, px, py, r); x.arcTo(px, py, px + s, py, r); x.closePath(); }
  function draw() {
    x.clearRect(0, 0, W, H);
    cells.forEach(function (k) {
      box(k.x - 4.5, k.y - 4.5, 9, 2.5);
      if (k.f) { x.fillStyle = k.demo ? 'rgba(56,106,248,' + .42 * k.f + ')' : 'rgba(127,166,251,' + .16 * k.f + ')'; x.fill(); }
      x.strokeStyle = 'rgba(23,44,80,.07)'; x.lineWidth = 1; x.stroke();
      if (!k.g) return;
      var g = x.createLinearGradient(k.x - 9, 0, k.x + 9, 0);
      g.addColorStop(0,'#143DB2'); g.addColorStop(1, '#386AF8');
      box(k.x - 7, k.y - 7, 14, 4); x.globalAlpha = k.g; x.strokeStyle = g; x.lineWidth = 1.5; x.stroke(); x.globalAlpha = 1;
    });
  }
  function size() {
    var d = Math.min(2, devicePixelRatio || 1), s = cv.clientWidth < 700 ? 24 : 30;
    W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    cells = [];
    for (var i = 0; i * s < W; i++) for (var j = 0; j * s < H; j++) if (j % 7 < 5) cells.push({ x: i * s + s / 2, y: j * s + s / 2, o: i * 5 + j % 7, demo: j % 7 === 3, f: 0, g: 0 });
    cells.sort(function (a, b) { return a.o - b.o; });
    n = m.still ? cells.length : Math.floor(cells.length * .35);
    cells.forEach(function (k, i) { k.f = i < n ? 1 : 0; });
    draw();
  }
  function loop(t) {
    var dt = Math.min(50, t - last); last = t; owed += dt;
    for (; owed > 70; owed -= 70) {
      if (n < cells.length) { var k = cells[n++]; k.f = .01; k.g = k.demo ? 1 : 0; }
      else { cells.forEach(function (c) { c.f = c.g = 0; }); n = 0; }
    }
    cells.forEach(function (c) { if (c.f) c.f = Math.min(1, c.f + dt / 500); if (c.g) c.g = Math.max(0, c.g - dt / 1600); });
    draw(); raf = requestAnimationFrame(loop);
  }
  addEventListener('resize', size); size();
  if (!m.still) new IntersectionObserver(function (es) {
    cancelAnimationFrame(raf);
    if (es[0].isIntersecting) raf = requestAnimationFrame(function (t) { last = t; loop(t); });
  }).observe(cv);
})();
