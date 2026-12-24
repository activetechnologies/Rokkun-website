/* Private and sovereign AI · closing band: two fingerprints, one at each side of the card.
   The ridges never move. Each one only brightens and dims slowly, so the band stays calm. */
(function () {
  var c = document.getElementById('svcC'); if (!c) return;
  var x = c.getContext('2d'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, ridges = [], on = false, raf = 0, last = 0;
  function rnd(n) { var v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); }
  /* one print: loops around a core, each broken once or twice the way real ridges end */
  function print(cx, cy, size, seed) {
    var gap = W < 600 ? 11 : 15, n = Math.floor(size / gap);
    for (var i = 1; i <= n; i++) {
      var r = i * gap, cuts = 1 + Math.floor(rnd(seed + i) * 2);
      for (var k = 0; k < cuts; k++) {
        var from = rnd(seed + i * 3) * 6.283 + k * 6.283 / cuts, len = 6.283 / cuts - (10 + rnd(seed + i * 7 + k) * 26) / r, pts = [];
        for (var s = 0; s <= 60; s++) {
          var a = from + len * s / 60, w = 1 + .1 * Math.sin(2 * a + seed + i * .16) + .05 * Math.sin(3 * a - i * .22);
          pts.push([cx + Math.cos(a) * r * w, cy + Math.sin(a) * r * w * 1.28]);
        }
        ridges.push({ p: pts, fade: 1 - i / (n + 1) * .75, ph: rnd(seed + i * 11 + k) * 6.283, sp: 9000 + rnd(seed + i * 13 + k) * 7000 });
      }
    }
  }
  function lay() {
    ridges = [];
    if (W < 600) { print(W * .9, H - 60, 240, 5); print(W * .06, 70, 200, 41); return; }
    var size = Math.max(320, Math.min(460, W * .27));
    print(W * .08, H * .42, size, 5); print(W * .93, H * .6, size, 41);
  }
  function draw(t) {
    x.clearRect(0, 0, W, H); x.lineCap = 'round'; x.lineWidth = W < 600 ? 1.6 : 2;
    var g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#7FA6FB'); g.addColorStop(.35, '#386AF8'); g.addColorStop(1, '#143DB2'); x.strokeStyle = g;
    ridges.forEach(function (o) {
      x.globalAlpha = o.fade * (.16 + .3 * (.5 + .5 * Math.sin(t / o.sp * 6.283 + o.ph)));
      x.beginPath(); o.p.forEach(function (p, i) { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); x.stroke();
    });
    x.globalAlpha = 1;
  }
  function size() {
    var r = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); lay(); draw(last);
  }
  function loop(t) { if (!on) return; if (t - last > 60) { last = t; draw(t); } raf = requestAnimationFrame(loop); }
  new ResizeObserver(size).observe(c); size();
  if (!RM) new IntersectionObserver(function (es) {
    var v = es[es.length - 1].isIntersecting; if (v === on) return;
    on = v; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(loop);
  }).observe(c);
})();
