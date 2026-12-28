/* Why a twin, two looks (src/components/pages/digital-twin-physical-assets/sections/Asks.tsx). */
// look 1: the blue sheet comes in once, when it is first seen
document.querySelectorAll('.ws').forEach((box) => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || box.getBoundingClientRect().top < innerHeight * 0.7 || innerWidth <= 640) return;
  box.classList.add('wait');
  new IntersectionObserver((seen, eye) => {
    if (!seen.some((e) => e.isIntersecting)) return;
    box.classList.remove('wait');
    eye.disconnect();
  }, { threshold: 0.2 }).observe(box);
});
// the switch: in look 2 it moves every event of the month to its other place; on a phone it slides the blue sheet of look 1 over the white one
document.querySelectorAll('[data-turn]').forEach((box) => {
  const buttons = [...box.querySelectorAll('.wm-n button')], events = [...box.querySelectorAll('.wm-e')];
  buttons.forEach((b, k) => b.addEventListener('click', () => {
    box.classList.toggle('with', k === 1);
    buttons.forEach((x, i) => { x.classList.toggle('on', i === k); x.setAttribute('aria-pressed', String(i === k)); });
    events.forEach((e) => { const on = e.classList.contains('twin') === (k === 1); e.classList.toggle('on', on); e.setAttribute('aria-hidden', String(!on)); });
  }));
});
