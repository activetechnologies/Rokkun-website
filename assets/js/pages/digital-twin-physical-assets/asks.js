/* Why a twin, two ideas (src/components/pages/digital-twin-physical-assets/sections/Asks.tsx). */
const choose = (buttons, k) => buttons.forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-pressed', String(i === k)); });
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const whenSeen = (box, go) => new IntersectionObserver((seen, eye) => {
  if (!seen.some((e) => e.isIntersecting)) return;
  eye.disconnect();
  go();
}, { threshold: 0.35 }).observe(box);

// idea 1: the messages come in one after another, when first seen and for each chosen question
document.querySelectorAll('[data-talks]').forEach((box) => {
  const buttons = [...box.querySelectorAll('.pt-n button')], panels = [...box.querySelectorAll('.pt-p')];
  if (!still && box.getBoundingClientRect().top > innerHeight * 0.7) {
    box.classList.add('wait');
    whenSeen(box, () => box.classList.remove('wait'));
  }
  buttons.forEach((b, k) => b.addEventListener('click', () => {
    choose(buttons, k);
    panels.forEach((p, i) => { p.classList.toggle('on', i === k); p.setAttribute('aria-hidden', String(i !== k)); });
  }));
});

// idea 2: the edge of the blue sheet follows the finger; --x is its place, 0 at the left and 1 at the right
document.querySelectorAll('[data-pull]').forEach((box) => {
  const buttons = [...box.querySelectorAll('.pq-n button')], sheet = box.querySelector('.pq-s');
  let x = 1, from = null;
  const set = (to) => {
    x = Math.min(1, Math.max(0, to));
    sheet.style.setProperty('--x', x);
    box.classList.toggle('shut', x === 1); // no cut letters on the closed edge
    choose(buttons, x < 0.5 ? 1 : 0);
  };
  buttons.forEach((b, k) => b.addEventListener('click', () => set(1 - k)));
  sheet.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    from = { at: e.clientX, x };
    sheet.setPointerCapture(e.pointerId);
  });
  sheet.addEventListener('pointermove', (e) => {
    if (!from || Math.abs(e.clientX - from.at) < 4) return;
    box.classList.add('drag');
    set(from.x + (e.clientX - from.at) / (sheet.clientWidth - 72));
  });
  const end = () => { from = null; box.classList.remove('drag'); };
  sheet.addEventListener('pointerup', end);
  sheet.addEventListener('pointercancel', end);
  // the page's own swipe to the next page never starts here
  sheet.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
});
