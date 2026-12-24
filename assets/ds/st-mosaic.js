/* Your next step on the four MOVE pages: the data mosaic behind the closing card, as it was on staging (Akshay, 24 Dec 2026), with the theme's square corners.
   Tiles are cream and pale cyan at the edges and turn blue towards the card; they fill in from the edges once, then a few light up now and then.
   Use: <canvas className="nx-sq" data-mosaic="" aria-hidden="true" /> first in #contact, with the card in .nxc (desktop) or .nx-c (phone and tablet). */
(() => {
  const c = [...document.querySelectorAll('canvas[data-mosaic]')].find(e => e.parentElement.offsetParent), s = c && c.parentElement; if (!s) return;
  const g = c.getContext('2d'), card = s.querySelector('.nxc,.nx-c'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const C = ['#FFE6C7', '#F2C894', '#CDEFF3', '#7FD0D8', '#CCDDFF', '#A9C2FC', '#7FA6FB', '#386AF8'];
  let W = 0, H = 0, S, tiles = [], t0 = 0, on = false, raf = 0;
  const build = () => {
    const d = Math.min(devicePixelRatio || 1, 2), gap = W > 980 ? 9 : 8; S = W > 980 ? 16 : 14;
    c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); tiles = [];
    const k = card.getBoundingClientRect(), r = s.getBoundingClientRect(), mx = (k.left + k.right) / 2 - r.left, my = (k.top + k.bottom) / 2 - r.top, far = Math.hypot(W / 2, H / 2);
    for (let y = 4; y < H; y += S + gap) for (let x = 4; x < W; x += S + gap) {
      const near = 1 - Math.min(1, Math.hypot(x - mx, y - my) / far), q = Math.random();
      if (Math.random() > 0.45 + near * 0.45) continue;
      tiles.push({ x, y, near, col: near > 0.62 ? C[5 + Math.floor(q * 3)] : near > 0.42 ? C[2 + Math.floor(q * 4)] : C[Math.floor(q * 4)], a: 0.14 + near * 0.44 * (0.4 + q * 0.6), f: 0 });
    }
  };
  const draw = now => {
    if (!t0) t0 = now;
    const t = calm ? 3 : (now - t0) / 1000 * 0.7; g.clearRect(0, 0, W, H);
    for (const p of tiles) {
      const in_ = Math.min(1, Math.max(0, (t - p.near) * 2.2)); if (!in_) continue;
      let a = p.a * in_;
      if (!calm && in_ >= 1) { if (Math.random() < 0.0007) p.f = 1; if (p.f > 0) { a = Math.min(0.8, a + p.f * 0.4); p.f -= 0.018; } }
      const z = S * (0.6 + 0.4 * in_), o = (S - z) / 2;
      g.globalAlpha = a; g.fillStyle = p.col; g.fillRect(p.x + o, p.y + o, z, z);
    }
    g.globalAlpha = 1;
  };
  const loop = now => { draw(now); if (on) raf = requestAnimationFrame(loop); };
  new ResizeObserver(() => { if (s.clientWidth === W && s.clientHeight === H) return; W = s.clientWidth; H = s.clientHeight; build(); if (calm || (t0 && !on)) draw(performance.now()); }).observe(s);
  if (calm) { addEventListener('rk-theme', () => draw(performance.now())); return; }
  new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(loop); }, { threshold: 0.15 }).observe(s);
})();
