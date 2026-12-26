/* Phones only (640px and below): the parts of the homepage that work differently there. Styles: 13-phone.css.
   Everything moves with transform and opacity, so scrolling never waits for it. */
(() => {
  const phone = matchMedia('(max-width:640px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, ease = 'cubic-bezier(.22,1,.36,1)';

  /* Rokkun MOVE: one card, one step at a time. The letters choose; the button under the card names the next step */
  const ent = document.querySelector('.ent'), list = ent && ent.querySelector('.mwc');
  if (list) {
    const steps = [...list.children], tabs = [...ent.querySelectorAll('.mwn button')], next = ent.querySelector('.mwx'), words = next.querySelector('.btn-lb span'), name = next.querySelector('em');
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
      sheets.forEach((s, k) => s.style.height = heads[k] + body + 200 + 'px'); /* 200 more than is seen: a sheet that is still arriving leaves no gap */ tr.style.height = heads.reduce((a, h) => a + h, body) + 'px'; place();
    };
    sheets.forEach((s, k) => s.addEventListener('click', e => {
      if (!phone.matches || k === open) return;
      if (!e.target.closest('button')) return part[k].btn.click(); /* beside the words: the same tap. How the sheets slide: ds/st-rows.js */
      open = k;
      part.forEach((p, i) => { p.s.classList.toggle('on', i === k); p.btn.setAttribute('aria-expanded', i === k); }); place();
    }));
    measure(); document.fonts.ready.then(measure); phone.addEventListener('change', measure);
    /* only a new width matters: the browser's address bar changes the height while people scroll */
    addEventListener('resize', () => { if (innerWidth !== wide) measure(); });
    requestAnimationFrame(() => requestAnimationFrame(() => tr.classList.add('ready')));
  }

  /* A finger on a card goes to the next or the previous choice, as on the MOVE pages (st-phone.js): the card's words follow it, and at the
     first and the last one they give way a little and come back */
  const finger = (box, tabs, now, held, line = () => {}) => RK.swipe(box, {
    move: dx => {
      const k = now(), stuck = dx > 0 ? !k : k === tabs.length - 1, by = stuck ? dx * .2 : dx;
      held().forEach(x => { x.style.translate = by + 'px 0'; }); if (!calm) line(k - (stuck ? 0 : Math.max(-1, Math.min(1, dx / box.offsetWidth))), true);
    },
    end: step => {
      const k = now(), to = tabs[k + step], go = step && to; line(k, false);
      held().forEach(x => { const by = parseFloat(x.style.translate) || 0; x.style.translate = ''; if (!calm) x.animate([{ translate: by + 'px 0' }, { translate: go ? `${-step * 60 + by}px 0` : '0 0' }], { duration: go ? 140 : 320, easing: ease }); });
      if (go) to.click();
    },
  });
  if (list && phone.matches) {
    const letters = [...ent.querySelectorAll('.mwn button')];
    finger(list, letters, () => letters.findIndex(b => b.getAttribute('aria-current') === 'true'), () => [...list.querySelectorAll('.vis .mwi>*')], (k, on) => { ent.classList.toggle('drag', on); ent.style.setProperty('--k', k); });
  }
  const cases = document.querySelector('.cfm');
  if (cases && matchMedia('(max-width:980px)').matches) {
    const names = [...cases.querySelectorAll('.pg button')];
    finger(cases.querySelector('.fr'), names, () => names.findIndex(b => b.classList.contains('on')), () => [...cases.querySelectorAll('.se.vis .zm,.se.vis .tx')]);
  }

  /* Why Rokkun: the four reasons are cards to swipe, as on the MOVE pages; a line under them shows where you are */
  const why = document.querySelector('.wyl');
  if (why) {
    const bar = document.createElement('p'), run = document.createElement('i'); bar.className = 'wyb'; bar.setAttribute('aria-hidden', 'true'); bar.append(run); why.after(bar);
    let due = 0;
    const draw = () => { due = 0; const p = why.scrollLeft / Math.max(1, why.scrollWidth - why.clientWidth); run.style.transform = `translate3d(${Math.min(1, Math.max(0, p)) * (why.children.length - 1) * 100}%,0,0)`; };
    why.addEventListener('scroll', () => { due ||= requestAnimationFrame(draw); }, { passive: true });
    const reach = () => { why.tabIndex = phone.matches ? 0 : -1; }; reach(); phone.addEventListener('change', reach);
  }

  /* The banner's words sink and fade as it leaves, and come back with it. By script, not animation-timeline: on an iPhone that effect
     could stay at its end, so the words were still faded at the top of the page (Akshay, 26 Dec 2026). The same in ds/st-phone.js */
  const hero = document.querySelector('.hero'), said = hero && hero.querySelector('.w');
  if (said && !calm) {
    const leave = () => { // 0 until the foot of the banner is in view (or, if it is shorter than the screen, until it moves), 1 when it is gone
      const b = hero.getBoundingClientRect(), k = phone.matches ? Math.min(1, Math.max(0, (-b.top - Math.max(0, b.height - innerHeight)) / Math.min(b.height, innerHeight))) : 0;
      said.style.opacity = k ? 1 - .9 * k : ''; said.style.transform = k ? `translate3d(0,${120 * k}px,0)` : '';
    };
    ['scroll', 'resize', 'pageshow'].forEach(e => addEventListener(e, leave, { passive: true })); leave();
  }

  /* Entrances. Every headline comes up word by word, then its lead line and link; rows and cards follow as they are reached.
     Each plays once. Except for the banner, what follows the scroll itself is in the CSS (animation-timeline), so the browser can run it on its own */
  if (phone.matches && !calm && 'IntersectionObserver' in window) {
    const main = document.querySelector('main'), all = q => [...main.querySelectorAll(q)];
    const words = h => { const out = [], walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType !== 3) { if (c.nodeName !== 'BR') walk(c); return; }
      const f = document.createDocumentFragment();
      c.data.split(/([ \n\t]+)/).forEach(t => { if (!t.trim()) { f.append(t); return; } const o = document.createElement('span'), i = document.createElement('span'); o.className = 'wd'; i.textContent = t; o.append(i); f.append(o); out.push(i); });
      c.replaceWith(f); }); walk(h); return out; };
    const up = (x, delay, y = 28, ms = 800) => x.animate([{ opacity: 0, transform: `translate3d(0,${y}px,0)` }, { opacity: 1, transform: 'none' }], { duration: ms, delay, easing: ease, fill: 'backwards' });
    const word = (x, delay) => x.animate([{ transform: 'translate3d(0,112%,0) rotate(5deg)' }, { transform: 'none' }], { duration: 900, delay, easing: ease, fill: 'backwards' });
    /* the banner, on arrival */
    words(main.querySelector('h1')).forEach((x, i) => word(x, 80 + i * 70)); all('.hx-lead,.hero .btn,.hero .rate').forEach((x, i) => up(x, 520 + i * 110));
    const jobs = new Map(), hide = x => x.classList.add('pre'), show = x => x.classList.remove('pre');
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, n) => { io.unobserve(e.target); jobs.get(e.target)(n); }), { rootMargin: '0px 0px -12% 0px' });
    const add = (x, parts, play) => { if (x.getBoundingClientRect().top < innerHeight) return; parts.forEach(hide); jobs.set(x, n => { parts.forEach(show); play(n); }); io.observe(x); };
    all('section h2').forEach(h => { const s = h.closest('section'), before = s.querySelector('.k'), after = [...s.querySelectorAll('.st-lead,.csh a.lk,.wyh a.lk,.top a.lk,.nxr .btn')], w = words(h);
      add(h, [h, before, ...after], () => { up(before, 0, 16, 600); w.forEach((x, i) => word(x, 60 + i * 55)); after.forEach((x, i) => up(x, 260 + w.length * 30 + i * 100)); }); });
    all('.wall .sg-l,.ent .obl,.wyl,.fx li>*,.cs .pg').forEach(x => add(x, [x], n => up(x, n * 80)));
    /* MOVE: the open step's words arrive one after another with the card */
    all('.mwc').forEach(c => { const p = [...c.querySelectorAll('.vis :is(h3,.mwt,.mwd li,.mwg)')]; add(c, [], () => p.forEach((x, i) => up(x, 80 + i * 70, 32))); });
    all('.inp a').forEach(a => { const p = [a.querySelector('.ina'), a.querySelector('.int')]; add(a, p, n => { p.forEach((x, i) => x.animate([{ opacity: 0, transform: `translate3d(${i ? 40 : -24}px,0,0)` }, { opacity: 1, transform: 'none' }], { duration: 850, delay: n * 90 + i * 70, easing: ease, fill: 'backwards' })); }); });
  }
})();
