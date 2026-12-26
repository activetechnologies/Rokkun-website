/* Runs only after a phone was turned (js/site/site.js fetches it then). Some browsers (Chrome on an iPhone) then keep the old screen height in the units svh and lvh, and the banner no longer fills the screen
   (Akshay, 26 Dec 2026). lvh is never less than the window, and svh is less by the browser's bars only: when either is, the banner takes the window's own height. */
(function () {
  var parts = document.querySelectorAll('main>section:first-of-type,main>:first-child>section:first-child,.say .sb'), width = 0, timers = [];
  function unit(u) {
    var d = document.createElement('i'); d.style.cssText = 'position:absolute;visibility:hidden;width:0;height:100' + u; document.body.append(d);
    var h = d.getBoundingClientRect().height; d.remove(); return h;
  }
  function check() {
    parts.forEach(function (e) { if (e.dataset.tall) { e.style.removeProperty('min-height'); delete e.dataset.tall; } });
    var small = unit('svh'), large = unit('lvh'), all = innerHeight;
    if (window.visualViewport && visualViewport.scale > 1.05 || large >= all - 2 && small >= all - 140) return;
    parts.forEach(function (e) {
      var own = parseFloat(getComputedStyle(e).minHeight);
      if (own === 600 && small < 600) own = small; /* the MOVE pages: 100svh, and never less than 600px */
      /* a part is as high as the screen, or the screen less the header */
      var less = [large, small, large - 64, small - 64, large - 72, small - 72].findIndex(function (h) { return Math.abs(own - h) < 1.5; });
      if (less < 0) return;
      e.style.setProperty('min-height', all - [0, 64, 72][less >> 1] + 'px', 'important'); e.dataset.tall = 1;
    });
  }
  function turned() {
    if (innerWidth === width) return; /* the browser's bars come and go: nothing moves */
    width = innerWidth; timers.forEach(clearTimeout); timers = [0, 250, 700, 1500].map(function (t) { return setTimeout(check, t); });
  }
  addEventListener('resize', turned); addEventListener('orientationchange', function () { width = 0; setTimeout(turned, 60); }); turned();
})();
