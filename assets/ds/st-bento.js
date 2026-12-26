/* What we build on the For tech startups pages (docs/STYLE.md): eight boxes, each with a live sample; a chosen one opens over the grid with the
   others as a list beside it. The page brings its own boxes and samples in assets/js/pages/<page>/bento.js, which loads first:
   window.rkBento = { items, short, ask, ai, css, samples(kit) }. It is drawn in a shadow root, so its short class names never meet a page. */
(function () {
var P = window.rkBento;
if (!P) return;
var CSS = String.raw`:host{display:block;font:400 16px/1.6 Inter,Arial,sans-serif;color:var(--body);-webkit-font-smoothing:antialiased;text-align:left;--ink:#172C50;--body:#4A5872;--mute:#6B7790;--blue:#143DB2;--acc:#386AF8;--E:cubic-bezier(.22,1,.36,1);--G:linear-gradient(90deg,#143DB2,#386AF8);--sh:0 0 0 1px rgba(23,44,80,.08),0 24px 48px -16px rgba(23,44,80,.16)}
*{box-sizing:border-box;margin:0;padding:0}
::selection{background:#D6E2FE;color:#172C50}

/* bento */
.bg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(312px,auto);grid-auto-flow:dense;gap:16px;position:relative}
.t{position:relative;display:flex;flex-direction:column;background:#fff;border-radius:0;box-shadow:var(--sh);cursor:pointer;min-width:0}
.t.open{cursor:default}
.t.tl{grid-row:span 2}
.t.tl .t-v,.t.s .t-v{height:auto;flex:1}
.t.tl .t-tx,.t.s .t-tx{flex:none}
.t.s .t-tx{min-height:88px}
.t.s .t-o,.t.s .t-b{display:none}
.t.w{grid-column:span 2;display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr)}
.t.w .t-v{order:2;height:auto;margin:8px 8px 8px 0}
.t.w .t-tx{order:1;padding:24px 16px 24px 24px;grid-template-rows:auto auto 1fr}
.t.w .t-n,.t.tl .t-n{align-self:start;padding-top:7px}
.t.tl .t-tx{padding:20px 16px 24px 24px}
.t-i{display:none}
.t-b{grid-column:1/-1;align-self:end;margin-top:16px;padding-top:12px;border-top:1px solid rgba(23,44,80,.08);font:500 13px/1.5 Inter,Arial,sans-serif;color:#56627A}
.t-b b{display:block;font-weight:500;color:var(--ink)}
.t-v{position:relative;height:204px;margin:8px 8px 0;border-radius:0;background:#F7F8FB;overflow:hidden}
.t-sc{position:absolute;left:50%;top:50%;transform-origin:center;transition:transform .7s var(--E)}
.t-tx{padding:16px 16px 20px 24px;display:grid;grid-template-columns:minmax(0,1fr) 36px;gap:8px 12px;align-content:start;flex:1}
.t-n{text-wrap:balance;font:500 20px/1.25 'Space Grotesk',Arial,sans-serif;letter-spacing:-.3px;color:var(--ink);transition:transform .25s var(--E);align-self:center}
.t-o{grid-column:1/-1;font-size:16px;line-height:1.6;color:var(--body)}
.t:not(.open):hover .t-n{transform:translateX(6px)}
/* expand control: 36px square, 4px radius; plus turns to minus by laying its bar flat */
.pm{grid-row:1;grid-column:2;position:relative;width:36px;height:36px;border:0;border-radius:0;background:#EAF0FF;cursor:pointer;transition:background .25s var(--E)}
.pm::before,.pm::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:1.6px;margin:-.8px 0 0 -6px;border-radius:0;background:var(--blue);transition:background .25s var(--E),transform .4s var(--E)}
.pm::after{transform:rotate(90deg)}
.t:not(.open):hover .pm,.pm:focus-visible,.t.open .pm{background:#2456DE}
.t:not(.open):hover .pm::before,.t:not(.open):hover .pm::after,.pm:focus-visible::before,.pm:focus-visible::after,.t.open .pm::before,.t.open .pm::after{background:#fff}
.t.open .pm::after{transform:rotate(0)}
.pm:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
/* it opens a drawer: an arrow up, as on every drawer (st-fold.css) */
.pm[aria-haspopup]::before{left:13px!important;top:15px!important;width:9px!important;height:9px!important;margin:0!important;border:solid var(--blue);border-width:1.6px 0 0 1.6px;background:none!important;transform:rotate(45deg)!important}.pm[aria-haspopup]::after{content:none!important}

/* closed boxes: the gradient line draws in along the top edge on hover */
.t::before{content:"";position:absolute;top:0;left:0;right:0;height:2px;border-radius:0;background:var(--G);z-index:2;transform:scaleX(0);transform-origin:left;transition:transform .5s var(--E)}
.t:not(.open):hover::before,.t:not(.open):focus-within::before{transform:scaleX(1)}
/* closed layout on desktop: list order follows the build sequence, the bento keeps its pinwheel */
@media (min-width:981px){.bg:not(.focus)>.p7{grid-column:4;grid-row:2/span 2}.bg:not(.focus)>.p6{grid-column:1;grid-row:3}.bg:not(.focus)>.p8{grid-column:2/span 2;grid-row:3}}
@media (min-width:600px) and (max-width:980px){.bg:not(.focus)>.t.tl{grid-row:auto;grid-column:span 2;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)}.bg:not(.focus)>.t.tl .t-v{order:2;height:auto;flex:none;margin:8px 8px 8px 0}.bg:not(.focus)>.t.tl .t-tx{order:1;padding:24px 16px 24px 24px;grid-template-rows:auto auto 1fr;flex:none}}
/* opened box */
.t-x,.t-s{display:none}
.t.open,.t.w.open,.t.tl.open{grid-column:1/-1;grid-row:auto;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);align-items:stretch}
/* gradient line: 2px on the top edge, 12px in from each side of a 20px card, drawn from the left */
.t.open::before{transform:scaleX(1);animation:ln .5s var(--E) .3s both}
@keyframes ln{from{transform:scaleX(0)}}
.t.open .t-v,.t.w.open .t-v,.t.tl.open .t-v,.t.s.open .t-v{flex:none;order:0;height:auto;min-height:420px;margin:8px}
.t.open .t-tx{display:none}
.t.open .t-x{display:flex;flex-direction:column;padding:32px 40px 24px 32px;min-width:0}
.x-hd{display:grid;grid-template-columns:minmax(0,1fr) 36px;gap:16px;align-items:start;margin-bottom:12px}
.x-c{font:500 13px/1 'Space Grotesk',Arial,sans-serif;font-variant-numeric:tabular-nums;color:var(--blue);margin-bottom:10px}
.x-n{font:500 20px/1.25 'Space Grotesk',Arial,sans-serif;letter-spacing:-.3px;color:var(--ink)}
.x-o{font-size:16px;line-height:1.55;color:var(--body);margin-bottom:24px}
.lbl{font:500 13px/1.3 Inter,Arial,sans-serif;color:#6B7790;margin-bottom:10px}
.x-ul{list-style:none;margin-bottom:24px}
.x-ul li{position:relative;padding:9px 0 9px 28px;font-size:16px;line-height:1.55;color:var(--ink);border-top:1px solid rgba(23,44,80,.08)}
.x-ul li:last-child{border-bottom:1px solid rgba(23,44,80,.08)}
.x-ul li::before{content:"";position:absolute;left:0;top:12.5px;width:16px;height:16px;border-radius:0;background:#E9EFFE url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.6 6.2l2.2 2.2 4.6-4.9' fill='none' stroke='%23143DB2' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/10px no-repeat}
.x-ai{position:relative;padding:2px 0 2px 24px;margin-bottom:24px}
.x-ai::before{content:"";position:absolute;left:0;top:0;bottom:0;width:2px;border-radius:0;background:rgba(23,44,80,.08)}
.x-ai::after{content:"";position:absolute;left:0;top:0;bottom:0;width:2px;border-radius:0;background:linear-gradient(180deg,#143DB2,#386AF8);transform-origin:top;animation:rl .7s var(--E) .6s both}
@keyframes rl{from{transform:scaleY(0)}}
.x-ai .lbl{margin-bottom:8px}
.x-ai p:last-child{font-size:16px;line-height:1.55;color:var(--ink)}
.x-tw{margin-bottom:24px}
.x-tl{display:flex;flex-wrap:wrap;gap:8px}
.x-tl span{font:500 13px/1.4 Inter,Arial,sans-serif;color:var(--ink);padding:6px 10px;border:1px solid rgba(23,44,80,.12);background:#F7F8FB}
.x-f{margin-top:auto;padding-top:16px;border-top:1px solid rgba(23,44,80,.08);display:flex;align-items:center;gap:16px;min-height:53px}
.x-nv{display:none;gap:8px;order:2;margin-left:auto}
.lk{font:500 16px/1.3 Inter,Arial,sans-serif;color:var(--blue);text-decoration:none;display:inline-flex;align-items:center;gap:8px}
.lk span{position:relative;padding-bottom:2px}
.lk span::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1.5px;background:var(--G);transform:scaleX(0);transform-origin:left;transition:transform .4s var(--E)}
.lk:hover span::after{transform:scaleX(1)}
.lk svg{width:11px;height:11px;transition:transform .25s var(--E)}
.lk:hover svg{transform:translateX(4px)}
.lk:focus-visible{outline:2px solid var(--acc);outline-offset:3px;border-radius:0}
.ib{width:36px;height:36px;border-radius:0;border:0;background:#EAF0FF;display:grid;place-items:center;cursor:pointer;color:var(--blue);transition:background .25s var(--E),color .25s var(--E)}
.ib:hover{background:#2456DE;color:#fff}
.ib svg{width:14px;height:14px}
.ib:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.t.open .t-x>*{animation:up .6s var(--E) .18s both}
.t.open .t-x>*:nth-child(2){animation-delay:.23s}.t.open .t-x>*:nth-child(3){animation-delay:.28s}.t.open .t-x>*:nth-child(4){animation-delay:.33s}.t.open .t-x>*:nth-child(5){animation-delay:.38s}.t.open .t-x>*:nth-child(6){animation-delay:.43s}
@keyframes up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}

/* focus layout (desktop and tablet): the opened box takes the grid's own footprint; the rest become a list beside it */
.bg.focus{grid-template-columns:280px minmax(0,1fr);grid-template-rows:repeat(8,minmax(0,1fr));grid-auto-rows:auto;gap:0 24px}
.bg.focus>.t:not(.open){grid-column:1;grid-row:auto;display:flex;background:transparent;border-radius:0;box-shadow:none;transition:background .25s var(--E)}
.bg.focus>.t:not(.open)::after{content:"";position:absolute;left:24px;right:0;top:0;height:1px;background:rgba(23,44,80,.1)}
.bg.focus>.t:first-child::after{display:none}
.cur{display:none}
/* selectable list (homepage Industries pattern): faint 2px rail down the list, gradient segment slides to the open row */
.rl,.rt{display:none}
.bg.focus>.rt{display:block;position:absolute;left:0;top:0;bottom:0;width:2px;border-radius:0;background:rgba(23,44,80,.08)}
.bg.focus>.rl{display:block;position:absolute;left:0;width:2px;border-radius:0;background:linear-gradient(180deg,#143DB2,#386AF8);transition:top .45s var(--E),height .45s var(--E);z-index:1}
.bg.focus>.t.cur{cursor:default;background:#fff;animation:cin .45s var(--E) .2s both}
.bg.focus>.t.cur::after,.bg.focus>.t.cur+.t.open+.t::after{opacity:0}
.bg.focus>.t:not(.open):not(.cur):hover{background:#F1F6FF}
@keyframes cin{from{opacity:0}}
/* switching while open: the box stays put, only its content changes */
.bg.sw>.t.open::before{animation:none}
.bg.sw>.t.open .t-x>*,.bg.sw>.t.open .t-v{animation:fd .35s var(--E) both!important}
.bg.sw>.t.cur{animation:none}
@keyframes fd{from{opacity:0}}
.bg.focus>.t:not(.open)::before{display:none}
.bg.focus>.t:not(.open) .t-v,.bg.focus>.t:not(.open) .t-i,.bg.focus>.t:not(.open) .pm,.bg.focus>.t:not(.open) .t-b{display:none}
.bg.focus>.t:not(.open) .t-tx{padding:10px 20px 10px 24px;align-content:center;grid-template-columns:24px minmax(0,1fr);grid-template-rows:none;gap:4px 8px;flex:1;min-height:0}
.bg.focus>.t:not(.open) .t-tx::before{content:attr(data-n);grid-column:1;grid-row:1;align-self:baseline;font:500 13px/1 'Space Grotesk',Arial,sans-serif;font-variant-numeric:tabular-nums;color:#6B7790;transition:color .3s}
.bg.focus>.t.cur .t-tx::before{color:var(--blue)}
.bg.focus>.t:not(.open) .t-n{grid-column:2;grid-row:1;font:500 20px/1.25 'Space Grotesk',Arial,sans-serif;letter-spacing:0;text-wrap:wrap;padding:0;align-self:baseline;color:#4A5872;transition:color .25s var(--E),transform .25s var(--E)}
.bg.focus>.t:not(.open):not(.cur):hover .t-n{color:var(--ink);transform:translateX(6px)}
.bg.focus>.t:not(.open) .t-o{display:none}
.bg.focus>.t.cur .t-n{color:var(--ink)}
.bg.focus>.t.cur .t-o{display:block;grid-column:2;grid-row:2;font-size:13px;line-height:1.5;color:var(--body);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bg.focus>.t.open{grid-column:2;grid-row:1/span 8!important;grid-template-columns:minmax(0,1fr);grid-template-rows:324px minmax(0,1fr)}
.bg.focus>.t.open .t-v{min-height:0}
.bg.focus>.t.open .t-x{overflow:auto;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);grid-template-rows:auto auto auto 1fr auto;column-gap:48px;align-content:start;padding:28px 32px 24px}
.bg.focus>.t.open .x-hd,.bg.focus>.t.open .x-o,.bg.focus>.t.open .x-f{grid-column:1/-1}
.bg.focus>.t.open .x-o{margin-bottom:24px}
.bg.focus>.t.open .x-li{grid-column:1;grid-row:3/span 2}
.bg.focus>.t.open .x-li .x-ul{margin-bottom:0}
.bg.focus>.t.open .x-ai{grid-column:2;grid-row:3;align-self:start}
.bg.focus>.t.open .x-tw{grid-column:2;grid-row:4;align-self:start}
.bg.focus>.t.open .x-f{margin-top:24px}
.bg.focus>.t.open .x-hd{margin-bottom:6px;align-items:center}
.bg.focus>.t.open .x-c{margin-bottom:10px}
.bg.focus>.t.open .x-nv{display:flex}
@media (max-width:980px){.bg.focus{grid-template-columns:208px minmax(0,1fr);gap:0 16px}.bg.focus>.t.open{grid-template-columns:1fr;grid-template-rows:260px 1fr}.bg.focus>.t.open .t-x{display:flex}.bg.focus>.t.open .x-li .x-ul{margin-bottom:24px}.bg.focus>.t:not(.open) .t-o{display:none}.bg.focus>.t:not(.open) .t-tx{padding:0 12px}.bg.focus>.t:not(.open) .t-n{font-size:16px}.bg.focus>.t:not(.open)::after{left:12px;right:12px}.bg.focus>.t.open .t-x{padding:16px 24px 24px}}
/* ---------- sample UI (site idiom: white cards, icon tiles, status tags, one navy element) ---------- */
.sm{font-family:Inter,Arial,sans-serif;color:var(--ink)}
.cd{background:#fff;border-radius:0;box-shadow:0 1px 2px rgba(23,44,80,.05),0 8px 24px rgba(23,44,80,.08)}
.ic{flex:none;width:24px;height:24px;border-radius:0;background:#E9EFFE;display:grid;place-items:center}
.ic svg{width:14px;height:14px;fill:none;stroke:var(--acc);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.ch{display:flex;align-items:center;gap:8px;height:36px;padding:0 12px 0 6px;background:#fff;border-radius:0;box-shadow:0 0 0 1px rgba(23,44,80,.1),0 1px 2px rgba(23,44,80,.04);font:500 13px/1 Inter;white-space:nowrap}
.tg{display:inline-flex;align-items:center;gap:4px;padding:2px 6px;border-radius:0;font:600 12px/16px Inter;white-space:nowrap}
.tg svg{width:10px;height:10px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ok{background:#EAF0FF;color:#143DB2}.wn{background:#FFF1CF;color:#172C50}.bl{background:#E9EFFE;color:#143DB2}
.hd{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-bottom:1px solid rgba(23,44,80,.07);font:600 13px/1 Inter}
.hd small{font:500 12px/1 Inter;color:var(--mute)}
.rw{display:flex;align-items:center;gap:10px;padding:9px 14px;font:500 13px/1.2 Inter;border-bottom:1px solid rgba(23,44,80,.06)}
.rw:last-child{border-bottom:0}
.rw .v{margin-left:auto;font-variant-numeric:tabular-nums}
.mu{color:var(--mute)}
.nvy{background:linear-gradient(112deg,#1D4CD0,#3565F2);color:#fff;border-radius:0}
.cb{flex:none;width:16px;height:16px;border-radius:0;background:#fff;box-shadow:inset 0 0 0 1.5px #C5CDDB;display:grid;place-items:center;transition:background .3s,box-shadow .3s}
.cb svg{width:10px;height:10px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;opacity:0;transition:opacity .3s}
.cb.on{background:#143DB2;box-shadow:none}.cb.on svg{opacity:1}
.fade{opacity:0;transform:translateY(6px);transition:opacity .45s var(--E),transform .6s var(--E)}
.fade.on{opacity:1;transform:none}
.pulse{width:8px;height:8px;border-radius:50%;background:#386AF8;box-shadow:0 0 0 0 rgba(56,106,248,.45);animation:pu 1.8s infinite}
@keyframes pu{70%{box-shadow:0 0 0 7px rgba(56,106,248,0)}100%{box-shadow:0 0 0 0 rgba(56,106,248,0)}}
.bar{height:8px;border-radius:0;background:#EEF1F6;overflow:hidden}
.bar i{display:block;height:100%;border-radius:0;background:var(--acc);transform-origin:left;transform:scaleX(0);transition:transform 1s var(--E)}
.on-v .bar i{transform:scaleX(var(--w))}
svg.wire{position:absolute;inset:0;overflow:visible;pointer-events:none}
svg.wire path{fill:none;stroke:#C9D2E1;stroke-width:1.2}
svg.wire path.fl{stroke:#7FA6FB;stroke-dasharray:4 10;animation:fl 1.6s linear infinite}
@keyframes fl{to{stroke-dashoffset:-28}}

@media (max-width:980px){

 .bg{grid-template-columns:repeat(2,minmax(0,1fr))}.t.w{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)}
 .t.open,.t.w.open,.t.tl.open{grid-template-columns:1fr}.t.open .t-v{min-height:340px}.t.open .t-x{padding:16px 24px 24px}}
@media (max-width:599px){

 /* phone: the bento stays a bento. Two columns, wide and square boxes, each with its sample peeking in */
 .bg{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:auto;gap:12px}
 .t{border-radius:0}
 .t,.t.w,.t.tl{grid-column:auto;grid-row:auto;display:flex;flex-direction:column}
 .t.p1,.t.p4,.t.solo{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr)}
 .t .t-v,.t.w .t-v,.t.tl .t-v,.t.s .t-v{order:0;flex:none;height:116px;min-height:0;margin:6px 6px 0;border-radius:0}
 .t.p1 .t-v,.t.p4 .t-v,.t.solo .t-v{order:2;height:auto;min-height:144px;margin:6px 6px 6px 0}
 .t .t-tx,.t.w .t-tx,.t.tl .t-tx,.t.s .t-tx{order:1;flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 36px;grid-template-rows:1fr auto;gap:12px 8px;padding:12px 10px 10px 14px}
 .t.p1 .t-tx,.t.p4 .t-tx,.t.solo .t-tx{padding:16px 12px 12px 16px;grid-template-rows:auto auto 1fr auto;gap:0 8px}
 .t-s{display:none}
 .t.p1 .t-s,.t.p4 .t-s,.t.solo .t-s{display:block;grid-column:1/-1;grid-row:2;margin-top:6px;font-size:13px;line-height:1.45;color:var(--body)}
 .t.p1 .t-tx::before,.t.p4 .t-tx::before,.t.solo .t-tx::before,.t.p1 .t-tx .pm,.t.p4 .t-tx .pm,.t.solo .t-tx .pm{grid-row:4;margin-top:12px}
 .t .t-n,.t.w .t-n,.t.tl .t-n,.t.s .t-n{grid-column:1/-1;grid-row:1;align-self:start;padding:0;font-size:16px;line-height:1.25;letter-spacing:-.2px;text-wrap:pretty}
 .t-tx::before{content:attr(data-n);grid-column:1;grid-row:2;align-self:center;font:500 13px/1 'Space Grotesk',Arial,sans-serif;font-variant-numeric:tabular-nums;color:var(--blue)}
 .t-tx .pm{grid-column:2;grid-row:2}
 .t .t-o,.t.s .t-o,.t .t-b{display:none}
 .t:not(.open):hover .t-n{transform:none}
 .t:not(.open):hover .pm{background:#EAF0FF}.t:not(.open):hover .pm::before,.t:not(.open):hover .pm::after{background:var(--blue)}
 .t:not(.open):active{transform:scale(.985);transition:transform .2s var(--E)}
 /* the sample sits at near full size and runs off the edge, fading out */
 .t-v.cx{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent)}
 .t-v.cy{-webkit-mask-image:linear-gradient(#000 calc(100% - 32px),transparent);mask-image:linear-gradient(#000 calc(100% - 32px),transparent)}
 .t-v.cx.cy{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent),linear-gradient(#000 calc(100% - 32px),transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent),linear-gradient(#000 calc(100% - 32px),transparent);mask-composite:intersect}
 /* opened: the box grows to the full width in its own row, sample on top, details under it */
 .bg>.t.open{grid-column:1/-1;display:flex;flex-direction:column}
 .bg>.t.open .t-v{order:0;flex:none;height:248px;min-height:0;margin:6px 6px 0}
 .bg>.t.open .t-x{display:flex;padding:20px 20px 16px}
 .bg>.t.open .x-nv{display:flex}
 .bg>.t.open .t-tx{display:none}
 .bg>.t.open .x-ul,.bg>.t.open .x-ai,.bg>.t.open .x-tw{margin-bottom:20px}
 .x-o{font-size:16px;line-height:1.55;margin-bottom:20px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
/* open box: close control pinned to the top-right corner, over the sample (21 Dec 2026) */
.bg>.t.open{position:relative}
.bg>.t.open .x-hd{grid-template-columns:minmax(0,1fr)!important}
.bg>.t.open .x-hd>.pm{position:absolute!important;top:16px!important;right:16px!important;left:auto!important;bottom:auto!important;margin:0!important;z-index:3}
.bg>.t.open .t-x>.x-hd{animation-name:fo!important;transform:none!important}
@keyframes fo{from{opacity:0}}

/* phone: one box per row, each with its whole preview */
@media (max-width:599px){.bg{grid-template-columns:minmax(0,1fr)!important}.bg>.t:not(.open){grid-column:1/-1!important;grid-row:auto!important;display:flex!important;flex-direction:column!important;height:auto!important;min-height:0!important}.bg>.t:not(.open) .t-v{order:0!important;flex:none!important;height:auto;min-height:0!important;margin:8px 8px 0!important}.bg>.t:not(.open) .t-tx{order:1!important;flex:none!important;grid-template-columns:24px minmax(0,1fr) 36px!important;grid-template-rows:auto auto!important;gap:2px 8px!important;padding:16px 16px 18px 20px!important}.bg>.t:not(.open) .t-tx::before{grid-column:1!important;grid-row:1!important;margin:0!important;align-self:baseline!important}.bg>.t:not(.open) .t-n{grid-column:2!important;grid-row:1!important}.bg>.t:not(.open) .t-s{display:block!important;grid-column:2!important;grid-row:2!important}.bg>.t:not(.open) .pm{grid-column:3!important;grid-row:1/3!important;margin:0!important;align-self:center!important}}
/* pointing at a box: the pale sky tint of every box on the site */
.t{transition:background-color .3s var(--E)}
@media (hover:hover){.t:not(.open):not(.cur):hover{background-color:#F1F6FF}.t:not(.open):hover .t-n{color:var(--blue)}}

/* computers: the closed bento fits one screen (docs/STYLE.md, "One screen per section"). Two rows of four equal boxes; each sample starts at the top of its box and runs off the bottom */
@media (min-width:981px){.bg:not(.focus){grid-auto-rows:clamp(212px,calc((100vh - 470px)/2),288px)}
.bg:not(.focus)>.t:nth-child(n){grid-area:auto;display:flex;flex-direction:column}
.bg:not(.focus)>.t:nth-child(n) .t-v{order:0;flex:1;height:auto;min-height:0;margin:8px 8px 0}
.bg:not(.focus)>.t:nth-child(n) .t-tx{order:1;flex:none;min-height:0;padding:12px 12px 12px 16px;grid-template-rows:none;align-items:center}
.bg:not(.focus)>.t:nth-child(n) .t-n{padding:0;align-self:center}
.bg:not(.focus)>.t:nth-child(n) :is(.t-o,.t-b){display:none}
.bg.focus>.t.open{grid-template-rows:minmax(120px,1fr) auto}
.bg.focus>.t.open .t-x{padding:20px 32px 16px}
.bg.focus>.t.open .x-o{margin-bottom:16px}
.bg.focus>.t.open .x-ul li{padding-block:6px}.bg.focus>.t.open .x-ul li::before{top:9.5px}
.bg.focus>.t.open .x-ai{margin-bottom:16px}.bg.focus>.t.open .x-tw{margin-bottom:0}
.bg.focus>.t.open .x-f{margin-top:16px;padding-top:12px}
.t:not(.open)>.t-v.cy{-webkit-mask-image:linear-gradient(#000 calc(100% - 32px),transparent);mask-image:linear-gradient(#000 calc(100% - 32px),transparent)}}

/* phones and portrait tablets: one box at a time under a row of names; its details stand in a drawer (docs/STYLE.md, "Every other page on phones") */
.nm,.nxb{display:none}
.pick .nm{position:relative;display:flex;gap:20px;margin:0 -20px;padding:0 20px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;border-bottom:1px solid rgba(23,44,80,.12)}
.pick .nm::-webkit-scrollbar{display:none}
.nm button{position:relative;flex:none;min-height:48px;padding:0;border:0;background:none;color:#56627A;font:500 16px/1.3 Inter,Arial,sans-serif;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}
.nm button::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--G);transform:scaleX(0);transform-origin:0 50%;transition:transform .5s var(--E)}
.nm button[aria-current=true]{color:var(--ink)}.nm button[aria-current=true]::after{transform:none}
.nm button:focus-visible,.nxb:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}
.pick .bg{gap:0!important;margin-top:16px;overflow:hidden;background:#fff;box-shadow:var(--sh)}
.pick .bg>.t{grid-area:1/1!important;visibility:hidden;box-shadow:none;transform:none!important}
.pick .bg>.t.sel{visibility:visible;z-index:1}
.pick .bg>.t .t-v{flex:1 1 auto!important}
.pick .t-s{display:block!important;grid-column:2/-1!important;grid-row:2!important;margin:0!important;font-size:16px;line-height:1.5;color:var(--body)}
.pick .nb{position:relative;z-index:2;margin-top:-1px;padding:1px 20px 20px;background:#fff;box-shadow:var(--sh);clip-path:inset(0 -60px -60px)}@media (min-width:600px){.pick .nb{padding-top:12px}}
/* the site's one button (.btn.st-nx in st-theme.css), written again because the page's styles do not reach in here */
.pick .nxb{position:relative;z-index:0;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;padding:6px 6px 6px 20px;border:0;overflow:hidden;background:linear-gradient(112deg,#1D4CD0,#3565F2);font:500 16px/18px Inter,Arial,sans-serif;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.nxb span{color:#fff;transition:color .3s .1s}.nxb i{flex:none;display:grid;place-items:center;width:36px;height:36px;background:#fff;color:#2456DE;transition:background .35s,color .35s}.nxb svg{width:16px;height:16px}
@media (hover:hover){.nxb::before{content:"";position:absolute;z-index:-1;inset:6px 6px 6px auto;width:36px;background:#fff;opacity:0;transition:inset .5s var(--E),width .5s var(--E),opacity .2s}
.nxb:hover::before{inset:1.5px 1.5px 1.5px auto;width:calc(100% - 3px);opacity:1}.nxb:hover span{color:#143DB2}.nxb:hover i{background:#2456DE;color:#fff}}
@media (min-width:600px){.pick .bg{grid-template-columns:minmax(0,1fr)!important;grid-auto-rows:auto!important}
.pick .bg>.t:nth-child(n){display:grid!important;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)!important;min-height:380px}
.pick .bg>.t:nth-child(n) .t-v{order:0!important;height:auto!important;margin:8px!important}
.pick .bg>.t:nth-child(n) .t-tx{order:1!important;display:grid!important;padding:24px!important;align-content:center;grid-template-rows:none!important}
.pick .bg>.t .t-o{display:block!important}.pick .bg>.t .t-b{display:block!important}.pick .bg>.t .t-s{display:none!important}.pick .nm{margin:0;padding:0;gap:28px}}
.sheet .t-x{display:block!important;padding:8px 0 0!important}.sheet .x-hd,.sheet .x-nv{display:none!important}.sheet .t,.sheet .t::before{box-shadow:none;animation:none}.sheet .t::before{display:none}.sheet .t-x>*{animation:none!important}
` + (P.css || '');
var D = P.items, SH = P.short, FB = P.ask;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var I={db:'<ellipse cx="7" cy="3.5" rx="4.5" ry="1.8"/><path d="M2.5 3.5v7c0 1 2 1.8 4.5 1.8s4.5-.8 4.5-1.8v-7M2.5 7c0 1 2 1.8 4.5 1.8S11.5 8 11.5 7"/>',
 card:'<rect x="1.5" y="3" width="11" height="8" rx="1.5"/><path d="M1.5 6h11"/>',
 users:'<circle cx="5" cy="5" r="2"/><path d="M1.5 11.5c.4-2 1.8-3 3.5-3s3.1 1 3.5 3M9.5 3.2a2 2 0 010 3.6M10.5 8.6c1 .4 1.7 1.3 2 2.9"/>',
 plug:'<path d="M5 1.5v3M9 1.5v3M3.5 4.5h7v2.5a3.5 3.5 0 01-7 0zM7 10.5v2"/>',
 doc:'<path d="M3.5 1.5h5l2.5 2.5v8.5h-7.5z"/><path d="M8.5 1.5V4H11M5.5 7h3M5.5 9.5h3"/>',
 search:'<circle cx="6" cy="6" r="3.8"/><path d="M9 9l3 3"/>',
 mail:'<rect x="1.5" y="3" width="11" height="8" rx="1.5"/><path d="M2 3.5l5 4 5-4"/>',
 lock:'<rect x="2.5" y="6" width="9" height="6" rx="1.5"/><path d="M4.5 6V4.5a2.5 2.5 0 015 0V6"/>',
 tick:'<path d="M2.6 6.2l2.2 2.2 4.6-4.9"/>',warn:'<path d="M6 2.5v4M6 9h.01"/>',
 act:'<path d="M1.5 7h2.5l1.5-4 3 8 1.5-4h2.5"/>',bars:'<path d="M2.5 12V8M7 12V3M11.5 12V6"/>',fun:'<path d="M1.5 2.5h11L8.5 7.5v4l-3 1v-5z"/>',swap:'<path d="M2 4.5h9L8.5 2M12 9.5H3L5.5 12"/>',win:'<rect x="1.5" y="2.5" width="11" height="9" rx="1.5"/><path d="M1.5 5.5h11"/>',
 spark:'<path d="M7 1.5l1.3 3.7 3.7 1.3-3.7 1.3L7 11.5 5.7 7.8 2 6.5l3.7-1.3z"/>'};
function ic(n){return '<span class="ic"><svg viewBox="0 0 14 14">'+I[n]+'</svg></span>'}
function tg(c,t,i){return '<span class="tg '+c+'"><svg viewBox="0 0 12 12">'+I[i||'tick']+'</svg>'+t+'</span>'}
function cb(){return '<span class="cb"><svg viewBox="0 0 12 12">'+I.tick+'</svg></span>'}

/* one sample per service: [html, natural width, natural height, start(el) -> stop] */
var X={};
function loopT(run,every){var T=[];run(T);T.push(setInterval(function(){run(T)},every));return function(){T.forEach(function(t){clearInterval(t);clearTimeout(t)})}}
var X = P.samples({ I: I, RM: RM, ic: ic, tg: tg, cb: cb, loopT: loopT });

/* mount a sample; closed boxes share one scale so text is the same size in every box */
var boxes=[];
function natural(box){var el=box._el;return [el.offsetWidth,el.offsetHeight]}
function fitAll(){var sc=1,m=mob.matches;boxes.forEach(function(b){if(m||!b.isConnected||b.parentNode.classList.contains('open')||!b.clientWidth)return;var n=natural(b);sc=Math.min(sc,(b.clientWidth-24)/n[0],(b.clientHeight-24)/n[1])});
 boxes.forEach(function(b){if(!b.isConnected)return;var s=sc,w=b._w,op=b.parentNode.classList.contains('open'),n=natural(b);
  if(m&&!op){if(getComputedStyle(b._el).overflow==='visible')n[1]=Math.max(n[1],b._el.scrollHeight);var S=Math.min(1.1,(b.clientWidth-32)/n[0]);var H=Math.round(n[1]*S+32),cut=PICK&&H>196;b.style.height=(cut?196:H)+'px';b.classList.toggle('cy',cut);w.style.left='';w.style.top=cut?'16px':'';w.style.transformOrigin=cut?'50% 0':'';w.style.transform='translate(-50%,'+(cut?'0':'-50%')+') scale('+S+')';return}
  b.style.height='';
  if(!PICK&&!op&&innerWidth>980){var S1=Math.min(.94,(b.clientWidth-24)/n[0]),low=n[1]*S1>b.clientHeight-20;w.style.left='50%';w.style.top=low?'12px':'50%';w.style.transformOrigin=low?'50% 0':'';w.style.transform='translate(-50%,'+(low?'0':'-50%')+') scale('+S1+')';b.classList.toggle('cy',low);return}
  w.style.left=w.style.top=w.style.transformOrigin='';b.classList.remove('cy');
  if(op){s=Math.min(1.15,(b.clientWidth-(m?24:48))/n[0],(b.clientHeight-(m?24:32))/n[1])}w.style.transform='translate(-50%,-50%) scale('+Math.max(.5,s)+')'})}
var fitQ=0;function queueFit(){if(fitQ)return;fitQ=requestAnimationFrame(function(){fitQ=0;fitAll();place()})}
var ro=new ResizeObserver(queueFit);
function mount(box,key){var x=X[key],w=document.createElement('div');w.className='t-sc';w.innerHTML=x[0];box.appendChild(w);var el=w.firstChild,stop=null;box._w=w;box._el=el;boxes.push(box);ro.observe(box);queueFit();
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!stop&&x[3])stop=x[3](el)||function(){};})},{threshold:.3});io.observe(box);box._kill=function(){io.disconnect();ro.unobserve(box);if(stop)stop()}}

