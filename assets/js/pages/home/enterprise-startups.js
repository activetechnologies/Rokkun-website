/* Homepage "For enterprises" and "For tech startups" (styles in enterprise-startups.css). */
(function () {
  var ent = document.getElementById('capabilities'), stp = document.getElementById('startups'); if (!ent || !stp) return;
  function all(s, r) { return [].slice.call(r.querySelectorAll(s)); }
  function button(x) { return x.querySelector('button'); }
  /* opening one closes another above it: keep the one that was picked where it was on the screen */
  function hold(x, change) { var y = x.getBoundingClientRect().top; change(); scrollBy({ top: x.getBoundingClientRect().top - y, behavior: 'instant' }); }

  /* For enterprises: one step open at a time */
  var rows = all('.es-mr', ent);
  rows.forEach(function (r) {
    button(r).addEventListener('click', function () {
      hold(r, function () { rows.forEach(function (x) { x.classList.toggle('on', x === r); button(x).setAttribute('aria-expanded', String(x === r)); }); });
    });
  });

  /* For tech startups: one tab open at a time. Arrow keys move between the tabs */
  var tabs = all('.es-tq', stp), panels = all('.es-tp', stp), play = function () {};
  function pick(k) {
    hold(tabs[k], function () {
      tabs.forEach(function (x, i) { x.classList.toggle('on', i === k); panels[i].classList.toggle('on', i === k); button(x).setAttribute('aria-expanded', String(i === k)); });
    });
    play();
  }
  tabs.forEach(function (x, i) {
    button(x).addEventListener('click', function () { pick(i); });
    button(x).addEventListener('keydown', function (e) {
      var step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!step || innerWidth <= 980) return;
      var k = (i + step + tabs.length) % tabs.length; pick(k); button(tabs[k]).focus();
    });
  });
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;

  /* each picture plays, rests on the finished screen and starts again, only while its tab is open and in view */
  var scenes = all('.es-sn', stp), LONG = [9500, 9800, 10500], pauses = all('.es-hold', stp), live = false, off = false, timer;
  play = function () {
    clearTimeout(timer);
    var k = tabs.findIndex(function (x) { return x.classList.contains('on'); });
    if (off || !live) { scenes.forEach(function (x) { x.classList.add('go'); }); return; }
    scenes.forEach(function (x) { x.classList.remove('go'); });
    timer = setTimeout(function () { scenes[k].classList.add('go'); timer = setTimeout(play, LONG[k]); }, 650);
  };
  pauses.forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () { off = !off; pauses.forEach(function (x) { x.textContent = off ? x.dataset.play : x.dataset.pause; }); play(); });
  });
  new IntersectionObserver(function (e) { live = e[e.length - 1].isIntersecting; play(); }, { rootMargin: '-20% 0px' }).observe(stp.querySelector('.es-tb'));

  /* the steps rise once as they come in */
  var io = new IntersectionObserver(function (es) {
    es.filter(function (e) { return e.isIntersecting; }).forEach(function (e, i) {
      io.unobserve(e.target);
      e.target.animate([{ opacity: 0, transform: 'translateY(36px)' }, { opacity: 1, transform: 'none' }], { duration: 850, delay: i * 90, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    });
  }, { threshold: 0.12 });
  all('.es-mh h2, .es-mr', ent).forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) io.observe(e); });
})();
