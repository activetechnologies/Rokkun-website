/* Legal pages: marks the section being read in the contents list, and folds the phone list after a choice. */
(function () {
  'use strict';
  var links = [].slice.call(document.querySelectorAll('.lg-nav a'));
  var secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var fold = document.querySelector('.lg-fold'), now = -1, due = false;
  function mark() {
    due = false;
    var at = -1;
    secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < innerHeight * 0.35) at = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) at = secs.length - 1;
    if (at === now) return;
    if (links[now]) links[now].removeAttribute('aria-current');
    now = at;
    if (!links[now]) return;
    links[now].setAttribute('aria-current', 'location');
    // keep the marked line in view when the list is taller than the screen
    var nav = links[now].closest('.lg-nav'), y = links[now].offsetTop;
    if (y < nav.scrollTop || y + 40 > nav.scrollTop + nav.clientHeight) nav.scrollTop = y - nav.clientHeight / 2;
  }
  addEventListener('scroll', function () { if (!due) { due = true; requestAnimationFrame(mark); } }, { passive: true });
  addEventListener('resize', mark);
  mark();
  fold.addEventListener('click', function (e) { if (e.target.closest('a')) fold.open = false; });
})();
