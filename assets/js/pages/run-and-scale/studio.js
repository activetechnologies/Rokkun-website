/* Run and scale, What we do. 1. What we build: one row is always open, and every row has the height of the longest, so nothing below moves.
   2. The sample of the open tab plays once when it comes into view and each time its tab is opened; without motion it stays finished. */
document.querySelectorAll('.bd').forEach((box) => {
  const rows = [...box.querySelectorAll('.bd-i')];
  const measure = () => box.style.setProperty('--h', `${Math.max(...rows.map((r) => r.querySelector('.bd-a > div').offsetHeight))}px`);
  rows.forEach((row) => row.querySelector('button').addEventListener('click', () => rows.forEach((r) => {
    r.classList.toggle('on', r === row);
    r.querySelector('button').setAttribute('aria-expanded', String(r === row));
  })));
  measure();
  document.fonts?.ready.then(measure);
  window.addEventListener('resize', measure);
});
if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
  document.querySelectorAll('.stb-p').forEach((panel) => {
    const sample = panel.querySelector('.rs-sm');
    let seen = false, playing = false, timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const play = () => {
      if (sample.dataset.sample === 'registry') {
        const note = sample.querySelector('.rs-sm-q em');
        note.className = '';
        note.textContent = note.dataset.check;
        later(() => { note.className = 'wait'; note.textContent = note.dataset.wait; }, 1500);
        later(() => { note.className = 'ok'; note.textContent = note.dataset.ok; }, 3600);
      } else {
        const steps = [...sample.querySelectorAll('li i, li small, .al, .fx')];
        steps.forEach((s) => s.classList.add('off'));
        steps.forEach((s, i) => later(() => s.classList.remove('off'), sample.dataset.sample === 'rollout' ? 300 + i * 320 : i % 2 ? 1900 : 1000));
      }
    };
    const stop = () => {
      timers.forEach(clearTimeout);
      timers = [];
      sample.querySelectorAll('.off').forEach((s) => s.classList.remove('off'));
    };
    const sync = () => {
      const on = seen && panel.classList.contains('on');
      if (on === playing) return;
      playing = on;
      sample.classList.toggle('run', on);
      if (on) play(); else stop();
    };
    new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; sync(); }, { threshold: 0.3 }).observe(sample);
    new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['class'] });
  });
}
