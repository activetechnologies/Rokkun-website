/* Counts visits with Google Analytics, on the live site only, and keeps the visit note that comes with an enquiry (docs/ANALYTICS.md).
   Visitors in the EU, the UK and the countries with the same rule are asked first, for each of the two: nothing from Google loads and nothing is noted
   before they accept. Elsewhere both start by themselves. "Cookie settings" at the foot of every page opens the question again. The answer is kept in the browser for a year.
   A staging page never counts, and notes only after a yes; add ?cookies=ask to its address to see the question. */
(function () {
  'use strict';
  var me = document.getElementById('ck-js'), id = me.dataset.id, KEY = 'rk-visits', YEAR = 31536e6, card = null, back = null, started = false;

  function saved() {
    try { var a = JSON.parse(localStorage.getItem(KEY)); return a && Date.now() - a.at < YEAR ? a : null; } catch (e) { return null; }
  }

  /* Google's script is large, so it waits until the page is done: the visitor's first move, or 2.5 seconds after loading. */
  function start() {
    if (!id) return;
    window['ga-disable-' + id] = false;
    if (started) return;
    started = true;
    var moves = ['pointerdown', 'keydown', 'scroll', 'touchstart'], timer;
    function load() {
      clearTimeout(timer);
      moves.forEach(function (m) { removeEventListener(m, load); });
      if (window['ga-disable-' + id]) { started = false; return; }
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      // with `set`, before `config`: our property ignores the same settings when `config` carries them (measured 25 Dec 2026)
      window.gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 34128000, cookie_flags: 'SameSite=Lax;Secure' }); // 13 months
      window.gtag('js', new Date());
      window.gtag('config', id);
      var s = document.createElement('script');
      s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.appendChild(s);
    }
    function wait() {
      timer = setTimeout(load, 2500);
      moves.forEach(function (m) { addEventListener(m, load, { passive: true }); });
    }
    if (document.readyState === 'complete') wait(); else addEventListener('load', wait);
  }

  function stop() {
    if (!id) return;
    window['ga-disable-' + id] = true;
    document.cookie.split('; ').forEach(function (c) {
      var name = c.split('=')[0];
      if (!/^_ga(_|$)/.test(name)) return;
      ['', ';domain=' + location.hostname, ';domain=.' + location.hostname].forEach(function (d) { document.cookie = name + '=;path=/;max-age=0' + d; });
    });
  }

  function close() {
    if (!card) return;
    card.remove(); card = null;
    document.documentElement.classList.remove('ck-on');
    if (back) back.focus({ preventScroll: true });
    back = null;
  }

  function answer(ok, note) {
    try { localStorage.setItem(KEY, JSON.stringify({ ok: ok, note: note, back: note, paper: note, at: Date.now() })); } catch (e) { /* storage is off: asked again on the next page */ }
    close();
    if (ok) start(); else stop();
    if (note) keep(); else forget();
  }

  /* The visit note: how they found us, the pages they read, how often they came. It stays in this browser. rkVisit() gives it to a form on Send. Only
     from then on does the browser tell us about later visits (POST /api/visit), by the note's random number, until we don't know it or they say no. */
  var NOTE = 'rk-visit', PAUSE = 18e5, noting = false;
  function read() { try { return JSON.parse(localStorage.getItem(NOTE)); } catch (e) { return null; } }
  function write(n) { try { if (n) localStorage.setItem(NOTE, JSON.stringify(n)); else localStorage.removeItem(NOTE); } catch (e) { /* storage is off: no note */ } }
  function tell(body) { return fetch('/api/visit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }

  /* where this visit came from: the campaign in the address, else the other website. Never the rest of either address. */
  function source() {
    var q = new URLSearchParams(location.search), u = ['utm_source', 'utm_medium', 'utm_campaign'].map(function (k) { return q.get(k); }).filter(Boolean).join(', '), host = '';
    try { host = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch (e) { /* typed or bookmarked */ }
    return (u || (host === location.hostname.replace(/^www\./, '') ? '' : host)).slice(0, 120);
  }
  function page(n) { if (n.pages.indexOf(location.pathname) < 0) n.pages = n.pages.concat(location.pathname).slice(-20); n.last = Date.now(); return n; }

  /* the random number is what makes a later visit known. A yes to the question before 26 Dec 2026, which did not say so (no `back`), gives none */
  function number(n) {
    var a = saved();
    if (!n.id && (!a || a.back)) n.id = Array.from(crypto.getRandomValues(new Uint8Array(16)), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    return n;
  }

  function keep() {
    var n = read(), now = Date.now();
    if (noting) { if (n) write(number(n)); return; }
    noting = true;
    if (!n || n.forget || now - n.last > YEAR) {
      n = { since: now, at: now, last: now, visits: 1, found: source(), first: location.pathname, before: [], pages: [] };
    } else if (now - n.last > PAUSE) { // half an hour without a page: a new visit
      n.before = n.before.concat(n.pages).filter(function (p, i, l) { return l.lastIndexOf(p) === i; }).slice(-20);
      n.pages = []; n.at = now; n.visits++; n.told = 0;
    }
    n.last = now; n.at = n.at || now;
    write(number(n));
    // read, not only opened: five seconds in view
    var left = 5, t = setInterval(function () {
      if (!noting) { clearInterval(t); return; }
      if (document.visibilityState !== 'visible' || --left > 0) return;
      clearInterval(t);
      var x = read(); if (x && !x.forget) write(page(x));
    }, 1000);
  }
  function forget() {
    noting = false;
    var n = read();
    if (!n) return;
    if (!n.sent || !n.id) { write(null); return; }
    n = { id: n.id, sent: true, forget: true }; write(n); // kept until we have heard it, then gone
    tell({ id: n.id, forget: true }).then(function (r) { if (r) write(null); });
  }
  document.addEventListener('visibilitychange', function () {
    var n = noting && document.visibilityState === 'hidden' && read();
    if (!n || !n.sent || n.told === n.pages.length || !n.pages.length) return;
    var many = n.pages.length;
    tell({ id: n.id, at: new Date(n.at).toISOString(), pages: n.pages }).then(function (r) {
      var x = read(); if (!r || !x || x.id !== n.id || x.forget) return;
      if (r.known) x.told = many; else delete x.sent;
      write(x);
    });
  });
  /* a yes to the question before 30 Dec 2026 was for enquiries only (no `paper`): a white paper request then goes without the note */
  window.rkVisit = function (what) {
    var n = noting && read(), a = saved();
    if (!n || n.forget || (what === 'paper' && a && !a.paper)) return null;
    n = page(n); n.sent = !!n.id; n.told = n.pages.length; write(n);
    return { id: n.id, at: new Date(n.at).toISOString(), since: new Date(n.since).toISOString(), visits: n.visits, found: n.found, first: n.first, pages: n.before.concat(n.pages).filter(function (p, i, l) { return l.lastIndexOf(p) === i; }).slice(-20) };
  };

  function ask(from) {
    if (card) { card.focus(); return; }
    var css = document.createElement('link');
    function show() {
      if (card) return;
      card = document.getElementById('ck-t').content.firstElementChild.cloneNode(true);
      card.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ck]'); if (!b) return;
        var more = card.querySelector('.ck-c'), box = function (k) { return card.querySelector('[name=' + k + ']'); }, yes = card.querySelector('[data-ck=yes]');
        if (b.dataset.ck === 'choose') {
          var was = saved() || {};
          box('ok').checked = was.ok === true; box('note').checked = was.note === true;
          more.hidden = false; b.setAttribute('aria-expanded', 'true'); yes.textContent = yes.dataset.save; box('ok').focus();
        } else if (b.dataset.ck === 'no') answer(false, false);
        else if (more.hidden) answer(true, true);
        else answer(box('ok').checked, box('note').checked);
      });
      document.body.insertBefore(card, document.body.firstChild); // first in the page, so the Tab key reaches it first
      document.documentElement.classList.add('ck-on');
      if (from) { back = from; card.focus({ preventScroll: true }); }
    }
    if (document.getElementById('ck-css')) { show(); return; }
    css.id = 'ck-css'; css.rel = 'stylesheet'; css.href = me.dataset.css; css.onload = show;
    document.head.appendChild(css);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ck-open]');
    if (b) ask(b);
  });

  var said = saved(), old = read();
  if (said ? !said.note : navigator.globalPrivacyControl) forget(); else if (old && old.forget) forget();
  if (said && said.note) keep();
  if (!id) { if (/[?&]cookies=ask\b/.test(location.search)) ask(); return; }
  if (said) { if (said.ok) start(); return; }
  if (navigator.globalPrivacyControl) return; // the browser itself says no: respected without a question
  // the Worker says whether this country has to be asked. No answer: no counting
  fetch('/api/visit').then(function (r) { return r.ok ? r.json() : null; }).then(function (r) {
    if (!r || saved() !== null) return;
    if (r.ask) ask(); else { start(); keep(); }
  }).catch(function () {});
})();