/* tiles */

var host=document.getElementById('rk-bento');if(!host||host.shadowRoot)return;var PRE=host.getAttribute('data-pre')||'build',root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+CSS+'</style><div class="bg" id="bg"></div>';
/* phones: names on top, one box, its details in a drawer (st-fold.js brings the drawer) */
var PICK=matchMedia('(max-width:980px)').matches&&!!document.getElementById('foldW'),W=PICK&&JSON.parse(document.getElementById('foldW').textContent);
var g=root.getElementById('bg'),tiles=[],openI=-1,kb=false;
D.forEach(function(d,i){var t=document.createElement('article');t.className='t p'+(i+1)+[' w',' s',' s',' w',' s',' s',' tl',' w'][i];t.id=PRE+'-'+d[0];
 var lk=d[6]||FB;
 t.innerHTML='<div class="t-v" aria-hidden="true"></div>'+
  '<div class="t-tx" data-n="'+String(i+1).padStart(2,'0')+'"><h3 class="t-n">'+d[1]+'</h3><button class="pm" aria-expanded="false" aria-controls="x-'+d[0]+'" aria-label="Open '+d[1]+'"></button><p class="t-s">'+SH[d[0]]+'</p><p class="t-o">'+d[2]+'</p><p class="t-b">Often built with<b>'+d[5]+'</b></p></div>'+
  '<div class="t-x" id="x-'+d[0]+'"><div class="x-hd"><div><p class="x-c">'+String(i+1).padStart(2,'0')+' of 08</p><h3 class="x-n">'+d[1]+'</h3></div><button class="pm" aria-expanded="true" aria-label="Close '+d[1]+'"></button></div>'+
  '<p class="x-o">'+d[2]+'</p><div class="x-li"><p class="lbl">What we build</p><ul class="x-ul">'+d[3].map(function(s){return '<li>'+s+'</li>'}).join('')+'</ul></div>'+
  '<div class="x-ai"><p class="lbl">'+P.ai+'</p><p>'+d[4]+'</p></div>'+
  '<div class="x-tw"><p class="lbl">Often built with</p><div class="x-tl">'+d[5].split(' · ').map(function(s){return '<span>'+s+'</span>'}).join('')+'</div></div>'+
  '<div class="x-f"><div class="x-nv"><button class="ib x-p" aria-label="Previous"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3L5 8l5 5"/></svg></button><button class="ib x-n2" aria-label="Next"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3l5 5-5 5"/></svg></button></div><a class="lk" href="'+lk[0]+'"><span>'+lk[1]+'</span><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h8M6.5 2.5L10 6l-3.5 3.5"/></svg></a></div></div>';
 g.appendChild(t);tiles.push(t);mount(t.querySelector('.t-v'),d[0]);
 t.addEventListener('click',function(e){kb=e.detail===0;if(e.target.closest('a'))return;if(PICK){sheet(i);return}if(!mob.matches){if(e.target.closest('.x-hd .pm')){ovClose();return}if(e.target.closest('.x-p')){ovStep(-1);return}if(e.target.closest('.x-n2')){ovStep(1);return}if(e.target.closest('.t-x'))return;ovOpen(i);return}if(e.target.closest('.t-x .pm')){toggle(-1);return}if(e.target.closest('.x-p')){toggle((i+D.length-1)%D.length);return}if(e.target.closest('.x-n2')){toggle((i+1)%D.length);return}if(openI!==i)toggle(i)})});

