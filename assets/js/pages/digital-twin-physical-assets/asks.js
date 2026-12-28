/* Why a twin, two concepts (src/components/pages/digital-twin-physical-assets/sections/Asks.tsx). Ideas from React Bits, no code of theirs:
   A from Accordion Gallery (panels that open), B from Squish Switch and Rubber Segment (one switch, a thumb that glides). */
document.querySelectorAll('[data-sheets]').forEach((box) => {
  const sheets = [...box.children], buttons = sheets.map((s) => s.querySelector('button'));
  const open = (k) => sheets.forEach((s, i) => {
    s.classList.toggle('on', i === k);
    // a sheet stands behind i closed ones, or behind the open one and the closed ones before it
    s.style.setProperty('--x', i > k ? i - 1 : i);
    s.style.setProperty('--w', i > k ? 1 : 0);
    buttons[i].setAttribute('aria-expanded', String(i === k));
  });
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => open(i));
    b.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const k = (i + step + buttons.length) % buttons.length;
      open(k);
      buttons[k].focus({ preventScroll: true });
    });
  });
  box.querySelectorAll('.wtw-by').forEach((a) => a.addEventListener('click', () => {
    const tab = [...document.querySelectorAll('#twin [role=tab]')].find((t) => t.offsetWidth && t.textContent.includes(a.dataset.job));
    if (tab) tab.click();
  }));
});
document.querySelectorAll('[data-turn]').forEach((box) => {
  const buttons = [...box.querySelectorAll('.wb-n button')];
  buttons.forEach((b, k) => b.addEventListener('click', () => {
    box.classList.toggle('twin', k === 1);
    buttons.forEach((x, i) => { x.classList.toggle('on', i === k); x.setAttribute('aria-pressed', String(i === k)); });
    box.querySelectorAll('.wb-v').forEach((v) => [...v.children].forEach((s, i) => { s.classList.toggle('on', i === k); s.setAttribute('aria-hidden', String(i !== k)); }));
  }));
});
