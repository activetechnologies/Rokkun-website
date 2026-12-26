/* Dark theme in the browser: the switch in the header, and the dark colours of the header and menu. They live in a shadow root with
   their own styles, so their dark rules are made here from those styles with the same map the pages use (st-dark-map.js).
   Loaded after st-nav.js and st-menu.js. The page's own dark stylesheet is chosen in the head, before anything is drawn. */
(() => {
  const html = document.documentElement;
  const host = document.getElementById('rk-hd');
  const root = host && host.shadowRoot;
  if (!root || !window.RKT) return;
  const { css, words } = window.RKT;
  const isDark = () => html.dataset.theme === 'dark';

  /* ---------- colours of the header and menu ---------- */
  /* the header looks the same in both themes while it lies over the deep blue hero; the button's dark look is written by hand below */
  const SAME = /\.(btn|rk-gt|btn-lb)\b|\.hd:not\(\.sc\):not\(\.op\)/;
  const ON = ':host([data-theme=dark])';
  const split = (s) => s.split(/,(?![^(]*\))/).map((x) => x.trim());
  const under = (s) => (s.startsWith(':host') ? ON + s.slice(5) : `${ON} ${s}`);
  const rules = (list) => [...list].map((r) => {
    if (r.selectorText) {
      const out = [];
      for (const same of [true, false]) {
        const sel = split(r.selectorText).filter((s) => SAME.test(s) === same);
        if (!sel.length) continue;
        const body = [...r.style.cssText.matchAll(/([-\w]+)\s*:\s*((?:[^;()"']|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|"[^"]*"|'[^']*')+)/g)].map(([, prop, raw]) => {
          const loud = / ?!important\s*$/.test(raw), value = raw.replace(/ ?!important\s*$/, '').trim(), dark = window.rkDarkMap.declaration(prop, value);
          return dark === null ? '' : `${prop}:${same ? value : dark}${loud ? '!important' : ''}`;
        }).filter(Boolean).join(';');
        if (body) out.push(`${sel.map(under).join(',')}{${body}}`);
      }
      return out.join('\n');
    }
    if (r.media) { const inner = rules(r.cssRules); return inner && `@media ${r.media.mediaText}{${inner}}`; }
    return '';
  }).filter(Boolean).join('\n');

  /* what the map cannot know */
  const B = `${ON} :is(.hd,.hd:not(.sc):not(.op),.sh,.sh-l,.l1,.dd) :is(.rk-gt.rk-gt.rk-gt.rk-gt,.btn.btn.btn.btn)`, HOVER = `${B}:is(:hover,:focus-visible)`;
  const BY_HAND = `
:host([data-theme=dark]){color-scheme:dark}
/* the button is white, as in ds/st-dark.css */
${B}{background:#fff!important}
${B}::before{background:linear-gradient(112deg,#1D4CD0,#3565F2)}
${B} .btn-lb.btn-lb.btn-lb{color:#143DB2!important}
${B} :is(i,b){background:#2456DE!important;color:#fff!important}
${HOVER} .btn-lb.btn-lb.btn-lb{color:#fff!important}
${HOVER} :is(i,b){background:#fff!important;color:#2456DE!important}
${B} .btn-lb.btn-lb::after{background:linear-gradient(90deg,#fff,#C9D9FF)}
${ON} .hd.sc{background:rgba(11,17,32,.86);border-bottom-color:rgba(205,219,247,.12)}
${ON} :is(.hd.op,.dd-c){background:#0F172A}
${ON} .cur{background:rgba(5,8,16,.66)}
${ON} :is(.sh,.sh-l,.l2){background:#0B1120}
${ON} :is(.zA,.zB,.mz){background:none!important}
${ON} .logo svg [fill="#172C50" i]{fill:#fff}
${ON} .mb:not([aria-expanded=true]){background:#131C30}
${ON} .mb[aria-expanded=true] i{background:#fff}
${ON} .l2-h{background:rgba(11,17,32,.94)}
${ON} .ar rect.kw{fill:#F1F4FA}${ON} .ar rect.k1{fill:#C9D9FF}${ON} .ar.ent rect.k1{fill:#2C4A94}
${ON} .ar.ar.ar{--pb:#1B2C57}
${ON} .pn .s:nth-child(1),${ON} .vs:nth-child(1){--lc:#4A72DA}
`;
  const sheet = document.createElement('style');
  sheet.dataset.own = '';
  const made = (r) => [...r.querySelectorAll('style:not([data-own])')].map((s) => rules(s.sheet.cssRules)).join('\n');
  /* parts of a page that keep their styles to themselves in the same way (the sample screens of What we build) */
  const parts = [...document.querySelectorAll('body *')].filter((e) => e.shadowRoot && e !== host).map((e) => ({ e, sheet: document.createElement('style') }));
  /* colours written on the elements themselves, also on those a sample screen draws later */
  const INK = ['#172C50', '#143DB2', '#4A5872', '#56627A', '#6B7790', '#2F6B33', '#8A5A12'], TINT = ['#fff', '#F7F8FB', '#F2F4F7', '#EEF1F6', '#E9EFFE', '#EAF0FF', '#E5F4E4', '#FFF3E2'];
  const ART = ['#BCCFFB', '#E9EFFE', '#EAF0FF', '#DAE5FF', '#C9D9FF', '#172C50', '#143DB2'];
  const map = (prop, list, sel) => list.map((c) => `${sel(prop, c).map((x) => `${ON} ${x}`).join(',')}{${prop}:${window.rkDarkMap.declaration(prop, c)}!important}`);
  /* a style set by a script is kept as `background: rgb(…)`, not as it was written */
  const rgb = (c) => `rgb(${(c.length === 4 ? [...c.slice(1)].map((x) => x + x) : c.slice(1).match(/../g)).map((x) => parseInt(x, 16)).join(', ')})`;
  const styled = (prop, c) => [`[style^="${prop}:${c}" i]`, `[style*=";${prop}:${c}" i]`, `[style*="; ${prop}:${c}" i]`, `[style^="${prop}: ${rgb(c)}"]`, `[style*="; ${prop}: ${rgb(c)}"]`];
  const WRITTEN = [...map('color', INK, styled), ...map('background', TINT, styled), ...['fill', 'stroke'].flatMap((p) => map(p, ART, (prop, c) => [`[${prop}="${c}" i]`]))].join('\n');
  /* the blue strip in a sample screen is one step deeper, so the small yellow and grey words on it can be read */
  /* the button under the boxes of What we build: white, as every button in ds/st-dark.css */
  const NEXT = `${ON} .nxb.nxb{background:#fff}${ON} .nxb.nxb span{color:#143DB2}${ON} .nxb.nxb i{background:#2456DE;color:#fff}
@media (hover:hover){${ON} .nxb.nxb::before{background:linear-gradient(112deg,#1D4CD0,#3565F2)}${ON} .nxb.nxb:hover span{color:#fff}${ON} .nxb.nxb:hover i{background:#fff;color:#2456DE}}`;
  const paintPart = (p, dark) => {
    p.sheet.remove();
    p.sheet.dataset.own = '';
    if (dark) p.e.dataset.theme = 'dark'; else delete p.e.dataset.theme;
    if (dark) { p.sheet.textContent = `${made(p.e.shadowRoot)}\n${WRITTEN}\n${ON}{color-scheme:dark}\n${ON} .nvy{background:linear-gradient(112deg,#143DB2,#1D4CD0)}\n${NEXT}`; p.e.shadowRoot.append(p.sheet); }
  };
  /* a part made later, such as the drawer of a What we build box (st-bento.js), says so itself */
  addEventListener('rk-part', (e) => { const p = { e: e.detail, sheet: document.createElement('style') }; parts.push(p); paintPart(p, isDark()); });
  const paint = () => {
    const dark = isDark();
    sheet.remove();
    if (dark) { sheet.textContent = made(root) + BY_HAND; root.append(sheet); }
    parts.forEach((p) => paintPart(p, dark));
  };

  /* ---------- the switch ---------- */
  const over = `${host.classList.contains('rk-deep') ? '' : '.none '}.hd:not(.sc):not(.op)`;
  const look = document.createElement('style');
  look.dataset.own = '';
  look.textContent = `
.tg{position:relative;flex:none;display:grid;place-items:center;width:40px;height:40px;margin:0 -8px 0 -12px;color:var(--ink);transition:color .3s}
.tg svg{width:20px;height:20px;overflow:visible}
.tg :is(.sun,.moon){transform-origin:50% 50%;transform-box:view-box;transition:transform .6s var(--E),opacity .3s}
.tg .moon,${ON} .tg .sun{opacity:0;transform:rotate(-70deg) scale(.5)}
${ON} .tg .moon{opacity:1;transform:none}
.tg:is(:hover,:focus-visible){color:#143DB2}${ON} .tg:is(:hover,:focus-visible){color:#8FB0FF}
${over} .tg.tg{color:#fff}
@media (max-width:1023px){.tg{width:44px;height:44px;margin:0 -8px 0 auto}.mb{margin-left:0}}
@media (prefers-reduced-motion:reduce){.tg *{transition:none!important}}`;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tg';
  button.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="sun"><circle cx="10" cy="10" r="3.6"/><path d="M10 1.8v1.8M10 16.4v1.8M1.8 10h1.8M16.4 10h1.8M4.2 4.2l1.3 1.3M14.5 14.5l1.3 1.3M4.2 15.8l1.3-1.3M14.5 5.5l1.3-1.3"/></g><path class="moon" d="M16.6 11.9A7 7 0 0 1 8.1 3.4a7 7 0 1 0 8.5 8.5z"/></svg>';
  root.append(look);
  root.querySelector('.hi > .rk-gt').before(button);

  /* ---------- light or dark ---------- */
  const bar = document.querySelector('meta[name=theme-color]');
  const light = bar && bar.content;
  /* browsers that let a page colour their bar (Safari up to iOS 18, Chrome on Android) take the colour of the banner while it is at the top */
  const hero = document.querySelector('main section');
  let atTop = !!hero;
  const tint = () => {
    if (!bar) return;
    const s = atTop && getComputedStyle(hero), own = s && (/^rgb\(/.test(s.backgroundColor) ? s.backgroundColor : (s.backgroundImage.match(/rgb\([^)]*\)/) || [])[0]);
    bar.content = own || (isDark() ? '#0B1120' : light);
  };
  if (hero) new IntersectionObserver((e) => { atTop = e[e.length - 1].isIntersecting; tint(); }, { rootMargin: '0px 0px -98% 0px' }).observe(hero);
  const show = () => {
    const dark = isDark(), label = dark ? words.toLight : words.toDark;
    host.toggleAttribute('data-theme', dark);
    if (dark) host.setAttribute('data-theme', 'dark');
    button.setAttribute('aria-label', label);
    button.title = label;
    tint();
    paint();
  };
  const turn = (dark) => {
    const link = document.getElementById('rk-dark');
    const go = () => {
      if (link) link.disabled = !dark; /* its movements carry the same names as the light ones */
      if (dark) html.dataset.theme = 'dark'; else delete html.dataset.theme;
      show();
      dispatchEvent(new Event('rk-theme'));
      dispatchEvent(new Event('resize')); /* pictures that stand still draw themselves again */
    };
    if (!dark || link) { go(); return; }
    const l = document.createElement('link');
    l.id = 'rk-dark'; l.rel = 'stylesheet'; l.href = css; l.onload = go;
    document.head.append(l);
  };
  button.addEventListener('click', () => {
    const dark = !isDark();
    /* a choice that matches the device is no choice of its own: forget it, so the site follows the device again */
    const same = dark === matchMedia('(prefers-color-scheme:dark)').matches;
    try { if (same) localStorage.removeItem('rk-theme'); else localStorage.setItem('rk-theme', dark ? 'dark' : 'light'); } catch { /* the choice then lasts for this page only */ }
    turn(dark);
  });
  /* the device changes while the page is open: follow it, unless the visitor chose for themselves */
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', (e) => { let own; try { own = localStorage.getItem('rk-theme'); } catch { /* none */ } if (!own) turn(e.matches); });
  /* the choice was made elsewhere: on another page, before the visitor came back to this one as the browser had kept it, or in another tab */
  const follow = () => {
    let own; try { own = localStorage.getItem('rk-theme'); } catch { /* none */ }
    const dark = own ? own === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
    if (dark !== isDark()) turn(dark);
  };
  addEventListener('pageshow', (e) => { if (e.persisted) follow(); });
  addEventListener('storage', (e) => { if (e.key === 'rk-theme') follow(); });
  show();
})();
