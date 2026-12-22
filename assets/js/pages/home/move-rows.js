/* Homepage MOVE rows: one row open at a time; clicking the open row closes it. */
(function () {
  var box = document.getElementById('mvRows');
  if (!box) return;
  // phone and tablet: every row starts closed
  if (matchMedia('(max-width: 980px)').matches) {
    var first = box.querySelector('.mv-i.open');
    first.classList.remove('open');
    first.querySelector('.mv-b').setAttribute('aria-expanded', 'false');
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.mv-b');
    if (!b) return;
    var row = b.closest('.mv-i'), open = !row.classList.contains('open');
    box.querySelectorAll('.mv-i').forEach(function (x) {
      var on = open && x === row;
      x.classList.toggle('open', on);
      x.querySelector('.mv-b').setAttribute('aria-expanded', String(on));
    });
  });
})();
