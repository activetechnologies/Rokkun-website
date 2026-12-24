/* Your next step on Data and systems: lines of data arrive tangled on one side and leave straight and evenly spaced on the other (top to bottom on phones).
   Small squares travel along them: every size on the way in, one size on the way out; the yellow ones turn blue once they are in order. */
(() => {
  const c = [...document.querySelectorAll('canvas[data-streams]')].find(e => e.parentElement.offsetParent), s = c && c.parentElement; if (!s) return;
  const g = c.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, base = document.createElement('canvas'), b = base.getContext('2d');
  const rnd = i => { const v = Math.sin(i * 127.1 + 7) * 43758.5453; return v - Math.floor(v); };
  const sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  let W, H, L, T, N, tall, D, lines = [], on = false, t0 = 0, last = 0;
  /* where line q is, across the flow, at u (0 to 1) along it */
  const at = (q, u) => {
    const k = 1 - sm((u - 0.06) / 0.66);
    const a = q.to + k * (q.from - q.to + T * (0.13 * Math.sin(u * q.w + q.p) + 0.05 * Math.sin(u * q.w * 2.3 + q.p * 2)));
    /* the tangled part bends back before the section's edge instead of being cut off */
    const r = T / 2 - 10;
    return a + k * (T / 2 + r * Math.tanh((a - T / 2) / r) - a);
  };
  const build = () => {
    N = tall ? 13 : 19; lines = [];
    for (let i = 0; i < N; i++) {
      const j = (i * 7 + 3) % N;
      lines.push({ to: (i + 0.5) * T / N, from: (j + 0.5) * T / N, w: 5 + rnd(i + 2) * 5, p: rnd(i * 3 + 1) * 6.28, v: 0.026 + rnd(i * 5 + 4) * 0.014, o: rnd(i * 11 + 9), z: rnd(i * 7 + 6), y: i % 6 === 2 });
    }
    base.width = W * D; base.height = H * D; b.setTransform(D, 0, 0, D, 0, 0);
    const f = tall ? b.createLinearGradient(0, 0, 0, H) : b.createLinearGradient(0, 0, W, 0);
    f.addColorStop(0, 'rgba(127,166,251,0)'); f.addColorStop(0.1, 'rgba(127,166,251,.6)'); f.addColorStop(0.6, 'rgba(127,166,251,.7)'); f.addColorStop(1, 'rgba(56,106,248,.8)');
    b.strokeStyle = f; b.lineWidth = 1;
    for (const q of lines) {
      b.beginPath();
      for (let k = 0; k <= 160; k++) { const u = k / 160, a = at(q, u); if (tall) b.lineTo(a, u * L); else b.lineTo(u * L, a); }
      b.stroke();
    }
  };
  const draw = t => {
    g.clearRect(0, 0, W, H);
    const seen = calm ? 1 : sm(t / 1.6);
    g.save(); g.beginPath(); if (tall) g.rect(0, 0, W, H * seen); else g.rect(0, 0, W * seen, H); g.clip();
    g.drawImage(base, 0, 0, W, H);
    for (const q of lines) for (let n = 0; n < 3; n++) {
      const u = (q.o + n / 3 + t * q.v) % 1, a = at(q, u), k = sm((u - 0.1) / 0.6);
      const z = (4 + 8 * ((q.z + n * 0.37) % 1)) * (1 - k) + 7 * k, x = tall ? a : u * L, y = tall ? u * L : a;
      g.globalAlpha = Math.min(1, u * 14, (1 - u) * 30);
      g.fillStyle = q.y && n === 0 && u < 0.5 ? '#FFC44D' : k > 0.5 ? '#386AF8' : '#7FA6FB';
      g.fillRect(x - z / 2, y - z / 2, z, z);
    }
    g.restore(); g.globalAlpha = 1;
  };
  const size = () => {
    D = Math.min(devicePixelRatio || 1, 2); W = s.clientWidth; H = s.clientHeight; tall = W <= 980; L = tall ? H : W; T = tall ? W : H;
    c.width = W * D; c.height = H * D; g.setTransform(D, 0, 0, D, 0, 0); build();
    draw(calm ? 9 : t0 ? (performance.now() - t0) / 1e3 : 0);
  };
  new ResizeObserver(size).observe(s); size(); if (calm) return;
  const loop = now => { if (!on) return; requestAnimationFrame(loop); if (now - last < 30 || document.hidden) return; last = now; draw((now - t0) / 1e3); };
  new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v && !on) { t0 = t0 || performance.now(); on = true; requestAnimationFrame(loop); } else if (!v) on = false; }, { threshold: 0.15 }).observe(s);
})();
