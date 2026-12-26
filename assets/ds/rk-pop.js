/* Rokkun pop-up frame (23 Dec 2026). A pop-up on desktop; a drawer from the bottom at 980px and below.
   Markup: .rk-pop[aria-hidden] > .rk-pop-s (backdrop) + .rk-pop-p[role=dialog][aria-modal] > .rk-pop-h (bar, holds .rk-pop-x) + .rk-pop-b (+ .rk-pop-f)
   Use:    var pop = RK.pop(rootElement, { onClose: function(){} });  pop.open(returnFocusTo);  pop.close();  pop.isOpen();
   Closes by its button, Escape, a click on the backdrop, or a pull on the bar (drawer only). Keeps Tab inside, stops the page
   scrolling behind it, and gives focus back to where it came from. Styles: ds/rk-pop.css. */
window.RK = window.RK || {};
RK.pop = function (root, opt) {
  'use strict';
  opt = opt || {};
  var panel = root.querySelector('.rk-pop-p'), bar = root.querySelector('.rk-pop-h'), x = root.querySelector('.rk-pop-x');
  var small = matchMedia('(max-width:980px)'), last = null, from = null, by = 0;
  function isOpen() { return root.classList.contains('on'); }
  function open(back) {
    if (!isOpen()) last = back || document.activeElement;
    root.classList.remove('full'); root.classList.add('on'); root.setAttribute('aria-hidden', 'false'); document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { if (x && isOpen()) x.focus(); }, 60);
  }
  function close() {
    if (!isOpen()) return;
    root.classList.remove('on', 'drag'); panel.style.transform = ''; root.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (opt.onClose) opt.onClose();
    if (last && last.focus) last.focus({ preventScroll: true });
  }
  if (x) x.addEventListener('click', close);
  root.querySelector('.rk-pop-s').addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    var f = [].slice.call(panel.querySelectorAll('button,input,textarea,select,a[href]')).filter(function (n) { return n.offsetParent !== null && !n.disabled && n.tabIndex !== -1; });
    if (!f.length) return;
    var a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
  /* the drawer: pull it down by its bar to close it */
  if (bar) {
    bar.addEventListener('pointerdown', function (e) {
      if (!small.matches || e.target.closest('button,a')) return;
      from = e.clientY; by = 0; bar.setPointerCapture(e.pointerId); root.classList.add('drag');
    });
    bar.addEventListener('pointermove', function (e) {
      if (from === null) return;
      by = Math.max(0, e.clientY - from); panel.style.transform = 'translateY(' + by + 'px)';
    });
    var end = function () {
      if (from === null) return;
      from = null; root.classList.remove('drag');
      if (by > 90) close(); else panel.style.transform = '';
    };
    bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
  }
  return { open: open, close: close, isOpen: isOpen };
};
