/* Swipe with one finger, left or right, for cards and tabs on phones and tablets (docs/STYLE.md, "Hand gestures").
   Use:  RK.swipe(element, { move(dx), end(step) })   Needs `touch-action:pan-y pinch-zoom` on the element: the browser keeps scrolling and zooming.
     move(dx)   the finger has moved dx pixels sideways; only once the movement is clearly sideways
     end(step)  the finger is lifted: 1 for the next one, -1 for the one before, 0 when it was too short
   It leaves alone: the edges of the screen (the phone's own back gesture), two fingers, a zoomed page, form fields, rows that scroll sideways themselves. */
window.RK = window.RK || {};
RK.swipe = (el, { move, end }) => {
  const EDGE = 24; let from = null, side = false, dx = 0;
  const ownRow = t => { for (let e = t; e && e !== el; e = e.parentElement) if (e.scrollWidth > e.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(e).overflowX)) return true; return false; };
  const stop = step => { const was = side; from = null; side = false; if (was) end(step); };
  el.addEventListener('touchstart', e => {
    if (e.touches.length > 1) return stop(0);
    const t = e.touches[0];
    if (t.clientX < EDGE || t.clientX > innerWidth - EDGE || (window.visualViewport && visualViewport.scale > 1.05) || e.target.closest('input,textarea,select') || ownRow(e.target)) return;
    from = { x: t.clientX, y: t.clientY }; side = false; dx = 0;
  }, { passive: true });
  el.addEventListener('touchmove', e => {
    if (!from) return;
    const t = e.touches[0], x = t.clientX - from.x, y = t.clientY - from.y;
    if (!side) {
      if (Math.max(Math.abs(x), Math.abs(y)) < 10) return;
      if (Math.abs(x) < Math.abs(y) * 2) { from = null; return; } /* up or down: the page scrolls */
      side = true; from.x = t.clientX; return;
    }
    dx = x; move(dx);
  }, { passive: true });
  el.addEventListener('touchend', () => {
    if (!from) return;
    stop(side && Math.abs(dx) >= 48 ? (dx < 0 ? 1 : -1) : 0);
  });
  el.addEventListener('touchcancel', () => stop(0));
};
