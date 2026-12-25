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
    try { localStorage.setItem(KEY, JSON.stringify({ ok: ok, note: note, at: Date.now() })); } catch (e) { /* storage is off: asked again on the next page */ }
    close();
    if (ok) start(); else stop();
    if (note) keep(); else forget();
  }

  /* The visit note: how they found us, the pages they read, how often they came. It stays in this browser until rkVisit() gives it to a form on Send. */
  var NOTE = 'rk-visit', PAUSE = 18e5, noting = false;
  function read() { try { return JSON.parse(localStorage.getItem(NOTE)); } catch (e) { return null; } }
  function write(n) { try { if (n) localStorage.setItem(NOTE, JSON.stringify(n)); else localStorage.removeItem(NOTE); } catch (e) { /* storage is off: no note */ } }

  /* where this visit came from: the campaign in the address, else the other website. Never the rest of either address. */
  function source() {
    var q = new URLSearchParams(location.search), u = ['utm_source', 'utm_medium', 'utm_campaign'].map(function (k) { return q.get(k); }).filter(Boolean).join(', '), host = '';
    try { host = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch (e) { /* typed or bookmarked */ }
    return (u || (host === location.hostname.replace(/^www\./, '') ? '' : host)).slice(0, 120);
  }
  function page(n) { if (n.pages.indexOf(location.pathname) < 0) n.pages = n.pages.concat(location.pathname).slice(-20); n.last = Date.now(); return n; }

  function keep() {
    if (noting) return;
    noting = true;
    var n = read(), now = Date.now();
    if (!n || now - n.last > YEAR) {
      n = { since: now, last: now, visits: 1, found: source(), first: location.pathname, before: [], pages: [] };
    } else if (now - n.last > PAUSE) { // half an hour without a page: a new visit
      n.before = n.before.concat(n.pages).filter(function (p, i, l) { return l.lastIndexOf(p) === i; }).slice(-20);
      n.pages = []; n.visits++;
    }
    n.last = now;
    write(n);
    // read, not only opened: five seconds in view
    var left = 5, t = setInterval(function () {
      if (!noting) { clearInterval(t); return; }
      if (document.visibilityState !== 'visible' || --left > 0) return;
      clearInterval(t);
      var x = read(); if (x) write(page(x));
    }, 1000);
  }
  function forget() { noting = false; write(null); }
  window.rkVisit = function () {
    var n = noting && read();
    if (!n) return null;
    n = page(n); write(n);
    return { since: new Date(n.since).toISOString(), visits: n.visits, found: n.found, first: n.first, pages: n.before.concat(n.pages).filter(function (p, i, l) { return l.lastIndexOf(p) === i; }).slice(-20) };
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

  var said = saved();
  if (said ? !said.note : navigator.globalPrivacyControl) forget();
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
