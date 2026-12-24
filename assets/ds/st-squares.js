/* Your next step on a stage page: a field of small squares that swells in slow waves; the highest spots turn yellow, and the squares near the mouse grow. */
(() => {
  const c = [...document.querySelectorAll('canvas[data-squares]')].find(e => e.parentElement.offsetParent), s = c && c.parentElement; if (!s) return;
  const g = c.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const TONES = ['#DAE5FF', '#DAE5FF', '#C9D9FF', '#B7CCFF', '#7FA6FB'];
  const rnd = i => { const v = Math.sin(i * 127.1 + 7) * 43758.5453; return v - Math.floor(v); };
  const sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  let W, H, P, n = [], on = false, t0 = 0, last = 0, mx = 0, my = 0, m = 0, over = false;
  const draw = t => {
    g.clearRect(0, 0, W, H);
    for (const q of n) {
      const seen = calm ? 1 : sm(t * 1.1 - (1 - q.y / H) * 0.9 - q.r * 0.3); if (!seen) continue;
      let v = 0.5 + 0.3 * Math.sin(q.x * 0.0068 + q.y * 0.0052 - t * 0.3) + 0.28 * Math.sin(q.x * 0.0031 - q.y * 0.0115 + t * 0.22 + 1.4);
      if (m > 0.01) v += 0.45 * m * Math.exp(-((q.x - mx) ** 2 + (q.y - my) ** 2) / 14000);
      v = sm(v) * (0.82 + 0.18 * q.r);
      const z = (2 + v * P * 0.44) * seen;
      g.globalAlpha = q.f * (0.55 + 0.45 * v);
      g.fillStyle = q.u && v > 0.45 ? '#FFC44D' : TONES[Math.min(4, Math.floor(v * 4 + q.b * 1.1))];
      g.fillRect(q.x - z / 2, q.y - z / 2, z, z);
    }
    g.globalAlpha = 1;
  };
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2); W = s.clientWidth; H = s.clientHeight; P = W > 980 ? 28 : 24;
    c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const cx = Math.ceil(W / P), cy = Math.ceil(H / P), ox = (W - (cx - 1) * P) / 2, oy = (H - (cy - 1) * P) / 2; n = [];
    for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) n.push({ x: ox + i * P, y: oy + j * P, r: rnd(i * 31 + j * 57 + 3), b: rnd(i * 17 + j * 91 + 11), u: rnd(i * 13 + j * 71 + 5) > 0.965, f: 0.15 + 0.85 * sm(Math.min(j + 0.6, cy - j - 0.4) / 3.2) });
    draw(calm ? 9 : t0 ? (performance.now() - t0) / 1e3 : 0);
  };
  new ResizeObserver(size).observe(s); size(); if (calm) return;
  const loop = now => { if (!on) return; requestAnimationFrame(loop); if (now - last < 30 || document.hidden) return; last = now; m += ((over ? 1 : 0) - m) * 0.08; draw((now - t0) / 1e3); };
  new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v && !on) { t0 = t0 || performance.now(); on = true; requestAnimationFrame(loop); } else if (!v) on = false; }, { threshold: 0.15 }).observe(s);
  s.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = s.getBoundingClientRect(); over = true; mx = e.clientX - r.left; my = e.clientY - r.top; });
  s.addEventListener('pointerleave', () => { over = false; });
})();
