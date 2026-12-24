/* Phones only (640px and below): the parts of the homepage that work differently there. Styles: 13-phone.css.
   Everything moves with transform and opacity, so scrolling never waits for it. */
(() => {
  const phone = matchMedia('(max-width:640px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, ease = 'cubic-bezier(.22,1,.36,1)';

  /* Rokkun MOVE: one card, one step at a time. The letters choose; the button under the card names the next step */
  const ent = document.querySelector('.ent'), list = ent && ent.querySelector('.mwc');
  if (list) {
    const steps = [...list.children], tabs = [...ent.querySelectorAll('.mwn button')], next = ent.querySelector('.mwx'), words = next.querySelector('span'), name = next.querySelector('b');
    const ahead = words.textContent.trim(), back = next.dataset.last, names = tabs.map(t => t.querySelector('b').textContent.trim() + t.lastChild.textContent.trim());
    let now = 0;
    const show = (k, move) => {
      const old = steps[now], el = steps[k], dir = k > now ? 1 : -1; now = k;
      ent.style.setProperty('--k', k); ent.dataset.step = k;
      tabs.forEach((t, i) => { t.classList.toggle('full', i <= k); t.setAttribute('aria-current', i === k); });
      steps.forEach(s => { s.classList.toggle('vis', s === el); s.classList.toggle('old', move && s === old && s !== el); });
      const last = k === steps.length - 1; words.textContent = last ? back : ahead; name.textContent = names[last ? 0 : k + 1];
      if (!move || old === el) return;
      const go = old.firstElementChild.nextElementSibling.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'both' });
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' }).onfinish = () => { old.classList.remove('old'); go.cancel(); };
      [...el.querySelectorAll('.mwk,h3,.mwt,.mwd li,.mwg')].forEach((x, i) => x.animate([{ opacity: 0, transform: `translate3d(${dir * 32}px,0,0)` }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 60 + i * 35, easing: ease, fill: 'backwards' }));
    };
    tabs.forEach((t, k) => t.addEventListener('click', () => { if (phone.matches && k !== now) show(k, !calm); }));
    next.addEventListener('click', () => show((now + 1) % steps.length, !calm));
    const set = () => { ent.classList.toggle('one', phone.matches); next.hidden = !phone.matches; if (phone.matches) show(0, false); else steps.forEach(s => s.classList.remove('vis', 'old')); };
    set(); phone.addEventListener('change', set);
    /* the first time the letters are seen they fill one after another; then only the open step stays filled */
    if (phone.matches && !calm && tabs[0].getBoundingClientRect().top > innerHeight) {
      const row = tabs[0].parentElement; row.classList.add('dry');
      new IntersectionObserver((es, o) => { if (!es.some(e => e.isIntersecting)) return; o.disconnect(); row.classList.remove('dry'); row.classList.add('wave'); setTimeout(() => row.classList.remove('wave'), 1500); }, { rootMargin: '0px 0px -25% 0px' }).observe(row);
    }
  }

  /* For tech startups: three sheets on top of each other. Choosing one slides the sheets after it up or down.
     The stack keeps one height, so nothing below it moves */
  const tr = document.querySelector('.tr');
  if (tr) {
    const sheets = [...tr.children], part = sheets.map(s => ({ s, head: s.querySelector('.trn'), body: s.querySelector('.trl'), btn: s.querySelector('button') }));
    let open = 0, heads = [], body = 0, wide = 0;
    const top = k => heads.slice(0, k).reduce((a, h) => a + h, 0) + (k > open ? body : 0);
    const place = () => sheets.forEach((s, k) => s.style.setProperty('--y', top(k) + 'px'));
    const measure = () => {
      if (!phone.matches) { if (tr.classList.contains('stk')) { tr.classList.remove('stk'); tr.removeAttribute('style'); sheets.forEach(s => s.removeAttribute('style')); } return; }
      wide = innerWidth; open = Math.max(0, sheets.findIndex(s => s.classList.contains('on'))); tr.classList.add('stk');
      heads = part.map(p => p.head.offsetHeight); body = Math.max(...part.map(p => p.body.offsetHeight));
      sheets.forEach((s, k) => s.style.height = heads[k] + body + 'px'); tr.style.height = heads.reduce((a, h) => a + h, body) + 'px'; place();
    };
    sheets.forEach((s, k) => s.addEventListener('click', () => {
      if (!phone.matches || k === open) return; open = k;
      part.forEach((p, i) => { p.s.classList.toggle('on', i === k); p.btn.setAttribute('aria-expanded', i === k); }); place();
      /* the chosen sheet may end up behind the header: the page follows it */
      const y = tr.getBoundingClientRect().top + top(k), min = 80; if (y < min) scrollBy({ top: y - min, behavior: calm ? 'instant' : 'smooth' });
    }));
    measure(); document.fonts.ready.then(measure); phone.addEventListener('change', measure);
    /* only a new width matters: the browser's address bar changes the height while people scroll */
    addEventListener('resize', () => { if (innerWidth !== wide) measure(); });
    requestAnimationFrame(() => requestAnimationFrame(() => tr.classList.add('ready')));
  }
})();
