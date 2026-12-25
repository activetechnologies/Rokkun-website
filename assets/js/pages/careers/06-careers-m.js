/* Careers on phones and tablets (23 Dec 2026): the matcher, the team filter and the level filter open in drawers (RK.pop).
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
  RK_JOBS.then(function (jobs) { if (!jobs.length) match.close(); }); /* nothing to match with: the invitation to send a CV stands behind it */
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

  /* levels: the drawer sets the hidden select that 03-careers.js filters by */
  var sel = $('crLv'), lvB = $('cmLv'), lvs = [].slice.call($('cmLvO').children), level = RK.pop($('cmLevel'));
  function lvl() {
    lvs.forEach(function (b) { var on = b.dataset.v === sel.value; b.setAttribute('aria-pressed', on); if (on) $('cmLvT').textContent = b.textContent; });
    lvB.classList.toggle('set', sel.value !== 'all');
  }
  lvB.addEventListener('click', function () { level.open(lvB); });
  lvs.forEach(function (b) {
    b.addEventListener('click', function () { sel.value = b.dataset.v; sel.dispatchEvent(new Event('change')); level.close(); });
  });
  sel.addEventListener('change', lvl);
  setTimeout(lvl, 450); /* the browser may bring back an earlier choice */
})();
