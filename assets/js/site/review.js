/*
 * Review mode (staging only; never loaded in production). See docs/REVIEW.md.
 * Turn on: add ?review to any staging URL (it stays on in this browser until you press Exit).
 * Click "Comment", click any part of the page, type the comment. Comments from every page collect in one list.
 * "Copy all" puts the whole batch on the clipboard as one message to paste into the project thread, so every
 * comment is fixed in one round. Each comment carries the page, the layout (desktop or phone), the screen width,
 * the element's CSS path and the text it holds, so it can be found without a screenshot.
 */
(function () {
  var KEY = 'rk-review', ON = 'rk-review-on';
  var q = new URLSearchParams(location.search);
  if (q.has('review')) localStorage.setItem(ON, '1');
  if (localStorage.getItem(ON) !== '1') return;

  var list = JSON.parse(localStorage.getItem(KEY) || '[]');
  var save = function () { localStorage.setItem(KEY, JSON.stringify(list)); render(); };

  function cssPath(el) {
    var parts = [];
    while (el && el.nodeType === 1 && el !== document.body && parts.length < 6) {
      if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; }
      var s = el.tagName.toLowerCase();
      var cls = [].slice.call(el.classList).filter(function (c) { return !/^(on|open|in|is-|v-)/.test(c); }).slice(0, 2);
      if (cls.length) s += '.' + cls.map(CSS.escape).join('.');
      var p = el.parentElement;
      if (p) {
        var same = [].filter.call(p.children, function (c) { return c.tagName === el.tagName; });
        if (same.length > 1) s += ':nth-of-type(' + (same.indexOf(el) + 1) + ')';
      }
      parts.unshift(s); el = p;
    }
    return parts.join(' > ');
  }
  function layout() { return document.documentElement.classList.contains('v-m') || innerWidth <= 980 ? 'phone/tablet' : 'desktop'; }

  var host = document.createElement('div');
  host.id = 'rk-review';
  document.body.appendChild(host);
  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML =
    '<style>' +
    ':host{all:initial}*{box-sizing:border-box;font:13px/1.4 Inter,system-ui,sans-serif}' +
    '.bar{position:fixed;right:16px;bottom:16px;z-index:2147483646;display:flex;gap:6px;background:#172C50;color:#fff;padding:6px;border-radius:8px;box-shadow:0 8px 24px rgba(23,44,80,.25)}' +
    'button{border:0;border-radius:4px;padding:8px 10px;background:#fff;color:#172C50;cursor:pointer;font-weight:500}' +
    'button.pri{background:#386AF8;color:#fff}button:focus-visible{outline:2px solid #7FD0D8;outline-offset:2px}' +
    '.n{display:inline-block;min-width:18px;padding:0 5px;border-radius:9px;background:#E9EFFE;color:#143DB2;text-align:center;margin-left:4px}' +
    '.panel{position:fixed;right:16px;bottom:68px;z-index:2147483646;width:min(420px,calc(100vw - 32px));max-height:60vh;overflow:auto;background:#fff;color:#172C50;border-radius:8px;box-shadow:0 8px 24px rgba(23,44,80,.25);padding:12px}' +
    '.it{border-top:1px solid rgba(23,44,80,.1);padding:8px 0}.it:first-child{border-top:0}.meta{color:#56627A;font-size:12px;word-break:break-all}' +
    '.it button{padding:2px 6px;font-size:12px;background:#F2F4F7}' +
    'textarea{width:100%;min-height:80px;border:1px solid #C5CDDB;border-radius:4px;padding:8px;color:#172C50}' +
    '.hl{position:fixed;z-index:2147483645;pointer-events:none;border:2px solid #386AF8;background:rgba(56,106,248,.08);border-radius:2px}' +
    '.hint{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483646;background:#172C50;color:#fff;padding:8px 12px;border-radius:6px}' +
    '[hidden]{display:none!important}' +
    '</style>' +
    '<div class="hl" hidden></div><div class="hint" hidden>Click the part of the page you want to comment on. Esc to cancel.</div>' +
    '<div class="panel" hidden></div>' +
    '<div class="bar"><button class="pri" data-a="pick">Comment</button><button data-a="list">Comments<span class="n">0</span></button><button data-a="copy">Copy all</button><button data-a="exit" title="Turn review mode off">Exit</button></div>';

  var hl = root.querySelector('.hl'), hint = root.querySelector('.hint'), panel = root.querySelector('.panel'), count = root.querySelector('.n');
  var picking = false;

  function render() {
    count.textContent = list.length;
    if (panel.hidden || panel.dataset.mode !== 'list') return;
    panel.innerHTML = list.length ? '' : '<p>No comments yet.</p>';
    list.forEach(function (c, i) {
      var d = document.createElement('div'); d.className = 'it';
      var t = document.createElement('div'); t.textContent = (i + 1) + '. ' + c.comment;
      var m = document.createElement('div'); m.className = 'meta'; m.textContent = c.page + ' · ' + c.layout + ' ' + c.width + 'px · ' + c.selector;
      var b = document.createElement('button'); b.textContent = 'Delete';
      b.addEventListener('click', function () { list.splice(i, 1); save(); });
      d.append(t, m, b); panel.appendChild(d);
    });
    if (list.length) {
      var clr = document.createElement('button'); clr.textContent = 'Clear all (after they are sent)';
      clr.addEventListener('click', function () { if (window.confirm('Remove all ' + list.length + ' comments?')) { list = []; save(); } });
      panel.appendChild(clr);
    }
  }
  function showList() { panel.dataset.mode = 'list'; panel.hidden = !panel.hidden; render(); }

  function onMove(e) {
    if (!picking || host.contains(e.target)) return;
    var r = e.target.getBoundingClientRect();
    hl.hidden = false; hl.style.left = r.left + 'px'; hl.style.top = r.top + 'px'; hl.style.width = r.width + 'px'; hl.style.height = r.height + 'px';
  }
  function stopPick() { picking = false; hl.hidden = true; hint.hidden = true; document.documentElement.style.cursor = ''; }
  function onClick(e) {
    if (!picking || e.composedPath().indexOf(host) >= 0) return;
    e.preventDefault(); e.stopPropagation();
    var el = e.target; stopPick();
    var text = (el.innerText || el.getAttribute('aria-label') || el.getAttribute('alt') || '').replace(/\s+/g, ' ').trim().slice(0, 120);
    panel.dataset.mode = 'new'; panel.hidden = false;
    panel.innerHTML = '';
    var m = document.createElement('div'); m.className = 'meta'; m.textContent = 'On: ' + (text || cssPath(el));
    var ta = document.createElement('textarea'); ta.placeholder = 'What should change?';
    var ok = document.createElement('button'); ok.className = 'pri'; ok.textContent = 'Save comment';
    var no = document.createElement('button'); no.textContent = 'Cancel';
    ok.addEventListener('click', function () {
      if (!ta.value.trim()) return ta.focus();
      list.push({ page: location.pathname, hash: location.hash, layout: layout(), width: innerWidth, selector: cssPath(el), text: text, comment: ta.value.trim(), at: new Date().toISOString() });
      panel.hidden = true; save();
    });
    no.addEventListener('click', function () { panel.hidden = true; });
    panel.append(m, ta, ok, document.createTextNode(' '), no); ta.focus();
  }
  document.addEventListener('mousemove', onMove, true);
  document.addEventListener('click', onClick, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { stopPick(); panel.hidden = true; } });

  function batch() {
    var pages = {};
    list.forEach(function (c) { (pages[c.page] = pages[c.page] || []).push(c); });
    var out = ['Review comments for the Rokkun staging site (' + list.length + '). Please fix them in one batch; see docs/REVIEW.md.', ''];
    var n = 0;
    Object.keys(pages).forEach(function (p) {
      out.push('## ' + p);
      pages[p].forEach(function (c) {
        n++;
        out.push(n + '. ' + c.comment);
        out.push('   - where: ' + c.layout + ' at ' + c.width + 'px, `' + c.selector + '`' + (c.hash ? ' (' + c.hash + ')' : ''));
        if (c.text) out.push('   - element text: "' + c.text + '"');
      });
      out.push('');
    });
    out.push('<!-- rk-review-json ' + JSON.stringify(list) + ' -->');
    return out.join('\n');
  }

  root.querySelector('.bar').addEventListener('click', function (e) {
    var a = e.target.closest('button') && e.target.closest('button').dataset.a;
    if (a === 'pick') { panel.hidden = true; picking = true; hint.hidden = false; document.documentElement.style.cursor = 'crosshair'; }
    if (a === 'list') showList();
    if (a === 'copy') {
      if (!list.length) return showList();
      var txt = batch();
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () {
        e.target.textContent = 'Copied ' + list.length;
        setTimeout(function () { e.target.textContent = 'Copy all'; }, 2000);
      }, function () {
        panel.dataset.mode = 'copy'; panel.hidden = false; panel.innerHTML = '';
        var ta = document.createElement('textarea'); ta.value = txt; ta.style.minHeight = '240px'; panel.appendChild(ta); ta.select();
      });
    }
    if (a === 'exit') { localStorage.removeItem(ON); host.remove(); stopPick(); }
  });
  // Open facts (src/content/site/company.ts): outline them so reviewers see what is still unconfirmed.
  (window.RK_OPEN_FACTS || []).forEach(function (f) {
    var tip = 'Open fact (' + f.key + '): ' + f.note;
    f.selectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) { el.style.outline = '2px dashed #E8B04B'; el.style.outlineOffset = '4px'; el.title = tip; });
    });
    if (!f.marks.length) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = walker.nextNode())) if (!host.contains(n) && f.marks.some(function (m) { return n.nodeValue.indexOf(m) >= 0; })) nodes.push(n);
    nodes.forEach(function (t) {
      var m = f.marks.filter(function (x) { return t.nodeValue.indexOf(x) >= 0; })[0];
      var i = t.nodeValue.indexOf(m), after = t.splitText(i); after.splitText(m.length);
      var mark = document.createElement('mark');
      mark.style.cssText = 'background:#FFF3E2;color:inherit;outline:2px dashed #E8B04B;outline-offset:1px';
      mark.title = tip; mark.className = 'rk-open-fact';
      after.parentNode.replaceChild(mark, after); mark.appendChild(after);
    });
  });
  render();
})();
