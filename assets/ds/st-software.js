/* The two AI-first software pages (Build AI-first software, Modernise existing systems), docs/STYLE.md.
   1. Desktop: the list beside a sample. A choice changes the sample; nothing else on the page moves.
   2. What we build / What we do: the sample of the open tab plays while it is in view. Every sample is drawn finished in the page, so nothing is
      lost without this script or with less motion. */
document.querySelectorAll('[data-pick]').forEach((box) => {
  const tabs = [...box.querySelectorAll('[role=tab]')], panels = [...box.querySelectorAll('[role=tabpanel]')];
  const open = (k) => {
    tabs.forEach((t, i) => { t.setAttribute('aria-selected', String(i === k)); t.tabIndex = i === k ? 0 : -1; });
    panels.forEach((p, i) => { p.hidden = i !== k; });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => open(i));
    t.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const k = (i + step + tabs.length) % tabs.length;
      open(k);
      tabs[k].focus();
    });
  });
});

if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
  /* Each sample: play(box, later) runs once and says after how long to run again (0: once is enough). finish(box) puts the page's own state back. */
  const all = (box, sel) => [...box.querySelectorAll(sel)];
  const SAMPLES = {
    /* the order moves along its four steps */
    g1: {
      set: (box, k) => all(box, '.g1-st li').forEach((li, i) => { li.classList.toggle('on', i <= k); li.classList.toggle('cur', i === k); }),
      play(box, later) { [0, 1, 2, 3].forEach((k) => later(() => this.set(box, k), k * 1600)); return 6400; },
      finish(box) { this.set(box, 2); },
    },
    /* the request is scored by AI, reviewed, then approved */
    g2: {
      move(box, k) {
        const card = box.querySelector('.g2-mv'), from = card.getBoundingClientRect();
        box.querySelectorAll('.g2-c')[k].querySelector('.g2-ch').after(card);
        const to = card.getBoundingClientRect();
        if (from.width) card.animate([{ transform: `translate(${from.left - to.left}px,${from.top - to.top}px)` }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' });
      },
      state(box, s) { box.querySelector('.g2-mv').className = `g2-card g2-mv ${s}`; },
      play(box, later) {
        this.state(box, '');
        this.move(box, 0);
        later(() => this.state(box, 's1'), 700);
        later(() => { this.state(box, 's2'); this.move(box, 1); }, 1900);
        later(() => { this.state(box, 's3'); this.move(box, 2); }, 3500);
        return 7500;
      },
      finish(box) { this.state(box, 's3'); this.move(box, 2); },
    },
    /* the agent marks three clauses, ticks four steps and waits for a person */
    g3: {
      play(box, later) {
        const marks = all(box, '.g3-ln .h'), steps = all(box, '.g3-ag li'), wait = box.querySelector('.g3-ap');
        [...marks, ...steps, wait].forEach((el) => el.classList.remove('on'));
        box.classList.add('run');
        marks.forEach((el, i) => later(() => el.classList.add('on'), 500 + i * 700));
        steps.forEach((el, i) => later(() => el.classList.add('on'), 700 + i * 750));
        later(() => wait.classList.add('on'), 3700);
        later(() => box.classList.remove('run'), 6800);
        return 7200;
      },
      finish(box) { box.classList.remove('run'); all(box, '.g3-ln .h,.g3-ag li,.g3-ap').forEach((el) => el.classList.add('on')); },
    },
    /* the recommended options appear on the map */
    m1: {
      play(box, later) {
        const tags = all(box, '.m1-n em');
        tags.forEach((t, i) => { t.classList.remove('on'); later(() => t.classList.add('on'), 400 + i * 450); });
        return 0;
      },
      finish(box) { all(box, '.m1-n em').forEach((t) => t.classList.add('on')); },
    },
    /* the tests count up */
    m2: {
      play(box, later) {
        const el = box.querySelector('.m2-f b');
        el.dataset.to ??= el.textContent;
        for (let i = 0; i <= 45; i += 1) later(() => { el.textContent = String(Math.round(el.dataset.to * (1 - (1 - i / 45) ** 3))); }, i * 40);
        return 0;
      },
      finish(box) { const el = box.querySelector('.m2-f b'); if (el.dataset.to) el.textContent = el.dataset.to; },
    },
    /* one flagged record is found and fixed */
    m3: {
      play(box, later) {
        const row = box.querySelector('[data-flag]'), value = row.cells[2], state = row.querySelector('s');
        const [flagged, fixing] = row.dataset.states.split('|');
        value.textContent = row.dataset.flag;
        state.className = 'bad';
        state.textContent = flagged;
        later(() => { state.textContent = fixing; }, 1400);
        later(() => this.finish(box), 2600);
        return 7000;
      },
      finish(box) {
        const row = box.querySelector('[data-flag]'), state = row.querySelector('s');
        row.cells[2].textContent = row.cells[1].textContent;
        state.className = 'ok';
        [, , state.textContent] = row.dataset.states.split('|');
      },
    },
  };
  document.querySelectorAll('.stb-p').forEach((panel) => {
    const box = panel.querySelector('.stb-v>*'), sample = box && SAMPLES[box.classList[0]];
    if (!sample) return;
    let seen = false, playing = false, timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const stop = () => { timers.forEach(clearTimeout); timers = []; };
    const run = () => { stop(); const again = sample.play(box, later); if (again) later(run, again); };
    const sync = () => {
      const on = seen && panel.classList.contains('on');
      if (on === playing) return;
      playing = on;
      if (on) run(); else { stop(); sample.finish(box); }
    };
    new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; sync(); }, { threshold: 0.3 }).observe(box);
    new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['class'] });
  });
}
