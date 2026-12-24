/* What we do: the techniques of each offering. One is open at a time; all take the height of the longest, so nothing moves. */
document.querySelectorAll('.tq').forEach((box) => {
  const rows = [...box.querySelectorAll('li')], bodies = rows.map((r) => r.querySelector('.tq-b>div'));
  const fit = () => box.style.setProperty('--tq', `${Math.max(...bodies.map((b) => b.scrollHeight))}px`);
  rows.forEach((row) => row.querySelector('button').addEventListener('click', () => rows.forEach((r) => {
    r.classList.toggle('on', r === row);
    r.querySelector('button').setAttribute('aria-expanded', String(r === row));
  })));
  new ResizeObserver(fit).observe(box);
  document.fonts?.ready.then(fit);
  fit();
});
