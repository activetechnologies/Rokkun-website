/* Why a twin: choosing a question brings its records out of the pile (src/components/pages/digital-twin-physical-assets/sections/Asks.tsx).
   The idea of a chosen path that lights up and a line that stops at a reading comes from Agent Relay and Activity Ribbon of React Bits; no code of theirs is used.
   Computer: a click, or the arrow keys left and right. Phone and tablet: a tap, or the sideways swipe of ds/st-fold.js. */
document.querySelectorAll('.wtw').forEach((box) => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const all = (q) => [...box.querySelectorAll(q)];
  const asks = all('[data-wtw]'), buttons = asks.map((a) => (a.matches('button') ? a : a.querySelector('button')));
  const panels = all('.wtw-p'), rows = all('.wtw-r').map((el) => ({ el, at: JSON.parse(el.dataset.at) })), layers = [all('.wtw-o>.wtw-w'), all('.wtw-t>.wtw-w')];
  const tabs = box.classList.contains('wtw-m');
  const open = (k) => {
    asks.forEach((a, i) => {
      a.classList.toggle('on', i === k);
      panels[i].classList.toggle('on', i === k);
      buttons[i].setAttribute(tabs ? 'aria-selected' : 'aria-expanded', String(i === k));
      if (tabs) buttons[i].tabIndex = i === k ? 0 : -1;
      layers.forEach((l) => l[i].classList.toggle('on', i === k));
    });
    rows.forEach(({ el, at }) => {
      // a name fades while its record changes places, so that names never pass over each other
      if (!calm.matches && el.classList.contains('on') !== (at[k][0] === 1)) el.firstElementChild.animate({ opacity: [1, 0, 0, 1], offset: [0, 0.1, 0.55, 1] }, 700);
      el.style.setProperty('--a', at[k][0]);
      el.style.setProperty('--b', at[k][1]);
      el.classList.toggle('on', at[k][0] === 1);
    });
    if (tabs) {
      const list = buttons[k].parentElement;
      list.scrollTo({ left: buttons[k].offsetLeft - (list.clientWidth - buttons[k].offsetWidth) / 2, behavior: calm.matches ? 'instant' : 'smooth' });
    }
  };
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => { if (!asks[i].classList.contains('on')) open(i); });
    b.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const k = (i + step + buttons.length) % buttons.length;
      open(k);
      buttons[k].focus({ preventScroll: true });
    });
  });
  // "Answered by Predict" opens that job in the section it leads to
  all('.wtw-by').forEach((a) => a.addEventListener('click', () => {
    const job = a.dataset.job, tab = [...document.querySelectorAll('#twin [role=tab]')].find((t) => t.offsetWidth && t.textContent.includes(job));
    if (tab) tab.click();
  }));
  // the first answer plays once, when the drawing is seen
  new IntersectionObserver((seen, eye) => {
    if (!seen.some((e) => e.isIntersecting)) return;
    box.classList.add('seen');
    eye.disconnect();
  }, { threshold: 0.35 }).observe(box.querySelector('.wtw-g'));
});