var drawers=[];
function sheet(i){if(!RK.foldBox)return;var d=drawers[i];if(!d){d=drawers[i]=RK.foldBox(host,D[i][1]);var h=document.createElement('div'),r=h.attachShadow({mode:'open'});d.slot.textContent='';d.slot.appendChild(h);
 r.innerHTML='<style>'+CSS+'</style><div class="sheet"><div class="t open"></div></div>';r.querySelector('.t').appendChild(tiles[i].querySelector('.t-x').cloneNode(true));
 r.querySelectorAll('a[href="#contact"]').forEach(function(a){a.href='/contact'});dispatchEvent(new CustomEvent('rk-part',{detail:h}))}
 d.open(tiles[i].querySelector('.t-tx .pm'))}
if(PICK){(function(){var box=document.createElement('div'),nm=document.createElement('div'),nx=document.createElement('button'),now=0;box.className='pick';nm.className='nm';nx.className='nxb';nx.type='button';
 nm.setAttribute('role','group');nm.setAttribute('aria-label',W.deliver);g.parentNode.insertBefore(box,g);box.appendChild(nm);box.appendChild(g);var nb=document.createElement('div');nb.className='nb';nb.appendChild(nx);box.appendChild(nb);
 var bs=D.map(function(d,i){var b=document.createElement('button');b.type='button';b.textContent=d[1];b.addEventListener('click',function(){show(i)});nm.appendChild(b);return b});
 tiles.forEach(function(t){t.querySelector('.t-tx .pm').setAttribute('aria-haspopup','dialog');t.querySelector('.t-tx .pm').removeAttribute('aria-expanded');t.querySelector('.t-tx .pm').removeAttribute('aria-controls')});
 function show(i,still){now=i;tiles.forEach(function(t,k){t.classList.toggle('sel',k===i)});bs.forEach(function(b,k){b.setAttribute('aria-current',k===i)});
  nm.scrollTo({left:bs[i].offsetLeft-(nm.clientWidth-bs[i].offsetWidth)/2,behavior:RM||still?'auto':'smooth'});
  nx.innerHTML='<span></span><i aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></i>';nx.firstChild.textContent=W.next+': '+D[(i+1)%D.length][1];
  if(!still&&!RM)tiles[i].animate([{opacity:0,transform:'translateX(20px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.22,1,.36,1)'})}
 nx.addEventListener('click',function(){show((now+1)%D.length)});host.rkStep=function(d){var i=now+d;if(i<0||i>=D.length)return false;show(i);return true};show(0,true)})()}

/* the box grows into a full-width section; every other box slides to its new place (FLIP) */

/* desktop/tablet open: a copy of the box grows from the box's own outline to fill the grid */
var mob=matchMedia('(max-width:599px)'),cur=-1;
/* focus layout: the opened box takes most of the grid's own footprint; the others become a list beside it */
function flip(before){if(RM)return;tiles.forEach(function(t,k){var a=before[k],b=t.getBoundingClientRect();if(!b.width)return;
 t.animate([{transformOrigin:'0 0',transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+(a.width/b.width)+','+(a.height/b.height)+')'},{transformOrigin:'0 0',transform:'none'}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'});
 [].forEach.call(t.children,function(c){c.animate([{opacity:0},{opacity:0,offset:.45},{opacity:1}],{duration:620,easing:'linear'})})})}
var rt=document.createElement('i');rt.className='rt';var rl=document.createElement('i');rl.className='rl';g.appendChild(rt);g.appendChild(rl);
function place(){if(cur<0||!curEl.isConnected)return;rl.style.top=curEl.offsetTop+'px';rl.style.height=curEl.offsetHeight+'px'}
var curEl=document.createElement('div');curEl.className='t cur';curEl.setAttribute('aria-hidden','true');
var swT=0;
function ovOpen(i){if(cur===i)return;var before=rects(),sw=cur>=0;if(!sw)g.style.height=(innerWidth<=980?Math.min(g.offsetHeight,1000):Math.max(g.offsetHeight,innerWidth<1100?760:640))+'px';cur=i;
 if(sw)g.classList.add('sw');
 g.classList.add('focus');tiles.forEach(function(t,k){t.classList.toggle('open',k===i);t.style.gridRow=k+1;t.querySelector('.t-tx .pm').setAttribute('aria-expanded',k===i)});
 curEl.remove();curEl.innerHTML='<div class="t-tx" data-n="'+String(i+1).padStart(2,'0')+'"><p class="t-n">'+D[i][1]+'</p><p class="t-o">'+SH[D[i][0]]+'</p></div>';curEl.style.gridRow=i+1;g.insertBefore(curEl,tiles[i]);var first=!rl.style.height;if(first){rl.style.transition='none'}place();if(first){rl.offsetWidth;rl.style.transition=''}
 
 if(!sw){flip(before);var gt=g.getBoundingClientRect();if(gt.top<72||gt.bottom>innerHeight+200)scrollTo({top:scrollY+gt.top-96,behavior:RM?'auto':'smooth'})}
 if(kb)tiles[i].querySelector('.x-hd .pm').focus({preventScroll:true})}
function ovClose(){if(cur<0)return;g.classList.remove('sw');var before=rects(),i=cur;cur=-1;rl.style.height='';g.classList.remove('focus');g.style.height='';
 curEl.remove();tiles.forEach(function(t){t.classList.remove('open');t.style.gridRow='';t.querySelector('.t-tx .pm').setAttribute('aria-expanded','false')});flip(before);
 if(kb)tiles[i].querySelector('.t-tx .pm').focus({preventScroll:true})}
function ovStep(n){ovOpen((cur+n+D.length)%D.length)}
document.addEventListener('keydown',function(e){if(cur<0||mob.matches)return;if(e.key==='Escape'){kb=true;ovClose()}if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();ovStep(1)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();ovStep(-1)}});
mob.addEventListener('change',function(){if(cur>=0){kb=false;ovClose()}if(openI>=0)toggle(-1);tiles.forEach(function(t){t.classList.remove('solo')});queueFit()});
function rects(){return tiles.map(function(t){return t.getBoundingClientRect()})}
function toggle(i){
 var before=rects(),prev=openI,anc=i>=0?i:prev,aTop=anc>=0?before[anc].top:0;openI=i;
 // 1. lay out with everything closed, to find the row the clicked box sits in
 g.classList.remove('ho');tiles.forEach(function(t,k){t.classList.remove('open','solo');t.style.order=k*2});
 if(i>=0){var c=rects(),f=i;for(var j=0;j<i;j++)if(Math.abs(c[j].top-c[i].top)<2){f=j;break}
  // 2. the box takes the start of its own row and grows to full width there
  tiles[i].style.order=f*2-1;tiles[i].classList.add('open');
  var pend=null;tiles.slice().sort(function(a,b){return a.style.order-b.style.order}).forEach(function(t){var full=t.classList.contains('open')||t.classList.contains('p1')||t.classList.contains('p4');if(full){if(pend)pend.classList.add('solo');pend=null}else if(pend)pend=null;else pend=t});if(pend)pend.classList.add('solo')}
 fitAll();
 g.classList.toggle('ho',i>=0);
 tiles.forEach(function(t,k){t.querySelectorAll('.t-tx .pm').forEach(function(b){b.setAttribute('aria-expanded',k===i)})});
 // 3. keep the box where the eye is: no page jump
 if(anc>=0){var nt=tiles[anc].getBoundingClientRect().top,want=Math.max(16,Math.min(aTop,88));scrollTo({top:scrollY+nt-want,behavior:'instant'})}
 if(RM){if(kb&&i>=0)tiles[i].querySelector('.x-hd .pm').focus({preventScroll:true});return}
 // 4. every box slides from where it was; the opened box grows out of its old outline
 tiles.forEach(function(t,k){var a=before[k],b=t.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;
  if(k===i){t.style.zIndex=2;t.animate([{clipPath:'inset(0 '+Math.max(0,b.width-a.width)+'px '+Math.max(0,b.height-a.height)+'px 0 round 0)',transform:'translate('+dx+'px,'+dy+'px)'},{clipPath:'inset(0 0 0 0 round 0)',transform:'none'}],{duration:720,easing:'cubic-bezier(.22,1,.36,1)'}).onfinish=function(){t.style.zIndex=''}}
  else if(dx||dy){t.animate([{transform:'translate('+dx+'px,'+dy+'px)',opacity:.4},{opacity:.85,offset:.6},{transform:'none',opacity:1}],{duration:720,easing:'cubic-bezier(.22,1,.36,1)'})}
  if(k===prev&&k!==i)t.querySelector('.t-tx').animate([{opacity:0},{opacity:1}],{duration:450,delay:200,fill:'backwards'})});
 if(kb){if(i>=0)tiles[i].querySelector('.x-hd .pm').focus({preventScroll:true});else if(prev>=0)tiles[prev].querySelector('.t-tx .pm').focus({preventScroll:true})}}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&openI>=0){kb=true;toggle(-1)}});
})();
