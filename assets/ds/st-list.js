/* Computers (981px and up): a list of equal parts beside a picture. The names stay, one part is open, so the list is as tall as the picture.
   docs/STYLE.md, "One screen per section". Sizes: st-fit.css. How the rows move: st-rows.js. On phones the same lists are st-fold.js's.
   The section hears `st-list` with the number of the open part, for a picture that follows it (our-story/02-os.js). */
(() => {
  'use strict';
  if (!matchMedia('(min-width:981px)').matches) return;
  let ids = 0;
  [['#story .as-c', 'h3'], ['#design .dsn-l>li', 'h3']].forEach(([items, head]) => {
    const all = [...document.querySelectorAll(items)]; if (!all.length) return;
    all[0].parentElement.classList.add('st-list');
    const tell = k => all[k].closest('section').dispatchEvent(new CustomEvent('st-list', { detail: k }));
    all.forEach((it, k) => {
      const h = it.querySelector(head), home = h.parentElement, rest = [];
      for (let n = h.nextSibling; n; n = n.nextSibling) rest.push(n);
      const b = document.createElement('button'), i = document.createElement('i'), box = document.createElement('div'), inn = document.createElement('div');
      b.type = 'button'; b.className = 'st-b'; i.setAttribute('aria-hidden', 'true'); b.append(...h.childNodes, i); h.append(b);
      box.className = 'st-x'; box.id = 'st-l' + (++ids); b.setAttribute('aria-controls', box.id); inn.append(...rest); box.append(inn); home.append(box);
      const set = on => { it.classList.toggle('on', on); b.setAttribute('aria-expanded', on); box.inert = !on; if (on) tell(k); };
      set(!k); b.addEventListener('click', () => set(!it.classList.contains('on')));
    });
  });
})();
