/* Every switch slides (docs/STYLE.md, "Buttons, tabs and choices"): the white slab and the blue line glide from the old choice to the new one.
   This one file moves them on every page. A switch keeps its own look and its own script; nothing here is needed to use it.
     - It watches which choice is on. When that changes, a copy of the slab and the line starts where the old choice stands and glides to the new one.
       When it arrives it is removed, and the switch's own look shows again, so a switch at rest is exactly what its styles say, in both themes.
     - Only `transform` moves. For people who ask for less motion the choice changes at once.
     - A switch slides when its row is in the list ROWS: `.st-sw`, `.rk-sw` and `.rk-jt` are the shared ones, so a new switch uses one of them. Switches with a slab of their own
       (Picker, Phases, Compare, the questions, Run and scale, Technologies) move it themselves and are not in the list. */
(() => {
  'use strict';
  const ROWS = '.st-sw,.rk-sw,.rk-jt,.rkc-tb,.sg-tr,.mvx-tr,.t3-seg,.pbd-tb,.xf-steps,.cv-tb,.obp-seg,.ppx-aud,.ts-q-tabs,.ts-rg-b,.po-rv,.ks-sw,.ug-t,.ct-tabs,.lm-dy,.lvs-seg,.rc8-tb,.pwm-tb,.gd-cur>div,.stb';
  const ITEM = '.stb-t,.pwm-t,label,[role=tab],[role=radio],button[aria-pressed]', TIME = 500, EASE = 'cubic-bezier(.22,1,.36,1)';
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:981px)');
  const isOn = e => (e.matches('.stb-t,.pwm-t') ? e.classList.contains('on') : e.control ? e.control.checked : ['aria-selected', 'aria-checked', 'aria-pressed'].some(a => e.getAttribute(a) === 'true'));
  const clear = c => c === 'transparent' || /, 0\)$/.test(c);

  /* the thin line of a choice: ::before, ::after or an <i> on its top or bottom edge; `top` is measured from the edge of the choice */
  function lineOf(item) {
    for (const at of ['::before', '::after']) {
      const c = getComputedStyle(item, at), h = parseFloat(c.height);
      if (c.content !== 'none' && c.display !== 'none' && c.position === 'absolute' && h >= 1 && h <= 4) return { at, css: c, top: parseFloat(c.top) + item.clientTop, left: parseFloat(c.left) + item.clientLeft, width: parseFloat(c.width), height: h };
    }
    const i = item.querySelector(':scope>i'), c = i && getComputedStyle(i);
    return c && c.position === 'absolute' && i.offsetHeight >= 1 && i.offsetHeight <= 4 ? { el: i, css: c, top: i.offsetTop + item.clientTop, left: i.offsetLeft + item.clientLeft, width: i.offsetWidth, height: i.offsetHeight } : null;
  }
  /* the switch's own fades and lines jump to their end: from here on the copy moves */
  const settle = item => item.getAnimations({ subtree: true }).forEach(a => {
    const t = a.effect.target;
    if ((t === item || t.parentElement === item) && (a.animationName || /background|shadow|transform/.test(a.transitionProperty)) && a.effect.getComputedTiming().endTime <= 1000) a.finish();
  });
  /* the case studies on a computer play in turn until the visitor chooses: there the line is a clock, which fills by itself */
  const ticks = item => item.getAnimations({ subtree: true }).some(a => a.animationName && a.effect.getComputedTiming().endTime > 1000);
  const hold = (el, look, pseudoElement) => el.animate([look, look], { duration: TIME, fill: 'forwards', ...(pseudoElement && { pseudoElement }) });

  function watch(row) {
    const items = () => [...row.querySelectorAll(ITEM)].filter(e => e.closest(ROWS) === row);
    let last = items().find(isOn), stop = null;

    function slide(from, to) {
      const start = stop && stop(); // still on its way: go on from where it is
      if (calm.matches || !from || !from.isConnected || ticks(to) || (row.matches('.stb') && !wide.matches)) return; // on phones What we do is rows, not tabs
      const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
      if (!a.width || !b.width) return;
      settle(from); settle(to);
      const on = getComputedStyle(to), off = getComputedStyle(from), line = lineOf(to);
      // a slab only where the other choices are see-through; where every choice is a cell with a colour of its own the line moves alone
      const slab = clear(off.backgroundColor) && off.backgroundImage === 'none' && !(clear(on.backgroundColor) && on.backgroundImage === 'none');
      if (!slab && !line) return;
      const made = [], held = [], styled = [];
      const style = (el, k, v) => { styled.push([el, k, el.style[k]]); el.style[k] = v; };
      const copy = (box, css, was) => {
        const el = document.createElement('i');
        el.className = 'st-slide';
        el.setAttribute('aria-hidden', 'true');
        el.style.cssText = `position:absolute;z-index:-1;display:block;margin:0;padding:0;border:0;pointer-events:none;animation:none;transition:none;opacity:1;transform-origin:0 0;left:${box.left - to.clientLeft}px;top:${box.top - to.clientTop}px;right:auto;bottom:auto;width:${box.width}px;height:${box.height}px;`;
        for (const k of ['backgroundColor', 'backgroundImage', 'backgroundSize', 'backgroundPosition', 'backgroundRepeat', 'boxShadow']) el.style[k] = css[k];
        to.append(el);
        el.animate([{ transform: `translate(${was.left - b.left - box.left}px,${was.top - b.top - box.top}px) scale(${was.width / box.width},${was.height / box.height})` }, { transform: 'none' }], { duration: TIME, easing: EASE, fill: 'forwards' });
        made.push(el);
        return el;
      };
      if (slab) {
        copy({ left: 0, top: 0, width: b.width, height: b.height }, on, (start && start.slab) || a);
        held.push(hold(to, { backgroundColor: 'transparent', backgroundImage: 'none', boxShadow: 'none' }));
      }
      if (line) {
        const low = line.top > b.height / 2, old = { left: a.left + line.left, top: a.top + (low ? line.top + a.height - b.height : line.top), width: Math.max(1, a.width - (b.width - line.width)), height: line.height };
        copy(line, line.css, (start && start.line) || old).style.zIndex = 1;
        held.push(line.el ? hold(line.el, { opacity: 0 }) : hold(to, { opacity: 0 }, line.at));
      }
      // the slab glides under the names, a line alone over the cells
      for (const e of items()) {
        if (getComputedStyle(e).position === 'static') style(e, 'position', 'relative');
        style(e, 'zIndex', slab ? (e === to ? 0 : 1) : (e === to ? 1 : 0));
      }
      style(to, 'overflow', 'visible');
      stop = () => {
        stop = null;
        const [first, second] = made.map(e => e.getBoundingClientRect());
        made.forEach(e => e.remove());
        held.forEach(h => h.cancel());
        styled.reverse().forEach(([el, k, v]) => { el.style[k] = v; });
        return { slab: slab ? first : null, line: slab ? second : first };
      };
      const mine = stop;
      made[0].getAnimations()[0].onfinish = () => { if (stop === mine) stop(); };
    }
    const look = () => {
      const now = items().find(isOn);
      if (now === last) return;
      const from = last;
      last = now;
      if (now) slide(from, now); else if (stop) stop();
    };
    row.addEventListener('change', look); // a choice made of radio buttons, which a page may also set by itself: remember what is on just before
    ['pointerdown', 'keydown'].forEach(k => row.addEventListener(k, () => { last = items().find(isOn); }, true));
    new MutationObserver(look).observe(row, { subtree: true, childList: true, attributeFilter: ['class', 'aria-selected', 'aria-checked', 'aria-pressed'] });
  }
  document.querySelectorAll(ROWS).forEach(watch);
})();
