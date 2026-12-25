/* Page numbers under a long list (docs/STYLE.md, "Page numbers"). Markup: components/shared/Pages.tsx, an empty nav.st-pages that carries its words. Look: ds/st-pages.css.
   Use:  var pages = RK.pages(nav, function (page) { … });   a number, Previous or Next was pressed: show that page, then draw again
         var now = pages.draw(total, page);                  draws the bar, and answers { page, from, to } for hits.slice(from, to). One page only: the bar stays away.
   Then, after a press:  pages.top(place, focus);            the list starts again under the header, and the keyboard continues at its first entry. */
window.RK = window.RK || {};
RK.pages = (nav, turned) => {
  'use strict';
  const W = nav.dataset, SIZE = +W.size;
  const make = (tag, cls, text = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
  const button = (to, cls, text) => { const b = make('button', cls, text); b.type = 'button'; b.dataset.turn = to; return b; };

  /* first, last, the page itself and its neighbours; a gap of one page is written out, a longer one is 0 */
  function numbers(page, last) {
    const keep = [...Array(last)].map((_, i) => i + 1).filter(n => n === 1 || n === last || Math.abs(n - page) < 2 || (page < 4 && n < 5) || (page > last - 3 && n > last - 4)), out = [];
    keep.forEach((n, i) => { const gap = i ? n - keep[i - 1] : 1; if (gap === 2) out.push(n - 1); if (gap > 2) out.push(0); out.push(n); });
    return out;
  }
  function step(to, last, word, side) {
    const b = button(to, `st-pages-s ${side}`);
    b.setAttribute('aria-label', word); b.disabled = to < 1 || to > last;
    b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>'; b[side === 'on' ? 'prepend' : 'append'](make('span', '', word));
    return b;
  }
  nav.addEventListener('click', e => {
    const b = e.target.closest('[data-turn]');
    if (b && !b.disabled && !b.hasAttribute('aria-current')) turned(+b.dataset.turn);
  });
  return {
    draw(total, wanted) {
      const last = Math.max(1, Math.ceil(total / SIZE)), page = Math.min(Math.max(1, wanted), last), from = (page - 1) * SIZE, to = Math.min(page * SIZE, total);
      const ol = document.createElement('ol'), bar = make('div', 'st-pages-b');
      numbers(page, last).forEach(n => {
        const li = make('li', '', n ? '' : '…');
        if (n) { const b = button(n, '', n); b.setAttribute('aria-label', W.page.replace('{n}', n)); if (n === page) b.setAttribute('aria-current', 'page'); li.append(b); }
        ol.append(li);
      });
      /* phones show "Page 2 of 7" in place of the numbers (the css picks) */
      bar.append(step(page - 1, last, W.previous, 'back'), ol, make('p', 'st-pages-n', W.pageOf.replace('{n}', page).replace('{m}', last)), step(page + 1, last, W.next, 'on'));
      nav.replaceChildren(make('p', 'st-pages-r', (from + 1 === to ? W.rangeOne : W.range).replace('{a}', from + 1).replace('{b}', to).replace('{n}', total)), bar);
      nav.hidden = last < 2;
      return { page, from, to };
    },
    top(place, focus) {
      scrollTo({ top: place.getBoundingClientRect().top + scrollY - 104, behavior: 'instant' });
      if (focus) focus.focus({ preventScroll: true });
    },
  };
};
