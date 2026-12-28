/* The questions of a page (Faq.tsx, st-faq.css), on every page. docs/STYLE.md, "Questions".
   A tap only says open or closed. How the rows move, and that one is open at a time: st-rows.js.
   On phones and upright tablets the rest of a long list moves into a drawer (rk-pop.js), and the two "right fit" lists share one card with a switch. */
(() => {
  'use strict';
  const faq = document.querySelector('.faq'); if (!faq) return;
  const $$ = (q, c = faq) => [...c.querySelectorAll(q)], small = matchMedia('(max-width:980px)').matches;
  const items = $$('.faq-i'), button = x => x.querySelector('button');
  const set = (x, on) => { x.classList.toggle('open', on); button(x).setAttribute('aria-expanded', on); };
  items.forEach(x => button(x).addEventListener('click', () => {
    const on = !x.classList.contains('open'); set(x, on);
    if (on) history.replaceState(history.state, '', '#' + x.id); /* an open question has its own address, to share */
  }));

  /* the drawer */
  const list = faq.querySelector('.faq-l'), few = +list.dataset.few, box = faq.querySelector('.faq-d'), more = faq.querySelector('.faq-m button'); let drawer = null;
  if (small && few && box && window.RK && RK.pop) {
    drawer = RK.pop(box); document.querySelector('main').append(box);
    box.querySelector('.faq-l').append(...items.slice(few));
    more.addEventListener('click', () => drawer.open(more));
    box.addEventListener('click', e => { if (e.target.closest('a[href]')) drawer.close(); });
  } else if (more) more.parentElement.hidden = true;

  /* the switch */
  const tabs = $$('.faq-t button'), panels = $$('.faq-p>div'), bar = faq.querySelector('.faq-t');
  if (small && bar) {
    const card = faq.querySelector('.faq-f'), pick = (k, focus) => {
      tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === k); t.tabIndex = i === k ? 0 : -1; panels[i].classList.toggle('on', i === k); });
      bar.style.setProperty('--k', k); card.dataset.step = k; if (focus) tabs[k].focus();
    };
    /* a finger on the card goes to the other list; the switch follows it */
    const now = () => +card.dataset.step; pick(0);
    if (window.RK && RK.swipe) RK.swipe(card, { move: dx => bar.style.setProperty('--k', Math.max(0, Math.min(1, now() - dx / card.offsetWidth))), end: step => tabs[Math.max(0, Math.min(1, now() + step))].click() });
    panels.forEach((p, i) => { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', tabs[i].id); });
    tabs.forEach((t, k) => { t.addEventListener('click', () => pick(k)); t.addEventListener('keydown', e => { if (/^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); pick(1 - k, true); } }); });
  }

  /* a link to one question opens it, from another page and from this one */
  const ask = () => {
    const x = items.find(y => '#' + y.id === location.hash); if (!x) return;
    if (!x.classList.contains('open')) { items.forEach(y => { if (y !== x) set(y, false); }); set(x, true); }
    if (box && box.contains(x)) drawer.open(more);
    x.scrollIntoView({ block: 'center', behavior: 'instant' });
  };
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#faq-"]'); if (a && a.hash === location.hash) ask(); });
  addEventListener('hashchange', ask);
  if (location.hash) setTimeout(ask, 300); /* only for an address the page was opened with: a question tapped before then would open again after it was closed */
})();
