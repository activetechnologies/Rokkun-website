/* Why a twin: dragging the day through the month (src/components/pages/digital-twin-physical-assets/sections/Asks.tsx).
   --x is the chosen day's place, 0 on the first day and 1 on the last. */
document.querySelectorAll('.fk[data-month]').forEach((box) => {
  const last = box.dataset.month - 1, field = box.querySelector('.fk-g'), count = box.querySelector('.fk-d b');
  const buttons = [...box.querySelectorAll('.fk-n button')], lanes = [...box.querySelectorAll('[aria-live]')].map((l) => [...l.children]);
  let open = buttons.findIndex((b) => b.classList.contains('on')), held = false;
  const go = (x) => {
    const place = Math.min(1, Math.max(0, x)), day = Math.round(place * last) + 1;
    box.style.setProperty('--x', place);
    count.textContent = day;
    const now = buttons.filter((b) => b.dataset.day <= day).length - 1;
    if (now === open) return;
    open = now;
    buttons.forEach((b, i) => { b.classList.toggle('on', i === now); b.setAttribute('aria-pressed', String(i === now)); });
    lanes.forEach((l) => l.forEach((w, i) => { w.classList.toggle('on', i === now); w.setAttribute('aria-hidden', String(i !== now)); }));
  };
  const follow = (e) => { const r = field.getBoundingClientRect(); go((e.clientX - r.left) / r.width); };
  buttons.forEach((b) => b.addEventListener('click', () => go((b.dataset.day - 1) / last)));
  field.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    held = true;
    field.setPointerCapture(e.pointerId);
    if (e.pointerType === 'mouse') { box.classList.add('drag'); follow(e); }
  });
  field.addEventListener('pointermove', (e) => { if (held) { box.classList.add('drag'); follow(e); } });
  const end = () => { held = false; box.classList.remove('drag'); };
  field.addEventListener('pointerup', (e) => { if (held) follow(e); end(); });
  field.addEventListener('pointercancel', end);
});
/* The bento: one switch turns the answer and the picture of every box (sections/Bento.tsx). */
document.querySelectorAll('.twb[data-turn]').forEach((box) => {
  const buttons = [...box.querySelectorAll('.twb-n button')];
  buttons.forEach((b, k) => b.addEventListener('click', () => {
    box.classList.toggle('with', k === 1);
    buttons.forEach((x, i) => { x.classList.toggle('on', i === k); x.setAttribute('aria-pressed', String(i === k)); });
  }));
});
