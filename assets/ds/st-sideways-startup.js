/* The For tech startups pages, and the For enterprises pages without MOVE, on a phone held sideways: what CSS alone cannot do. Sideways.tsx fetches this file the first time the phone is held that way, never on another screen.
   Styles: st-sideways-startup.css, st-sideways-enterprise.css. What is added here (.pick, the buttons, an opened row) goes again when the phone is turned upright. */
(() => {
  const low = matchMedia('(min-width:641px) and (max-width:980px) and (max-height:500px) and (hover:none)');
  const main = document.getElementById('m'), $ = q => main.querySelector(q), $$ = (q, c = main) => [...c.querySelectorAll(q)];
  const turns = [];

  /* a list with one chosen entry: a tap on a name, Enter, or a swipe over the list */
  const choose = (list, names, now, pick) => {
    names.forEach((h, k) => {
      h.addEventListener('click', () => { if (low.matches) pick(k); });
      h.addEventListener('keydown', e => { if (low.matches && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(k); } });
    });
    RK.swipe(list, { move() {}, end: step => { const to = now() + step; if (low.matches && step && names[to]) pick(to); } });
    const mark = () => names.forEach((h, i) => h.setAttribute('aria-pressed', i === now()));
    turns.push(on => {
      names.forEach(h => { if (on) { h.setAttribute('role', 'button'); h.tabIndex = 0; } else ['role', 'tabindex', 'aria-pressed'].forEach(a => h.removeAttribute(a)); });
      if (on) mark();
    });
    return mark;
  };

  /* the problem and Why Rokkun: the chosen entry carries .pick */
  const picks = (list, items, names) => {
    if (!list) return;
    let k = 0; const mark = choose(list, names, () => k, to => { k = to; show(); });
    const show = () => { list.style.setProperty('--k', k); items.forEach((x, i) => x.classList.toggle('pick', i === k)); mark(); };
    const row = list.matches('.sf-sw'); /* upright it is a row to swipe */
    turns.push(on => { list.scrollLeft = 0; if (row) list.classList.toggle('sf-sw', !on); if (on) show(); else { list.style.removeProperty('--k'); items.forEach(x => x.classList.remove('pick')); } });
  };
  picks($('#stk'), $$('#stk>.sc'), $$('#stk>.sc h3'));
  picks($('.ms6-stk'), $$('.ms6-c'), $$('.ms6-l'));
  picks($('.wg-stk'), $$('.wg-c'), $$('.wg-l'));
  picks($('.rcp-i'), $$('.rcp-i>li'), $$('.rcp-i>li>div>b'));

  /* How we work: rk-how.js keeps the step, its two buttons move it */
  $$('.rkh-c').forEach(card => {
    const steps = $$('.rkh-v>li', card), now = () => steps.findIndex(s => s.matches('.in'));
    const mark = choose(card, steps.map(s => s.querySelector('h3')), now, to => { while (now() !== to) card.querySelector(now() < to ? '.rkh-nx' : '.rkh-bk').click(); mark(); });
  });

  /* What we do, and lists of rows: one entry is always open. The upright page moves its rows itself (st-rows.js, st-tabs.js), so a tap is taken before it gets there */
  const lists = [...$$('.stb').map(box => ({ box, heads: $$('.stb-t', box), panels: $$('.stb-p', box) })), ...$$('.rk-rows').map(box => ({ box, heads: $$('.rk-row>summary', box) })), ...$$('.dsn-l,.pb').map(box => ({ box, heads: $$('.sf-b', box), rows: [...box.children] }))];
  lists.forEach(l => {
    l.open = k => l.heads.forEach((h, i) => {
      if (l.rows) { l.rows[i].classList.toggle('sf-on', i === k); h.setAttribute('aria-expanded', i === k); document.getElementById(h.getAttribute('aria-controls')).inert = i !== k; return; }
      if (!l.panels) { h.parentElement.open = i === k; return; }
      [h, l.panels[i]].forEach(x => x.classList.toggle('on', i === k)); h.querySelector('button').setAttribute('aria-expanded', i === k);
    });
    l.now = () => l.heads.findIndex((h, i) => (l.rows ? l.rows[i].matches('.sf-on') : l.panels ? h.matches('.on') : h.parentElement.open));
    RK.swipe(l.box, { move() {}, end: step => { const to = l.now() + step; if (low.matches && step && l.heads[to]) l.open(to); } });
    let shut = false;
    turns.push(on => { if (on) { shut = l.now() < 0; if (shut) l.open(0); } else if (shut) l.open(-1); });
  });
  addEventListener('click', e => {
    if (!low.matches || !e.target.closest) return;
    const h = e.target.closest('.stb-t,.rk-row>summary,:is(.dsn-l,.pb) .sf-b'), l = h && lists.find(x => x.heads.includes(h));
    if (l) { e.preventDefault(); e.stopImmediatePropagation(); l.open(l.heads.indexOf(h)); }
  }, true);

  /* What we build draws itself in a shadow root (st-bento.js): the sample beside its words, all eight names under them */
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
.pick .bg.bg>.t:nth-child(n){min-height:172px}.pick .bg.bg>.t:nth-child(n) .t-tx{padding:8px 12px!important;gap:4px 8px}.pick .bg.bg>.t :is(.t-o,.t-s){font-size:14px;line-height:1.4}.pick .bg.bg>.t .t-b{margin-top:6px;padding-top:6px;font-size:12px}.pick .nm.nm button{font-size:13px;padding-inline:8px}}`; root.append(s);
  }

  /* parts whose own scripts open an entry: a swipe goes to the next name */
  [['.ly5', '.ly5-b'], ['.xp3s', '.xp3-b']].forEach(([box, names]) => {
    const list = $(box), heads = $$(`${box} ${names}`);
    if (list) RK.swipe(list, { move() {}, end: step => { const to = heads.findIndex(h => h.getAttribute('aria-expanded') === 'true') + step; if (low.matches && step && heads[to]) heads[to].click(); } });
  });

  const turn = () => turns.forEach(f => f(low.matches));
  low.addEventListener('change', turn); turn();
})();
