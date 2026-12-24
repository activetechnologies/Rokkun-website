/* Data and systems, What we do: the sample of the open tab plays when it comes into view and each time its tab is opened.
   The page shows every sample finished, so nothing is lost without this script or with less motion. */
if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
  document.querySelectorAll('.stb-p').forEach((panel) => {
    const sample = panel.querySelector('.of');
    const figures = [...sample.querySelectorAll('[data-to]')], lines = [...sample.querySelectorAll('ol li')];
    let seen = false, playing = false, timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const count = (el) => {
      const to = Number(el.dataset.to), t0 = performance.now(), ms = to > 9999 ? 2400 : 1800;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / ms);
        el.textContent = Math.round(to * (1 - (1 - k) ** 3)).toLocaleString('en-US');
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const play = () => {
      if (sample.matches('.of-p')) figures.forEach(count);
      if (sample.matches('.of-o')) { sample.classList.remove('one'); later(() => sample.classList.add('one'), 1500); }
      if (sample.matches('.of-l')) {
        lines.forEach((l) => l.classList.add('off'));
        lines.forEach((l, i) => later(() => l.classList.remove('off'), 300 + i * 600));
      }
    };
    const stop = () => {
      timers.forEach(clearTimeout);
      timers = [];
      sample.classList.add('one');
      lines.forEach((l) => l.classList.remove('off'));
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
