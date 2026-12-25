/* Counts visits with Google Analytics, on the live site only (docs/ANALYTICS.md).
   Visitors in the EU, the UK and the countries with the same rule are asked first, and nothing from Google loads before they accept. Elsewhere counting
   starts by itself. "Cookie settings" at the foot of every page opens the question again. The answer is kept in the browser for a year.
   A staging page never counts; add ?cookies=ask to its address to see the question. */
(function () {
  'use strict';
  var me = document.getElementById('ck-js'), id = me.dataset.id, KEY = 'rk-visits', YEAR = 31536e6, card = null, back = null, started = false;

  function saved() {
    try { var a = JSON.parse(localStorage.getItem(KEY)); return a && Date.now() - a.at < YEAR ? a.ok : null; } catch (e) { return null; }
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

  function answer(ok) {
    try { localStorage.setItem(KEY, JSON.stringify({ ok: ok, at: Date.now() })); } catch (e) { /* storage is off: asked again on the next page */ }
    close();
    if (ok) start(); else stop();
  }

  function ask(from) {
    if (card) { card.focus(); return; }
    var css = document.createElement('link');
    function show() {
      if (card) return;
      card = document.getElementById('ck-t').content.firstElementChild.cloneNode(true);
      card.addEventListener('click', function (e) { var b = e.target.closest('[data-ck]'); if (b) answer(b.dataset.ck === 'yes'); });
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

  if (!id) { if (/[?&]cookies=ask\b/.test(location.search)) ask(); return; }
  var ok = saved();
  if (ok === true) { start(); return; }
  if (ok === false || navigator.globalPrivacyControl) return; // the browser itself says no: respected without a question
  // the Worker says whether this country has to be asked. No answer: no counting
  fetch('/api/visit').then(function (r) { return r.ok ? r.json() : null; }).then(function (r) {
    if (!r || saved() !== null) return;
    if (r.ask) ask(); else start();
  }).catch(function () {});
})();
