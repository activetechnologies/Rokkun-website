/* Why Rokkun receipt on phones and tablets (23 Dec 2026): lines print as you scroll, figures roll into place.
   Load after ds/rk-about-m.js. Markup: src/components/shared/WhyReceipt.tsx. Styles: ds/rk-receipt.css. */
(function () {
  'use strict';
  var card = document.getElementById('rcp');
  if (!card || !window.RK || !RK.m || RK.m.still) return;
  var m = RK.m, lines = [].slice.call(card.querySelectorAll('.rcp-i li,.trk-g>div')), total = card.querySelector('.rcp-t b'), cur = 0, goal = 0, busy = false;
  function set(v) {
    var top = card.getBoundingClientRect().top, h = card.offsetHeight;
    total.style.setProperty('--pp', m.clamp((v - .85) / .15).toFixed(3));
    lines.forEach(function (l) {
      var at = l.getBoundingClientRect().top - top, own = l.offsetHeight;
      l.style.setProperty('--on', m.clamp((v * h - at - own * .2) / (own * .8)).toFixed(3));
    });
  }
  function loop() {
    var d = goal - cur;
    if (Math.abs(d) > .001) { cur += d * .12; set(cur); requestAnimationFrame(loop); } else { cur = goal; set(cur); busy = false; }
  }
  m.scroll(function () {
    var r = card.getBoundingClientRect();
    if (r.top > innerHeight * 1.5) return;
    goal = m.clamp((innerHeight * .9 - r.top) / (r.height * .95));
    if (!busy) { busy = true; requestAnimationFrame(loop); }
  });
  set(0);

  var roll = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      roll.unobserve(e.target);
      e.target.querySelectorAll('[data-v]').forEach(function (s) { s.style.setProperty('--n', s.dataset.v); });
    });
  }, { threshold: .6 });
  card.querySelectorAll('[data-od]').forEach(function (b) {
    var t = b.textContent, n = 0;
    b.setAttribute('role', 'img'); b.setAttribute('aria-label', t);
    b.innerHTML = '<span class="rcp-od" aria-hidden="true">' + t.replace(/\d/g, function (c) {
      return '<span style="--di:' + (n++) + '"><span data-v="' + c + '"><i>0</i><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i></span></span>';
    }) + '</span>';
    roll.observe(b);
  });
})();
