/* How we work on phones and tablets (23 Dec 2026): in the two long lists (every change checked, what you own) each name
   opens its own text, one at a time, so the whole list fits on a screen. 21-m12-js.js still runs their animations. */
(function () {
  'use strict';
  [['#ckm .ckm-s>div', 'hwc'], ['#owm .owm-i', 'hwo']].forEach(function (set) {
    var rows = [].slice.call(document.querySelectorAll(set[0])).map(function (row, i) {
      var name = row.querySelector('b'), btn = document.createElement('button'), box = document.createElement('div'), inner = document.createElement('div');
      while (name.nextSibling) inner.appendChild(name.nextSibling);
      box.className = 'hwb'; box.id = set[1] + i; box.appendChild(inner); row.appendChild(box);
      btn.type = 'button'; btn.className = 'hwo'; btn.textContent = name.textContent.trim(); btn.setAttribute('aria-controls', box.id);
      name.textContent = ''; name.appendChild(btn);
      btn.addEventListener('click', function () { open(btn.getAttribute('aria-expanded') === 'true' ? -1 : i); });
      return [btn, box];
    });
    function open(k) {
      rows.forEach(function (r, i) { r[0].setAttribute('aria-expanded', i === k); r[1].classList.toggle('on', i === k); });
    }
    open(0);
  });
})();
