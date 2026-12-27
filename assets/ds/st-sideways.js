/* A phone held sideways: the footer, the header and the camera's strip, on every page with a layout for it. Sideways.tsx fetches it the first time the phone is held that way. Styles: st-sideways.css */
(() => {
  const low = matchMedia('(min-width:641px) and (max-width:980px) and (max-height:500px) and (hover:none)');

  /* the footer's groups open and close */
  document.querySelectorAll('footer.fz .rf-h').forEach(h => h.addEventListener('click', () => {
    if (low.matches) h.querySelector('.rf-b').setAttribute('aria-expanded', h.parentElement.classList.toggle('open'));
  }));

  /* the header draws itself in a shadow root: a slimmer one, clear of the camera */
  let tries = 0;
  const header = () => {
    const root = document.getElementById('rk-hd').shadowRoot;
    if (!root || !root.querySelector('.hd')) { if (tries++ < 120) requestAnimationFrame(header); return; }
    const s = document.createElement('style');
    s.textContent = `@media ${low.media}{:host{--hd:52px}.hi.hi.hi{padding-inline:var(--side,40px)}.logo.logo svg{width:124px}.mb.mb{width:40px;height:40px}}`; root.append(s);
  };
  header();

  /* Chrome on an iPhone starts the page beside the camera and leaves a strip in the page's own colour: it takes the colour of the section in view */
  const html = document.documentElement, solid = /rgb\((\d+), (\d+), (\d+)\)/;
  let due = 0;
  const edge = () => {
    due = 0; if (!low.matches) return;
    for (let e = document.elementFromPoint(2, innerHeight / 2); e && e !== html; e = e.parentElement) {
      const s = getComputedStyle(e), c = s.backgroundColor, g = /^linear/.test(s.backgroundImage) && s.backgroundImage.match(solid);
      if (/^rgb\(/.test(c) || g) { html.style.backgroundColor = /^rgb\(/.test(c) ? c : g[0]; return; }
    }
  };
  const soon = () => { due ||= requestAnimationFrame(edge); };
  addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon);

  const turn = () => { if (low.matches) soon(); else html.style.backgroundColor = ''; };
  low.addEventListener('change', turn); turn();
})();
