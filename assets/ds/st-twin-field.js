/* Your next step on the two digital twin pages: one wave and its twin, in the flat, coloured marks of the staging closings (Akshay, 24 Dec 2026).
   Columns of small dashes rise from behind the card; the same columns hang below it and follow a moment later. Cream and cyan at the
   edges, blue towards the card, like the data mosaic. The mouse lifts the wave near it, and the twin follows.
   Use: <canvas className="nx-sq" data-twin="" aria-hidden="true" /> first in #contact, with the card in .nxc (desktop) or .nx-c (phone and tablet). */
(() => {
  const c = [...document.querySelectorAll('canvas[data-twin]')].find(e => e.parentElement.offsetParent), s = c && c.parentElement; if (!s) return;
  const g = c.getContext('2d'), card = s.querySelector('.nxc,.nx-c'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const WARM = ['#FFDDB0', '#F6CF9C', '#FFE6C7'], SEA = ['#A5E0E6', '#7FD0D8', '#CDEFF3'], SKY = ['#CCDDFF', '#A9C2FC', '#BFD3FF'], BLUE = ['#7FA6FB', '#386AF8', '#5C87FA'];
  const LAG = 0.7, REST = '#EEF3FE';
  let dim = 1, W = 0, H = 0, tw, th, px, py, mid, cols = [], rows = 0, t0 = 0, last = 0, on = false, raf = 0;
  const m = { x: 0, k: 0 }, a = { x: 0, k: 0 }, b = { x: 0, k: 0 };
  const pick = l => l[Math.floor(Math.random() * l.length)];
  const build = () => {
    const d = Math.min(devicePixelRatio || 1, 2), big = W > 980, r = s.getBoundingClientRect(), k = card.getBoundingClientRect();
    c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    tw = big ? 24 : 18; th = big ? 8 : 7; px = tw + (big ? 8 : 7); py = th + (big ? 8 : 7);
    mid = (k.top + k.bottom) / 2 - r.top; const half = k.height / 2; rows = Math.ceil(Math.max(mid, H - mid) / py);
    const n = Math.ceil(W / px / 2) + 1; cols = [];
    for (let i = -n; i <= n; i++) {
      const e = Math.min(1, Math.abs(i * px) / (W / 2)), tiles = [];
      for (let j = 0; j < rows; j++) {
        const v = e + (Math.random() - 0.5) * 0.42;
        tiles.push(pick(v > 0.86 ? WARM : v > 0.62 ? SEA : v > 0.4 ? SKY : BLUE));
      }
      /* above the card the wave never falls behind it; away from the card's sides it may, on a slope */
      const x = W / 2 + i * px, away = Math.max(0, k.left - r.left - x, x - (k.right - r.left)) / (big ? 300 : 160), n0 = Math.min(1, away), ease = n0 * n0 * (3 - 2 * n0);
      /* [lowest, highest] above the card, then below it: the room there can differ */
      const span = room => { const near = half + (room - half) * 0.28; return [near + (room * 0.3 - near) * ease, room * (0.98 - 0.06 * ease)]; };
      cols.push({ x, e, tiles, up: span(mid), down: span(H - mid) });
    }
  };
  /* 0 to 1: how high the wave stands at x */
  const wave = (x, t, p) => {
    let v = 0.46 + 0.3 * Math.sin(x * 0.0078 - t * 0.6) + 0.19 * Math.sin(x * 0.0171 + t * 0.45 + 1.3) + 0.09 * Math.sin(x * 0.041 - t * 0.95);
    if (p.k > 0.01) v += 0.6 * p.k * Math.exp(-((x - p.x) ** 2) / 14000);
    return Math.min(1, Math.max(0, v));
  };
  const side = (up, t, p, grow) => {
    for (const q of cols) {
      const g0 = Math.min(1, Math.max(0, grow * 1.8 - q.e * 0.8)), [low, high] = up ? q.up : q.down, top = (low + (high - low) * wave(q.x, t, p)) * g0 * (2 - g0);
      for (let j = 0; j < rows; j++) {
        const y = py / 2 + j * py, f = Math.min(1, Math.max(0, (top - y) / py + 0.5)), yy = up ? mid - y - th / 2 : mid + y - th / 2;
        if (f < 1) { g.globalAlpha = 1; g.fillStyle = REST; g.fillRect(q.x - tw / 2, yy, tw, th); }
        if (f > 0) { g.globalAlpha = dim * f * Math.max(0.42, 1 - (top - y) / ((up ? mid : H - mid) * 0.75)); g.fillStyle = q.tiles[j]; g.fillRect(q.x - tw / 2, yy, tw, th); }
      }
    }
    g.globalAlpha = 1;
  };
  const draw = now => {
    if (!t0) t0 = now;
    const t = calm ? 6 : (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000); last = now;
    const go = (p, q, v) => { const n = 1 - Math.exp(-dt * v); p.x += (q.x - p.x) * n; p.k += (q.k - p.k) * n; };
    if (!calm) { go(a, m, 7); go(b, a, 2.6); }
    g.clearRect(0, 0, W, H); dim = document.documentElement.dataset.theme === 'dark' ? 0.5 : 1;
    side(true, t, a, calm ? 1 : t / 1.4); side(false, t - (calm ? 0 : LAG), b, calm ? 1 : (t - LAG * 0.6) / 1.4);
  };
  const loop = now => { draw(now); if (on) raf = requestAnimationFrame(loop); };
  new ResizeObserver(() => { if (s.clientWidth === W && s.clientHeight === H) return; W = s.clientWidth; H = s.clientHeight; build(); if (calm || (t0 && !on)) draw(performance.now()); }).observe(s);
  if (calm) { addEventListener('rk-theme', () => draw(performance.now())); return; }
  if (matchMedia('(hover:hover)').matches) {
    s.addEventListener('pointermove', e => { const x = e.clientX - s.getBoundingClientRect().left; if (m.k === 0 && a.k < 0.05) a.x = b.x = x; m.x = x; m.k = 1; });
    s.addEventListener('pointerleave', () => { m.k = 0; });
  }
  new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(loop); }, { threshold: 0.15 }).observe(s);
})();
