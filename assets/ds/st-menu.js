/* Studio theme: what makes the open menu a picture as well as a list. Loaded after st-nav.js; draws inside the menu's shadow root.
   1. The four letters of Rokkun MOVE fill from the bottom, one after another, then up to the step you point at.
   2. The box of each menu has a small picture made of flat blocks, like the white paper covers. It builds itself when the menu opens
      and once more when you point at the box.
   3. Links stand in cells between hairlines. Nothing is tinted on hover: the name turns blue and one small arrow square, the one of the
      buttons, travels from link to link and stops beside the name.
   4. Industries is a link: its label carries an arrow and opens the page of all industries.
   Words and links are not here: they come from src/content/site/navigation.ts and st-nav.js. */
(() => {
  const LETTERS = [
    ['0 0 319.5 314.8', 'M0 308.8V6.1H96.9L156.1 273.8H163.4L222.6 6.1H319.5V308.8H269.1V43.5H261.8L202.9 308.8H116.5L57.7 43.5H50.4V308.8Z'],
    ['351.1 0 246.2 314.8', 'M474.2 314.8Q417.8 314.8 384.5 283.5Q351.1 252.1 351.1 193.3V121.5Q351.1 62.7 384.5 31.4Q417.8 0 474.2 0Q530.6 0 564 31.4Q597.3 62.7 597.3 121.5V193.3Q597.3 252.1 564 283.5Q530.6 314.8 474.2 314.8ZM474.2 268.3Q508 268.3 526.7 248.5Q545.4 228.7 545.4 194.9V119.9Q545.4 86.1 526.7 66.3Q508 46.5 474.2 46.5Q440.8 46.5 421.9 66.3Q403 86.1 403 119.9V194.9Q403 228.7 421.9 248.5Q440.8 268.3 474.2 268.3Z'],
    ['608.8 0 250.3 314.8', 'M689.3 308.8 608.8 6.1H662.4L731 275.6H736.9L805.5 6.1H859.1L778.6 308.8Z'],
    ['885 0 195 314.8', 'M885 308.8V6.1H1077.6V53.3H936.9V132.7H1065.4V179.9H936.9V261.6H1080V308.8Z'],
  ];
  const letter = (i) => [0, 1].map(() => `<svg viewBox="${LETTERS[i][0]}" preserveAspectRatio="xMinYMid"><path d="${LETTERS[i][1]}"/></svg>`).join('');

  /* pictures, 200 x 180. Each block: x, y, width, height, class (1 to 5 light to strong, y yellow), way it arrives (u up, o from its middle) */
  const block = ([x, y, w, h, c, m = 'u'], i) => `<rect class="k${c} ${m}" style="--i:${i}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const picture = (blocks, size = '200 180', fit = 'xMidYMax slice') => `<svg viewBox="0 0 ${size}" preserveAspectRatio="${fit}">${blocks.map(block).join('')}</svg>`;
  /* the squares: one a year from 2008 to this year, the last one yellow; the next one is still open */
  const N = Math.max(19, new Date().getFullYear() - 2007), ROWS = Math.ceil((N + 1) / 4);
  const years = Array.from({ length: N + 1 }, (_, i) => [14 + (i % 4) * 37, 14 + Math.floor(i / 4) * 37, 33, 33, i === N - 1 ? 'y' : i === N ? 0 : 1 + Math.min(4, Math.floor(i / 4)), 'o']);
  const PICTURES = {
    /* papers that rise from the lower edge */
    pap: picture([[24, 74, 72, 120, 2], [104, 46, 72, 150, 3], [58, 22, 84, 170, 'w'], [72, 42, 40, 8, 5], [72, 62, 56, 4, 1], [72, 74, 56, 4, 1], [72, 86, 34, 4, 1], [72, 108, 56, 34, 'y']]),
    /* walls around the data */
    ent: picture([[10, 0, 180, 180, 1, 'o'], [34, 24, 132, 132, 2, 'o'], [58, 48, 84, 84, 4, 'o'], [82, 72, 36, 36, 'y', 'o']]),
    /* a product built block by block */
    stu: picture([[0, 140, 50, 40, 3], [50, 140, 50, 40, 4], [100, 140, 50, 40, 5], [150, 140, 50, 40, 4], [50, 100, 50, 40, 3], [100, 100, 50, 40, 4], [150, 100, 50, 40, 5], [100, 60, 50, 40, 3], [150, 60, 50, 40, 4], [150, 20, 50, 40, 'y']]),
    /* the figure that falls */
    ins: picture([[0, 24, 40, 156, 5], [40, 56, 40, 124, 4], [80, 84, 40, 96, 4], [120, 110, 40, 70, 3], [160, 134, 40, 46, 'y']], '200 180', 'none'),
    /* one square for every year since 2008, and room for the next */
    abt: picture(years, `172 ${ROWS * 37 + 24}`, 'xMidYMid meet'),
  };

  const CSS = `
/* MOVE */
.pn .jr-h{margin-bottom:18px}.pn:not([data-p=abt]) .zA{padding-bottom:0}
.pn .jr-s{grid-template-columns:200fr 288fr 258fr 286fr;margin:0 10px;border-top:1px solid rgba(23,44,80,.12)}
.pn .s{margin:0;padding:22px 0 22px 20px}.pn .s:first-child{padding-left:0}.pn .s+.s{border-left:1px solid rgba(23,44,80,.12)}
.pn .s::after{display:none}
.nd.nd.nd,.vn.vn.vn{position:relative;display:block;width:max-content;background:none;box-shadow:none}
.nd.nd.nd{height:auto;margin-bottom:18px}
:is(.nd,.vn) svg{display:block;width:auto;height:44px;fill:#E1EAFF}
:is(.nd,.vn) svg+svg{position:absolute;inset:0;fill:var(--lc);clip-path:inset(100% 0 0 0);transition:clip-path .85s var(--E) var(--d,0s),fill .3s}
.pn .s:nth-child(1),.vs:nth-child(1){--lc:#9DBBFF}.pn .s:nth-child(2),.vs:nth-child(2){--lc:#6E9AFF}.pn .s:nth-child(3),.vs:nth-child(3){--lc:#3F74F9}.pn .s:nth-child(4),.vs:nth-child(4){--lc:#1D4CD0}
.s.lit .nd svg+svg,.vn svg+svg{clip-path:inset(0)}.s.on .nd svg+svg{fill:#1D4CD0}
/* links in cells */
.pn .zA>.gh{margin-bottom:18px}
.pn .zA>:is(.c3,.c4){gap:0;margin:0 10px;border-top:1px solid rgba(23,44,80,.12)}
.zA>.c3>div,.zA>.c4>.it{border-left:1px solid rgba(23,44,80,.12)}.zA>.c3>div:nth-child(3n+1),.zA>.c4>.it:nth-child(4n+1){border-left-color:transparent;margin-left:-21px}
.zA>.c3>div:nth-child(n+4),.zA>.c4>.it:nth-child(n+5){border-top:1px solid rgba(23,44,80,.12)}
.pn .zA>.c3>div:nth-child(3n+1):nth-child(n+4),.pn .zA>.c4>.it:nth-child(4n+1):nth-child(n+5){border-top-color:transparent;background:linear-gradient(rgba(23,44,80,.12),rgba(23,44,80,.12)) 20px 0/100% 1px no-repeat border-box}
.pn .zA>:is(.c3,.c4) .it{padding:22px 8px 23px 20px}
.pn .hl,.pn .it>svg{display:none}.pn :is(.it,.s) .it-t.it-t{width:max-content;transform:none}
.pn>.sq.sq{position:absolute;z-index:6;top:0;left:0;display:grid;place-items:center;width:24px;height:24px;background:linear-gradient(112deg,#1D4CD0,#3565F2);color:#fff;opacity:0;pointer-events:none;transition:transform .45s var(--E),opacity .2s}
.sq svg{width:14px;height:14px}
/* Industries: the label is the link */
.pn a.gh{width:max-content;justify-content:flex-start;margin-top:-10px;margin-bottom:8px;padding:10px 0}.pn a.gh>svg{display:block;width:14px;height:14px;opacity:1;color:#2456DE}
.pn a.gh{background:linear-gradient(90deg,#143DB2,#386AF8) 0 calc(100% - 6px)/0 1.5px no-repeat;transition:background-size .45s var(--E)}.pn a.gh:is(:hover,:focus-visible){background-size:100% 1.5px}
.pn .bx2.zB{grid-template-columns:repeat(2,minmax(0,1fr))}.bx2>.gh{grid-column:1/-1}.pn .bx2.zB>.bx{margin-top:6px}
.pn .zB{grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.5fr)}.pn .zA.c3{grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.5fr)}
.pn .it-t{letter-spacing:-.025em}
/* the box with its picture */
.pn .zB .bx,.pn .zA .bx{flex-direction:row;padding:0;color:var(--ink);background:#fff;box-shadow:inset 0 0 0 1px rgba(23,44,80,.1);transition:box-shadow .3s}
.bx.bx::before{display:none}
.bx .wd{display:flex;flex:1;flex-direction:column;min-width:0;padding:22px 0 20px 22px}
.bx .ar{position:relative;flex:none;width:172px;min-height:172px;overflow:hidden;background:var(--pb)}
.ar svg{position:absolute;inset:0;width:100%;height:100%}
.pn .bx b{font-size:20px;white-space:nowrap}.pn .bx .bg{justify-content:flex-start;gap:8px;padding-top:16px;font-size:14px;white-space:nowrap}
.pn .bx .bg i,.pn .bx:is(:hover,:focus-visible) .bg i{width:16px;height:16px;background:none;color:#2456DE;transition:transform .3s var(--E)}
.pn a.bx:is(:hover,:focus-visible){color:var(--ink);box-shadow:inset 0 0 0 1px rgba(23,44,80,.1),0 1px 2px rgba(23,44,80,.05),0 20px 50px rgba(23,44,80,.1)}
.pn a.bx:is(:hover,:focus-visible) p{color:var(--body)}.pn a.bx:is(:hover,:focus-visible) .bg{color:#143DB2}
.bx .bg span{background-image:linear-gradient(90deg,#143DB2,#386AF8)}.pn .bx:is(:hover,:focus-visible) .bg i{transform:translateX(4px)}
.pn a.bx:focus-visible{outline-color:#143DB2}
.bx{overflow:visible}
:is([data-p=stu],[data-p=ins]) .bx .ar{min-height:140px}:is([data-p=stu],[data-p=ins]) .bx .wd{padding-top:18px;padding-bottom:16px}
.pn[data-p=abt] .bx .bg{font-size:13px}.pn[data-p=abt] .bx p{padding-right:16px}
[data-p=ent] .ar,.ar.ent{--pb:#EAF0FF}[data-p=stu] .ar{--pb:#FFF3D6}[data-p=ins] .ar,.ar.ins{--pb:#EAF0FF}[data-p=abt] .ar,.ar.abt{--pb:#FFF3D6}
.k0{fill:none;stroke:#C98A12;stroke-opacity:.45;stroke-dasharray:3 4}.k1{fill:#C9D9FF}.k2{fill:#A3BFFF}.k3{fill:#7FA5FF}.k4{fill:#4A7BF7}.k5{fill:#1D4CD0}.ky{fill:#FFC44D}.kw{fill:#fff}[data-p=ins] .ar.pap{--pb:#FFF3D6}
.ar rect{transform-box:fill-box}.ar .u{transform-origin:50% 100%}.ar .o{transform-origin:50% 50%}
.pn.on .ar.go .u,.l2 .ar .u,.sp.on .ar .u{animation:ku .7s var(--E) both;animation-delay:calc(var(--i)*45ms + .18s)}
.pn.on .ar.go .o,.l2 .ar .o,.sp.on .ar .o{animation:ko .6s var(--E) both;animation-delay:calc(var(--i)*40ms + .18s)}
@media (max-width:1160px){.pn .bx .ar{width:136px}.pn .bx p{font-size:14px}.pn .bx .wd{padding-left:18px}.pn .bx b{font-size:19px}.pn .jr-s .it-t{font-size:16px}}
/* tablet and phone: letters beside the four steps, the pictures in the boxes */
.vs.vs{gap:18px;padding-top:14px;padding-bottom:14px}.vs.vs::before{display:none}.vp .vs+.vs{border-top:1px solid rgba(23,44,80,.12)}
.vn.vn.vn{width:34px;height:auto;flex:none}.vn.vn svg{width:100%;height:32px;margin:0}.vn.vn svg+svg{inset:0 auto auto 0}
.vn svg+svg{animation:kv .85s var(--E) both;animation-delay:var(--vd,0s)}
.sh :is(.msv,.cf.cf){position:relative;display:block;min-height:128px;padding:20px 136px 20px 18px;background:#fff;box-shadow:inset 0 0 0 1px rgba(23,44,80,.1)}
.sh :is(.msv,.cf) .ar{position:absolute;inset:0 0 0 auto;width:124px;min-height:0}
.sh .cf-go{display:block;margin-top:16px}.sh .cf-go i{display:none}.sh .cf-go b{font-size:15px}
.sh .mx{position:relative;min-height:176px;padding-right:148px}.sh .mx .ar{position:absolute;top:8px;right:10px;width:124px;height:168px;min-height:0}
@media (max-width:767px){.sh :is(.msv,.cf.cf){padding-right:104px}.sh :is(.msv,.cf) .ar{width:92px}.msv .go{gap:6px;font-size:13px;white-space:nowrap}}
@media (max-width:389px),(min-width:641px) and (max-width:767px){.sh .it-t{font-size:16px}.sh .it-q{font-size:14px}.vs.vs{gap:12px;padding-right:4px}.vs.vs>svg{display:none}.vn.vn.vn{width:34px}.vn.vn svg{height:32px}
.sh :is(.msv,.cf.cf){padding-left:14px;padding-right:72px}.sh :is(.msv,.cf) .ar{width:64px}.msv .go svg{display:none}}
@media (min-width:641px) and (max-width:699px){.sh :is(.msv,.cf.cf){padding-right:14px}.sh :is(.msv,.cf) .ar{display:none}}
@media (max-width:359px){.sh .it-t{font-size:15px}.sh .it-q{font-size:13px}.sh :is(.msv,.cf.cf){padding-right:52px}.sh :is(.msv,.cf) .ar{width:46px}.msv .go{font-size:12px}}
@keyframes kv{from{clip-path:inset(100% 0 0 0)}}@keyframes ku{from{transform:scaleY(0)}}@keyframes ko{from{transform:scale(0)}}
`;

  let tries = 0;
  const start = () => {
    const root = document.getElementById('rk-hd')?.shadowRoot;
    if (!root?.querySelector('.bx')) { if (tries++ < 120) requestAnimationFrame(start); return; }
    const style = document.createElement('style');
    style.textContent = CSS;
    root.append(style);
    root.querySelectorAll('.nd').forEach((e, i) => { e.innerHTML = letter(i); });
    root.querySelectorAll('.pn').forEach((panel) => {
      const id = panel.dataset.p;
      const arrow = document.createElement('span');
      arrow.className = 'sq';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
      panel.append(arrow);
      const hide = () => { arrow.style.opacity = 0; };
      panel.querySelectorAll('.it,.s').forEach((link) => {
        const go = () => {
          const from = panel.getBoundingClientRect(), name = link.querySelector('.it-t').getBoundingClientRect(), letter = link.querySelector('.nd')?.getBoundingClientRect();
          const at = letter || name, x = Math.round(at.right - from.left + 12), y = Math.round(at.top + at.height / 2 - from.top - 12);
          /* the first time it appears where it is needed; from then on it travels */
          if (arrow.style.opacity !== '1') { arrow.style.transition = 'none'; arrow.style.transform = `translate(${x - 10}px,${y}px)`; void arrow.offsetWidth; arrow.style.transition = ''; }
          arrow.style.transform = `translate(${x}px,${y}px)`;
          arrow.style.opacity = 1;
        };
        link.addEventListener('mouseenter', go);
        link.addEventListener('focus', go);
        link.addEventListener('mouseleave', (e) => { if (!e.relatedTarget?.closest?.('.it,.s,.c3,.c4,.jr-s')) hide(); });
        link.addEventListener('blur', hide);
      });
      panel.addEventListener('mouseleave', hide);
      const pictures = [];
      panel.querySelectorAll('.bx').forEach((box, k) => {
        const kind = id === 'ins' && k ? 'pap' : id;
        const words = document.createElement('span');
        words.className = 'wd';
        words.append(...box.childNodes);
        const art = document.createElement('span');
        art.className = `ar ${kind}`;
        art.setAttribute('aria-hidden', 'true');
        art.innerHTML = PICTURES[kind];
        box.append(words, art);
        const play = () => { art.classList.remove('go'); void art.offsetWidth; art.classList.add('go'); };
        box.addEventListener('mouseenter', play);
        pictures.push(play);
      });
      new MutationObserver(() => { const on = panel.classList.contains('on'); if (on && !panel.dataset.seen) pictures.forEach((play) => play()); if (on) panel.dataset.seen = '1'; else delete panel.dataset.seen; })
        .observe(panel, { attributes: true, attributeFilter: ['class'] });
    });
    /* phone and tablet: the parts are drawn again each time a phone menu opens */
    const small = () => {
      root.querySelectorAll('.vn').forEach((e, i) => { if (!e.firstElementChild) e.innerHTML = letter(i % 4); });
      [['.msv', 'ent'], ['.sh .cf', 'ins'], ['.mx', 'abt']].forEach(([where, id]) => root.querySelectorAll(where).forEach((e) => {
        if (!e.querySelector('.ar')) e.insertAdjacentHTML('beforeend', `<span class="ar ${id}" aria-hidden="true">${PICTURES[id]}</span>`);
      }));
    };
    small();
    new MutationObserver(small).observe(root.getElementById('l2'), { childList: true });
  };
  start();
})();
