/* The industry pages, About and the guides on a phone held sideways: what CSS alone cannot do. Sideways.tsx fetches this file the first time the phone is held that way, never on another screen.
   Styles: st-sideways-inner.css and the group's own file. What is added here (.pick, the buttons, an opened row) goes again when the phone is turned upright. */
(() => {
  const low = matchMedia('(min-width:641px) and (max-width:980px) and (max-height:500px) and (hover:none)');
  const main = document.getElementById('main'), $ = q => main.querySelector(q), $$ = (q, c = main) => [...c.querySelectorAll(q)];
  const turns = [];
  const swipe = (list, now, names, pick) => RK.swipe(list, { move() {}, end: step => { const to = now() + step; if (low.matches && step && names[to]) pick(to); } });

  /* a list whose names are plain words upright: the chosen entry carries .pick; a tap on a name, Enter, or a swipe over the list */
  const picks = (list, items, names) => {
    if (!list || items.length !== names.length) return;
    let k = 0; const row = list.matches('.sf-sw'); /* upright it is a row to swipe */
    const show = to => { k = to; list.style.setProperty('--k', k); items.forEach((x, i) => x.classList.toggle('pick', i === k)); names.forEach((h, i) => h.setAttribute('aria-pressed', i === k)); };
    names.forEach((h, i) => {
      h.addEventListener('click', () => { if (low.matches) show(i); });
      h.addEventListener('keydown', e => { if (low.matches && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(i); } });
    });
    swipe(list, () => k, names, show);
    turns.push(on => {
      list.scrollLeft = 0; if (row) list.classList.toggle('sf-sw', !on);
      names.forEach(h => { if (on) { h.setAttribute('role', 'button'); h.tabIndex = 0; } else ['role', 'tabindex', 'aria-pressed'].forEach(a => h.removeAttribute(a)); });
      if (on) show(k); else { list.style.removeProperty('--k'); items.forEach(x => x.classList.remove('pick')); }
    });
  };
  picks($('.rcp-i'), $$('.rcp-i>li'), $$('.rcp-i>li>div>b'));
  picks($('.hv'), $$('.hv>li'), $$('.hv>li>h3'));

  /* parts that close again on a second tap upright: here one entry is always open. Their own scripts open them; a tap on the open one is taken before it gets there */
  const kept = [['.ib', '.ib-h'], ['.hm-wl', 'h3>button'], ['.hm-ck', 'li>button'], ['.cr-pn', 'button']];
  addEventListener('click', e => {
    if (!low.matches || !e.target.closest) return;
    const [, names] = kept.find(([box]) => e.target.closest(box)) || [], h = names && e.target.closest(names);
    if (h && h.getAttribute('aria-expanded') === 'true') { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  kept.forEach(([box, names]) => turns.push(on => { const l = $(box); if (on && l && !l.querySelector('[aria-expanded=true]')) l.querySelector(names).click(); }));
  const ways = $('.hm-wl');
  if (ways) { const heads = $$('h3>button', ways); swipe(ways, () => heads.findIndex(h => h.getAttribute('aria-expanded') === 'true'), heads, k => heads[k].click()); }

  /* lists of rows (details): one is always open. The upright page moves its rows itself (st-rows.js), so a tap is taken before it gets there */
  const lists = $$('.rk-rows,.tm-q .bd').map(box => ({ box, heads: $$('.rk-row>summary', box) }));
  lists.forEach(l => {
    l.open = k => l.heads.forEach((h, i) => { h.parentElement.open = i === k; });
    l.now = () => l.heads.findIndex(h => h.parentElement.open);
    swipe(l.box, l.now, l.heads, l.open);
    let shut = false;
    turns.push(on => { if (on) { shut = l.now() < 0; if (shut) l.open(0); } else if (shut) l.open(-1); });
  });
  addEventListener('click', e => {
    const h = low.matches && e.target.closest && e.target.closest('.rk-row>summary'), l = h && lists.find(x => x.heads.includes(h));
    if (l) { e.preventDefault(); e.stopImmediatePropagation(); l.open(l.heads.indexOf(h)); }
  }, true);

  /* Our story: a tap on a layer goes to its chapter; the two buttons do the moving */
  const layers = $$('.sm-ly>li'), chapter = () => layers.findIndex(l => l.matches('.now'));
  layers.forEach((l, k) => l.addEventListener('click', () => { while (low.matches && chapter() !== k) document.getElementById(chapter() < k ? 'smB1' : 'smB0').click(); }));

  /* rows that open upright and stand open here: their words can be read and reached */
  const open = $$('#mvp .sf-x,.sm-bl .sf-x');
  turns.push(on => open.forEach(x => { x.inert = !on && !x.closest('.sf-i').matches('.sf-on'); }));

  /* The software itself draws itself in a shadow root (st-bento.js): the sample beside its words, all eight names under them */
  const bento = document.getElementById('rk-bento'), root = bento && bento.shadowRoot;
  if (root) {
    const s = document.createElement('style');
    s.textContent = `@media ${low.media}{.pick.pick{display:flex;flex-direction:column;box-shadow:0 0 0 1px var(--sw-line),0 16px 32px -12px rgba(23,44,80,.2)}
.pick .nm.nm{order:2;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin:0;padding:0;overflow:visible;border:0;background:var(--sw-card)}
.pick .nm.nm button{min-height:44px;padding:4px 12px;border:0;border-top:1px solid var(--sw-line);font-size:14px;line-height:1.2;text-align:left;white-space:normal;color:var(--sw-soft)}
.pick .nm.nm button:not(:nth-child(4n+1)){border-left:1px solid var(--sw-line)}.pick .nm.nm button::after{display:none}
.pick .nm.nm button[aria-current=true]{background:linear-gradient(112deg,#143DB2,#386AF8);color:#fff}
.pick .bg.bg{margin:0;box-shadow:none}.pick .bg.bg>.t:nth-child(n){min-height:176px}.pick .bg.bg>.t:nth-child(n) .t-v{margin:0!important}.pick .bg.bg>.t:nth-child(n) .t-tx{padding:12px 20px!important}
.pick .nb.nb{display:none}
.pick .bg.bg>.t:nth-child(n){min-height:172px}.pick .bg.bg>.t:nth-child(n) .t-tx{padding:8px 12px!important;gap:4px 8px}.pick .bg.bg>.t :is(.t-o,.t-s){font-size:14px;line-height:1.4}.pick .bg.bg>.t .t-b{margin-top:6px;padding-top:6px;font-size:12px}.pick .nm.nm button{font-size:13px;padding-inline:8px}}
@media ${low.media} and (max-width:700px){.pick .bg.bg>.t .t-b{display:none}.pick .bg.bg>.t :is(.t-o,.t-s){font-size:13px;line-height:1.35}.pick .nm.nm button{min-height:40px;padding-block:2px;line-height:1.15}}`; root.append(s);
  }

  const turn = () => turns.forEach(f => f(low.matches));
  low.addEventListener('change', turn); turn();
})();
