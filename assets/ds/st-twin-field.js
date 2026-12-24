/* Your next step on the two digital twin pages: the card stands between a thing and its twin. Above, a landscape of solid blocks (the real one);
   below, the same landscape as a line drawing (the twin). What happens above shows below a moment later: the slow waves, the mouse, and now and then
   one spot that turns yellow, is found by the twin, and turns blue again.
   Use: <canvas className="nx-sq" data-twin="" aria-hidden="true" /> first in #contact. */
(() => {
  const c = [...document.querySelectorAll('canvas[data-twin]')].find(e => e.parentElement.offsetParent), s = c && c.parentElement; if (!s) return;
  const g = c.getContext('2d'), card = s.querySelector('.nxc,.nx-c'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const F = 500, NEAR = 0.94, FAR = 4.4, LAG = 0.55, LIFE = 4.6;
  const TONES = ['#DAE5FF', '#B7CCFF', '#7FA6FB', '#386AF8', '#1D4CD0'];
  const sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  let W = 0, H = 0, U = 56, zs = [], on = false, t0 = 0, last = 0, spot = null, next = 2.2;
  /* the mouse, as a place on the ground: `a` follows it above, `b` follows `a` below */
  const m = { x: 0, z: 1, k: 0 }, a = { x: 0, z: 1, k: 0 }, b = { x: 0, z: 1, k: 0 };
  /* height of the ground, 0 to 1, at a place and a time */
  const rise = (x, z, t, p) => {
    let v = 0.42 + 0.26 * Math.sin(x * 0.0061 + z * 2.1 - t * 0.55) + 0.22 * Math.sin(x * 0.0034 - z * 3.3 + t * 0.4 + 1.4) + 0.1 * Math.sin(x * 0.013 + t * 0.7);
    if (p.k > 0.01) v += 0.75 * p.k * Math.exp(-((x - p.x) ** 2 + ((z - p.z) * F) ** 2) / 26000);
    return Math.min(1.25, Math.max(0, v));
  };
  const place = (x, z, v, up) => [W / 2 + x / z, H / 2 + (up ? -1 : 1) * (H / 2 - v * 46) / z];
  const half = z => Math.ceil((W / 2 * z) / U) + 1;
  const draw = t => {
    g.clearRect(0, 0, W, H);
    const open = calm ? 1 : sm(t / 1.6), openB = calm ? 1 : sm((t - LAG) / 1.6);
    /* the twin: lines, far to near */
    g.lineWidth = 1; g.strokeStyle = '#386AF8';
    let prev = null;
    for (const z of zs) {
      const n = half(FAR), row = [], fade = sm((FAR - z) / 2.6) * openB;
      for (let i = -n; i <= n; i++) row.push(place(i * U, z, rise(i * U, z, t - LAG, b) * openB, false));
      g.globalAlpha = 0.5 * fade; g.beginPath();
      row.forEach((p, i) => { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); });
      if (prev) row.forEach((p, i) => { if (p[0] > -U && p[0] < W + U) { g.moveTo(prev[i][0], prev[i][1]); g.lineTo(p[0], p[1]); } });
      g.stroke(); prev = row;
    }
    /* the real one: solid blocks */
    for (const z of zs) {
      const n = half(z), fade = sm((FAR - z) / 2.6) * open;
      for (let i = -n; i <= n; i++) {
        const x = i * U, v = rise(x, z, t, a), p = place(x, z, v * open, true), w = U * (0.3 + 0.42 * Math.min(1, v)) / z;
        g.globalAlpha = fade * (0.5 + 0.5 * Math.min(1, v)); g.fillStyle = TONES[Math.min(4, Math.floor(v * 4.2))];
        g.fillRect(p[0] - w / 2, p[1] - w * 0.32, w, w * 0.64);
      }
    }
    if (spot) {
      const q = t - spot.t, A = place(spot.x, spot.z, rise(spot.x, spot.z, t, a), true), B = place(spot.x, spot.z, rise(spot.x, spot.z, t - LAG, b), false), w = U * 0.8 / spot.z;
      const show = sm(q / 0.4) * sm((LIFE - q) / 0.6), found = sm((q - 1.1) / 0.4) * sm((LIFE - q) / 0.6), fixed = q > 3;
      const col = fixed ? '#1D4CD0' : '#FFC44D', reach = sm((q - 0.3) / 0.8);
      g.globalAlpha = 0.55 * show; g.strokeStyle = '#386AF8'; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(A[0], A[1] + (B[1] - A[1]) * reach); g.stroke();
      g.globalAlpha = show; g.fillStyle = col; g.fillRect(A[0] - w / 2, A[1] - w * 0.32, w, w * 0.64);
      g.globalAlpha = found; g.fillRect(B[0] - w / 2, B[1] - w * 0.32, w, w * 0.64);
      const r = (q - 1.1) % 1.1; if (q > 1.1 && !fixed) { const o = w * (1 + r * 1.6); g.globalAlpha = found * (1 - r / 1.1); g.strokeStyle = '#143DB2'; g.strokeRect(B[0] - o / 2, B[1] - o * 0.32, o, o * 0.64); }
    }
    g.globalAlpha = 1;
  };
  /* a spot beside the card where there is room, so the line between the two is seen; otherwise above it */
  const pick = t => {
    const side = Math.random() < 0.5 ? -1 : 1, room = (W - card.offsetWidth) / 2, z = zs[zs.length - 3 - Math.floor(Math.random() * 3)];
    const sx = room > 70 ? side * (card.offsetWidth / 2 + room * (0.3 + Math.random() * 0.45)) : side * W * (0.1 + Math.random() * 0.3);
    spot = { x: Math.round(sx * z / U) * U, z, t };
  };
  const size = () => {
    if (s.clientWidth === W && s.clientHeight === H) return;
    const d = Math.min(devicePixelRatio || 1, 2); W = s.clientWidth; H = s.clientHeight; U = W > 980 ? 56 : 44;
    c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    zs = []; for (let z = NEAR; z < FAR; z += U / F) zs.unshift(z); spot = null;
    if (calm) { pick(0); spot.t = 9 - 2; draw(9); } else if (t0 && !on) draw((performance.now() - t0) / 1e3);
  };
  new ResizeObserver(size).observe(s); size(); if (calm) return;
  const ease = (p, q, k) => { p.x += (q.x - p.x) * k; p.z += (q.z - p.z) * k; p.k += (q.k - p.k) * k; };
  const loop = now => {
    if (!on) return; requestAnimationFrame(loop); if (now - last < 30 || document.hidden) return; last = now;
    const t = (now - t0) / 1e3; ease(a, m, 0.16); ease(b, a, 0.07);
    if (spot && t - spot.t > LIFE) { spot = null; next = t + 1.2; } if (!spot && t > next) pick(t);
    draw(t);
  };
  new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v && !on) { t0 = t0 || performance.now(); on = true; requestAnimationFrame(loop); } else if (!v) on = false; }, { threshold: 0.15 }).observe(s);
  s.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = s.getBoundingClientRect(), y = Math.max(0.24, Math.abs(e.clientY - r.top - H / 2) / (H / 2)); m.z = Math.min(FAR, 1 / y); m.x = (e.clientX - r.left - W / 2) * m.z; m.k = 1;
  });
  s.addEventListener('pointerleave', () => { m.k = 0; });
})();
