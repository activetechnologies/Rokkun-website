/* Private and sovereign AI · What we do: each sample is checked row by row, once, when its tab is first seen open. */
(() => {
  const box = document.querySelector('#offer .stb');
  if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const samples = [...box.querySelectorAll('.svs')];
  samples.forEach((s) => {
    const state = s.querySelector('.svs-h b');
    state.dataset.after = state.textContent;
    state.textContent = state.dataset.before;
    s.classList.add('todo');
  });
  const play = (s) => {
    const state = s.querySelector('.svs-h b'), rows = [...s.querySelectorAll('li')];
    s.dataset.played = '1';
    rows.forEach((row, i) => setTimeout(() => row.classList.add('on'), 300 + i * 320));
    setTimeout(() => { state.textContent = state.dataset.after; s.classList.remove('todo'); }, 300 + rows.length * 320);
  };
  const look = () => samples.forEach((s) => {
    if (s.dataset.played || !s.closest('.stb-p').classList.contains('on')) return;
    const r = s.getBoundingClientRect();
    if (r.height && r.top < innerHeight * .9 && r.bottom > 0) play(s);
  });
  new IntersectionObserver(look, { threshold: [0, .2] }).observe(box);
  samples.forEach((s) => new IntersectionObserver(look, { threshold: .2 }).observe(s));
  box.addEventListener('click', () => setTimeout(look, 50));
  box.addEventListener('keydown', () => setTimeout(look, 50));
})();
