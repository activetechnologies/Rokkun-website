/* Case studies: the filters on the overview, steps and the hundred parts in the stories, and the name request on all of them. */
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* the project in short: rows that open, one at a time */
  all('.ks-rows button').forEach(function (b, i, rows) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      rows.forEach(function (x) { var on = open && x === b; x.setAttribute('aria-expanded', String(on)); x.closest('li').classList.toggle('on', on); });
    });
  });

  /* the filters: client, industry and offering. An option shows how many projects it would leave; without any it is left out.
     The address keeps the choice (?client=startup&industry=healthcare&offering=ai-engineering&page=2), so a view can be shared */
  var grid = document.querySelector('.ks-g');
  if (grid) (function () {
    var cards = all('.ks-c', grid), picks = all('.ks-pick'), count = document.getElementById('ks-count'), clear = document.getElementById('ks-clear'), now = document.querySelector('.ks-now'), none = { client: '', industry: '', offering: '' }, on = Object.assign({}, none), page = 1;
    var pages = RK.pages(document.querySelector('.st-pages'), function (to) { page = to; apply(false); keep(); pages.top(now, cards.find(function (c) { return !c.hidden; }).querySelector('h3 a')); });
    function keep() {
      var q = Object.keys(on).filter(function (k) { return on[k]; }).map(function (k) { return k + '=' + on[k]; }).concat(page > 1 ? 'page=' + page : []).join('&');
      try { history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash); } catch (e) { /* a preview without an address */ }
    }
    function fits(c, w) { return Object.keys(w).every(function (k) { return !w[k] || c.dataset[k].split(' ').includes(w[k]); }); }
    function apply(move) {
      var old = new Map(), any = on.client || on.industry || on.offering;
      if (move && !calm) cards.forEach(function (c) { if (!c.hidden) old.set(c, c.getBoundingClientRect()); });
      var hits = cards.filter(function (c) { return fits(c, on); }), at = pages.draw(hits.length, page), show = hits.slice(at.from, at.to);
      page = at.page;
      cards.forEach(function (c) { c.hidden = !show.includes(c); });
      show.forEach(function (c, i) { c.classList.toggle('flip', i % 2 === 1); });
      picks.forEach(function (p) {
        var k = p.dataset.pick, name = p.querySelector('.ks-pick-b b');
        all('[data-v]', p).forEach(function (b) {
          var w = Object.assign({}, on), v = b.dataset.v, n; w[k] = v; n = cards.filter(function (c) { return fits(c, w); }).length;
          b.querySelector('small').textContent = n; b.parentNode.hidden = !n; b.setAttribute('aria-pressed', String(v === on[k]));
          if (v === on[k]) name.textContent = v ? b.querySelector('b').textContent : name.dataset.all;
        });
        all('.ks-pick-p>div', p).forEach(function (g) { g.hidden = !g.querySelector('li:not([hidden])'); });
        p.classList.toggle('on', !!on[k]);
      });
      count.textContent = hits.length === 1 ? count.dataset.one : count.dataset.many.replace('{n}', hits.length);
      clear.hidden = !any;
      if (!move) return;
      keep();
      if (calm) return;
      show.forEach(function (c, i) {
        var a = old.get(c), b = c.getBoundingClientRect();
        if (b.top > innerHeight * 1.5) return;
        c.animate(a && Math.abs(a.top - b.top) < innerHeight ? [{ transform: 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px)' }, { transform: 'none' }] : [{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'none' }],
          { duration: 600, delay: a ? 0 : Math.min(i, 5) * 60, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      });
    }
    function toggle(p, show) { p.querySelector('.ks-pick-p').hidden = !show; p.querySelector('.ks-pick-b').setAttribute('aria-expanded', String(show)); }
    function shut(but) { picks.forEach(function (p) { if (p !== but) toggle(p, false); }); }
    picks.forEach(function (p) {
      var b = p.querySelector('.ks-pick-b'), panel = p.querySelector('.ks-pick-p');
      b.addEventListener('click', function () { shut(p); toggle(p, panel.hidden); });
      all('[data-v]', p).forEach(function (o) { o.addEventListener('click', function () { on[p.dataset.pick] = o.dataset.v; page = 1; toggle(p, false); b.focus({ preventScroll: true }); apply(true); }); });
      p.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !panel.hidden) { toggle(p, false); b.focus(); return; }
        var d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return;
        e.preventDefault(); if (panel.hidden) { shut(p); toggle(p, true); }
        var l = all('li:not([hidden]) [data-v]', p), i = l.indexOf(document.activeElement); l[i < 0 ? 0 : (i + d + l.length) % l.length].focus();
      });
      p.addEventListener('focusout', function (e) { if (e.relatedTarget && !p.contains(e.relatedTarget)) toggle(p, false); });
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.ks-pick')) shut(); });
    clear.addEventListener('click', function () { on = Object.assign({}, none); page = 1; apply(true); picks[0].querySelector('.ks-pick-b').focus({ preventScroll: true }); });
    var from = new URLSearchParams(location.search);
    picks.forEach(function (p) { var k = p.dataset.pick, v = from.get(k); if (v && all('[data-v]', p).some(function (b) { return b.dataset.v === v; })) on[k] = v; });
    if (!cards.some(function (c) { return fits(c, on); })) on = Object.assign({}, none);
    page = parseInt(from.get('page'), 10) || 1;
    apply(false);
  })();

  /* steps with a picture: click or arrow keys */
  all('[data-play]').forEach(function (p) {
    var t = all('[role=tab]', p), v = p.querySelector('[role=tabpanel]');
    function go(i, focus) {
      t.forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      p.dataset.s = i; v.setAttribute('aria-labelledby', t[i].id); if (focus) t[i].focus();
    }
    t.forEach(function (b, i) {
      b.addEventListener('click', function () { go(i); });
      b.addEventListener('keydown', function (e) { var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go((i + d + t.length) % t.length, true); } });
    });
  });

  /* once in view: the hundred parts go from before to after, the layers of the build land */
  function seen(el, f) { if (calm) return; new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); f(); } }, { threshold: .45 }).observe(el); }
  all('[data-parts]').forEach(function (p) {
    var b = all('button', p), n = all('[data-a]', p), run = 0;
    function go(s, slow) {
      var id = ++run, t0 = performance.now();
      p.dataset.s = s; b.forEach(function (x, i) { x.setAttribute('aria-pressed', String(i === s)); });
      n.forEach(function (x) {
        var from = +x.textContent, to = +(s ? x.dataset.b : x.dataset.a);
        if (calm || !slow) { x.textContent = to; return; }
        requestAnimationFrame(function f(t) { if (id !== run) return; var k = Math.min(1, Math.max(0, (t - t0) / 700)); x.textContent = Math.round(from + (to - from) * k); if (k < 1) requestAnimationFrame(f); });
      });
    }
    b.forEach(function (x, i) { x.addEventListener('click', function () { go(i, true); }); });
    if (!calm) { go(0, false); seen(p, function () { var id = run; setTimeout(function () { if (id === run) go(1, true); }, 900); }); }
  });
  all('.ks-c').forEach(function (c) { seen(c, function () { c.classList.add('go'); }); });
  all('.ks-lay').forEach(function (l) { seen(l, function () { l.classList.add('go'); }); });

  /* the name request. It goes the way of the contact form (worker/index.ts, POST /api/enquiry) with the project in the message */
  var root = document.getElementById('ks-pop'); if (!root) return;
  var pop = RK.pop(root), names = JSON.parse(root.dataset.cases), f = root.querySelector('form'), d = f.dataset, el = f.elements, say = document.getElementById('ks-s'), cur;
  function msg(t, bad, at) {
    say.textContent = t; say.classList.toggle('bad', !!bad); all('[aria-invalid]', f).forEach(function (x) { x.removeAttribute('aria-invalid'); });
    if (at) { at.setAttribute('aria-invalid', 'true'); at.focus(); }
  }
  all('.ks-ask').forEach(function (b) {
    b.addEventListener('click', function () {
      cur = names[b.dataset.ask]; root.querySelector('[data-title]').textContent = cur[0]; root.querySelector('[data-industry]').textContent = cur[1];
      root.classList.remove('sent'); msg(''); pop.open(b);
    });
  });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var b = f.querySelector('button'), mail = el.email.value.trim();
    if (b.disabled) return;
    if (!el.name.value.trim()) return msg(d.missing, true, el.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return msg(d.bad, true, el.email);
    b.disabled = true; msg(d.sending);
    fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      name: el.name.value.trim(), email: mail, company: el.company.value.trim(), need: d.need, website: el.website.value,
      message: d.message.replace('{title}', cur[0]).replace('{industry}', cur[1]) + (el.why.value.trim() ? '\n\n' + el.why.value.trim() : '') }) })
      .then(function (r) { return r.json(); }).catch(function () { return {}; }).then(function (o) {
        b.disabled = false;
        if (o.sent || o.preview) { root.classList.add('sent'); return msg((o.sent ? d.done : d.preview).replace('{email}', mail)); }
        if (o.error === 'email_domain') return msg(d.nomail, true, el.email);
        msg(o.error === 'invalid' ? d.bad : d.failed, true);
      });
  });
})();
