/* One short answer for each of a few choices (src/components/shared/Picker.tsx): a click or the left and right arrow keys, never by scrolling. */
document.querySelectorAll('.pkr').forEach((box) => {
  const row = box.querySelector('.pkr-n'), names = [...row.querySelectorAll('[role=tab]')], words = [...box.querySelectorAll('.pkr-w p')];
  let at = 0;
  const slide = () => { row.style.setProperty('--x', `${names[at].offsetLeft}px`); row.style.setProperty('--w', `${names[at].offsetWidth}px`); };
  const open = (k) => {
    at = k;
    names.forEach((n, i) => { n.setAttribute('aria-selected', String(i === k)); n.tabIndex = i === k ? 0 : -1; words[i].classList.toggle('on', i === k); });
    slide();
  };
  names.forEach((n, k) => {
    n.addEventListener('click', () => open(k));
    n.addEventListener('keydown', (e) => {
      const to = k + (e.key === 'ArrowRight') - (e.key === 'ArrowLeft');
      if (to !== k && names[to]) { e.preventDefault(); open(to); names[to].focus({ preventScroll: true }); }
    });
  });
  new ResizeObserver(slide).observe(row);
  document.fonts.ready.then(slide);
});
