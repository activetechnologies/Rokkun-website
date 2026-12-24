/* For tech startups pages (docs/STYLE.md): the small samples in What we do (src/components/shared/StartupOffer.tsx). While one is in view its
   rows arrive one after another and its values change from before to after; then it rests and plays again. Every sample is drawn finished in the
   page, so nothing is lost without this script or with less motion. */
if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
  document.querySelectorAll('.stb-p').forEach((panel) => {
    const box = panel.querySelector('.sts');
    if (!box) return;
    const head = box.querySelector('.sts-h b'), rows = [...box.querySelectorAll('li')];
    const say = (el, when) => { if (el?.dataset[when]) el.textContent = el.dataset[when]; };
    let seen = false, playing = false, timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const row = (li, done) => { li.classList.toggle('wait', !done); say(li.querySelector('b'), done ? 'to' : 'from'); };
    const run = () => {
      say(head, 'from');
      rows.forEach((li) => row(li, false));
      rows.forEach((li, i) => later(() => row(li, true), 700 + i * 480));
      later(() => say(head, 'to'), 700 + rows.length * 480);
      later(run, 8000);
    };
    const rest = () => { timers.forEach(clearTimeout); timers = []; rows.forEach((li) => row(li, true)); say(head, 'to'); };
    const sync = () => {
      const on = seen && panel.classList.contains('on');
      if (on === playing) return;
      playing = on;
      if (on) run(); else rest();
    };
    new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; sync(); }, { threshold: 0.3 }).observe(box);
    new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['class'] });
  });
}
