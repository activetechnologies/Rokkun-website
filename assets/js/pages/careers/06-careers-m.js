/* Careers on phones and tablets (23 Dec 2026): the matcher and the team filter open in drawers (RK.pop).
   Matching, filtering, the list and the job panel stay in 03-careers.js. Does nothing on desktop. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var go = $('cmGo');
  if (!go || !window.RK || !RK.pop) return;
  var still = RK.m.still, fit = $('cmFit'), res = $('crRes');

  /* the matcher: opens from the card, and by itself when text arrives from the contact page */
  var box = $('cmMatch'), match = RK.pop(box);
  go.addEventListener('click', function () { match.open(go); });
  new MutationObserver(function () {
    if (!res.classList.contains('on')) return;
    if (!box.classList.contains('on')) match.open(go);
    var top = res.querySelector('.cr-res-t');
    if (top) {
      fit.textContent = '';
      [].slice.call(top.cloneNode(true).childNodes).forEach(function (n) { fit.appendChild(n); });
      var ring = fit.querySelector('.fg'), pct = parseInt(fit.querySelector('.cr-ring b').textContent, 10);
      if (ring) ring.style.strokeDashoffset = 125.7 * (1 - pct / 100);
    }
    res.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  }).observe(res, { attributes: true, attributeFilter: ['class'] });
  res.addEventListener('click', function (e) {
    if (!e.target.closest('a[href="#roles"]')) return;
    e.preventDefault(); match.close();
    $('crCnt').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
  });

  /* teams: the picked one names the button; a match resets it to all roles, so follow aria-pressed */
  var pills = $('crPills'), btn = $('cmTm'), label = $('cmTmT'), all = label.textContent, team = RK.pop($('cmTeam'));
  btn.addEventListener('click', function () { team.open(btn); });
  pills.addEventListener('click', function (e) { if (e.target.closest('button')) team.close(); });
  function name() {
    var on = pills.querySelector('[aria-pressed=true]');
    if (!on) return;
    var first = on === pills.firstElementChild;
    label.textContent = first ? all : on.firstChild.textContent;
    btn.classList.toggle('set', !first);
  }
  new MutationObserver(name).observe(pills, { attributes: true, subtree: true, attributeFilter: ['aria-pressed'] });
})();
