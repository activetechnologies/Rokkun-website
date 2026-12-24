/* Run and scale, What we build: one row is always open, and every row has the height of the longest, so nothing below moves. */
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
/* Run it together: the answer under each choice gets the height of the longest, so choosing another one moves nothing else. */
document.querySelectorAll('#rm .rm-m').forEach((list) => {
  const answers = [...list.querySelectorAll('small')];
  const measure = () => {
    answers.forEach((a) => { a.style.height = 'auto'; });
    const h = Math.max(...answers.map((a) => a.offsetHeight));
    answers.forEach((a) => { a.style.height = ''; });
    list.style.setProperty('--h', `${h}px`);
  };
  measure();
  document.fonts?.ready.then(measure);
  window.addEventListener('resize', measure);
});
