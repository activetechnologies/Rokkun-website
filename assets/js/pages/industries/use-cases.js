/* Use cases of an industry page: the kinds are tabs, a use case opens in the shared pop-up (ds/rk-pop.js), a drawer on phones and tablets.
   The samples live in the pop-up; on a computer each card shows a copy. A link such as #use-contract-review opens that use case. */
(() => {
  'use strict';
  const box = document.querySelector('.ug'), root = document.getElementById('cs');
  if (!box || !root) return;
  const q = (s, r = document) => r.querySelector(s), all = (s, r = document) => [...r.querySelectorAll(s)];
  const tabs = all('.ug-t button', box), panels = all('.ug-p', box), cards = all('button.ug-c', box), cases = all('article', root);
  const title = q('#csT'), body = q('.rk-pop-b', root), before = q('.cs-p', root), after = q('.cs-n', root);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let cur = 0;

  if (matchMedia('(min-width:981px)').matches) cards.forEach((c, k) => q('.ug-v', c).append(q('.sm', cases[k]).cloneNode(true)));

  function pick(g, focus) {
    tabs.forEach((t, i) => { t.setAttribute('aria-selected', String(i === g)); t.tabIndex = i === g ? 0 : -1; panels[i].classList.toggle('on', i === g); });
    if (focus) tabs[g].focus();
  }
  tabs.forEach((t, g) => {
    t.addEventListener('click', () => pick(g));
    t.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
      e.preventDefault(); pick((g + d + tabs.length) % tabs.length, true);
    });
  });

  /* the address follows the open use case, so that it can be shared */
  const address = hash => { try { history.replaceState(null, '', location.pathname + location.search + hash); } catch { /* a preview without an address */ } };
  const pop = RK.pop(root, { onClose: () => address('') });

  function show(k) {
    cur = k; pick(panels.indexOf(cards[k].closest('.ug-p')));
    cases.forEach((a, i) => { a.hidden = i !== k; });
    title.textContent = cases[k].dataset.name; body.scrollTop = 0;
    [[before, k - 1], [after, k + 1]].forEach(([b, i]) => { b.style.visibility = cases[i] ? '' : 'hidden'; q('span', b).textContent = cases[i] ? cases[i].dataset.name : ''; });
    if (!calm) { const s = q('.cs-s', cases[k]); s.classList.remove('play'); void s.offsetWidth; s.classList.add('play'); }
    address(`#${cases[k].id}`);
  }
  cards.forEach((c, k) => c.addEventListener('click', () => { show(k); pop.open(c); }));
  before.addEventListener('click', () => { if (cases[cur - 1]) show(cur - 1); });
  after.addEventListener('click', () => { if (cases[cur + 1]) show(cur + 1); });
  q('.cs-a', root).addEventListener('click', () => pop.close());

  function fromHash() {
    const k = cases.findIndex(a => `#${a.id}` === location.hash); if (k < 0) return;
    q('#use-cases').scrollIntoView(); show(k); pop.open(cards[k]);
  }
  addEventListener('hashchange', fromHash); addEventListener('load', fromHash);
})();
