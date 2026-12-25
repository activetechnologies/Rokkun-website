/* Industry pages · The software itself: the eight boxes and their samples, for ds/st-bento.js. The words and the sample data come from the page's
   data (IndustryPage.tsx, words in src/content/industries). S.x() draws one kind of sample: [html, width, height, start(el) -> stop]. */
(function () {
var data = JSON.parse(document.getElementById('hcData').textContent).bento, short = {};
data.items.forEach(function (d) { short[d.key] = d.short; });
window.rkBento = {
  ai: 'Where AI helps',
  ask: [data.ask.href, data.ask.label],
  items: data.items.map(function (d) { return [d.key, d.name, d.outcome, d.builds, d.ai, d.tools, null]; }),
  short: short,
  samples: function (kit) {
var I = kit.I, RM = kit.RM, ic = kit.ic, tg = kit.tg, loopT = kit.loopT, X = {};
var S=(function(){
 function sty(s){return ' style="'+s+'"'}
 function hd(o){return '<div class="hd"><span'+sty('white-space:nowrap')+'>'+o.t+'</span>'+(o.s?'<small'+sty('white-space:nowrap')+'>'+o.s+'</small>':'')+'</div>'}
 function tag(k,t){return k?tg(k,t,k=='wn'?'warn':'tick'):'<span'+sty('white-space:nowrap')+'>'+t+'</span>'}
 function row(r){return '<div class="rw fade"'+sty('font-size:12px;padding:8px 12px')+'>'+(r[0]?ic(r[0]):'')+'<span'+(r[0]?'':' class="mu"')+'>'+r[1]+'</span><span class="v">'+tag(r[3],r[2])+'</span></div>'}
 function nvy(t){return '<div'+sty('padding:8px 10px 10px')+'><div class="nvy fade"'+sty('display:flex;align-items:center;gap:8px;padding:9px 10px;font:500 12px/1.3 Inter')+'><svg viewBox="0 0 14 14"'+sty('flex:none;width:13px;height:13px;fill:none;stroke:#C9D9FF;stroke-width:1.5')+'>'+I.spark+'</svg>'+t+'</div></div>'}
 function foot(f){return f?'<div class="fade"'+sty('display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;border-top:1px solid rgba(23,44,80,.06);font:500 12px/1.2 Inter')+'><span>'+f[0]+'</span>'+tag(f[2],f[1])+'</div>':''}
 function card(w,h){return '<div class="sm cd"'+sty('width:'+w+'px;overflow:hidden')+'>'+h+'</div>'}
 /* parts appear one after another, then rest */
 function show(el){var f=[].slice.call(el.querySelectorAll('.fade'));function all(){f.forEach(function(x){x.classList.add('on')});el.classList.add('on-v')}
  if(RM){all();return null}
  return loopT(function(T){f.forEach(function(x){x.classList.remove('on')});el.classList.remove('on-v');T.push(setTimeout(function(){el.classList.add('on-v')},250));f.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},250+i*380))})},9000)}
 return {
  list:function(o){return [card(o.w||208,hd(o)+o.r.map(row).join('')+(o.n?nvy(o.n):'')),0,0,show]},
  chat:function(o){return [card(o.w||240,hd(o)+'<div'+sty('display:grid;gap:7px;padding:12px')+'>'+o.m.map(function(m,i){return '<span class="fade"'+sty('max-width:86%;padding:8px 10px;font:500 12px/1.35 Inter;'+(i%2?'justify-self:end;border-radius:0;background:#E9EFFE':'justify-self:start;border-radius:0;background:#F2F4F7'))+'>'+m+'</span>'}).join('')+'</div>'),0,0,show]},
  bars:function(o){var m=Math.max.apply(0,o.v.map(function(x){return x[1]}));return [card(o.w||208,hd(o)+'<div'+sty('display:flex;align-items:flex-end;gap:6px;height:84px;padding:10px 12px 8px')+'>'+o.v.map(function(x){return '<span'+sty('flex:1;text-align:center;font:500 12px/1 Inter;color:#6B7790')+'><i'+sty('display:block;height:'+Math.round(x[1]/m*46)+'px;margin-bottom:6px;border-radius:0;background:'+(x[1]==m?'#1D4CD0':'#9DB7FB'))+'></i>'+x[0]+'</span>'}).join('')+'</div>'+foot(o.f)),0,0,show]},
  prog:function(o){return [card(o.w||208,hd(o)+'<div'+sty('padding:6px 12px 8px')+'>'+o.r.map(function(r){return '<div'+sty('padding:7px 0;font:500 12px/1 Inter')+'><div'+sty('display:flex;justify-content:space-between;margin-bottom:7px')+'><span>'+r[0]+'</span><span class="mu">'+r[1]+'</span></div><div class="bar"><i'+sty('--w:'+r[2]+(r[3]?';background:#1D4CD0':''))+'></i></div></div>'}).join('')+'</div>'+foot(o.f)),0,0,show]},
  wire:function(o){return ['<div class="sm"'+sty('position:relative;width:252px;height:176px')+'><svg class="wire" viewBox="0 0 252 176">'+[22,66,110,154].map(function(y){var d='M94 '+y+' C 104 '+y+', 104 88, 114 88';return '<path d="'+d+'"/><path class="fl" d="'+d+'"/>'}).join('')+'</svg>'+o.src.map(function(s,i){return '<div class="ch"'+sty('position:absolute;left:0;top:'+(6+i*44)+'px;width:94px;height:32px;font-size:12px;padding-right:6px')+'>'+ic(s[1])+s[0]+'</div>'}).join('')+'<div class="cd"'+sty('position:absolute;right:0;top:28px;width:138px')+'><div class="hd"'+sty('padding:10px')+'>'+o.t+'</div>'+o.r.map(function(r){return '<div class="rw"'+sty('padding:7px 10px;font-size:12px')+'><span class="mu">'+r[0]+'</span><span class="v">'+tag(r[2],r[1])+'</span></div>'}).join('')+'</div></div>',0,0,null]},
  /* a phone screen for the tall box */
  app:function(o){return ['<div class="sm cd"'+sty('width:210px;overflow:hidden;border-radius:0;border:4px solid #1D4CD0')+'><div'+sty('padding:14px 14px 10px')+'><p'+sty('font:500 12px/1.3 Inter;color:#6B7790')+'>'+o.s+'</p><p'+sty("margin-top:3px;font:500 16px/1.25 'Space Grotesk';letter-spacing:-.2px")+'>'+o.t+'</p></div>'+o.r.map(function(r){return '<div class="fade"'+sty('display:flex;align-items:center;gap:9px;margin:0 10px 7px;padding:8px 9px;border-radius:0;background:#F7F8FB;font:500 12px/1.25 Inter')+'>'+ic(r[0])+'<span>'+r[1]+'</span><span'+sty('margin-left:auto')+'>'+tag(r[3],r[2])+'</span></div>'}).join('')+'<div class="nvy"'+sty('margin:10px;padding:10px;text-align:center;font:500 12px/1.2 Inter')+'>'+o.b+'</div></div>',0,0,show]},
  /* a video call */
  video:function(o){return [card(208,'<div'+sty('position:relative;height:96px;background:linear-gradient(135deg,#1D4CD0,#7FA6FB)')+'><svg viewBox="0 0 208 96"'+sty('position:absolute;inset:0;width:100%;height:100%')+' fill="#BCCFFB"><circle cx="92" cy="42" r="15"/><path d="M62 96c2-22 14-32 30-32s28 10 30 32z"/></svg><span'+sty('position:absolute;right:8px;bottom:8px;width:46px;height:34px;border-radius:0;background:#E9EFFE;overflow:hidden')+'><svg viewBox="0 0 46 34" fill="#7FA6FB"><circle cx="23" cy="14" r="6"/><path d="M11 34c1-9 6-12 12-12s11 3 12 12z"/></svg></span><span'+sty('position:absolute;left:10px;top:10px;font:500 12px/1 Inter;color:#fff')+'>'+o.t+'</span></div>'+o.r.map(row).join('')),0,0,show]},
  /* a day plan: one row per room or person, taken slots filled */
  plan:function(o){return [card(o.w||208,hd(o)+'<div'+sty('padding:6px 12px 8px')+'>'+o.r.map(function(r){return '<div'+sty('display:grid;grid-template-columns:62px 1fr;gap:8px;align-items:center;padding:6px 0;font:500 12px/1.1 Inter')+'><span class="mu">'+r[0]+'</span><span'+sty('display:grid;grid-template-columns:repeat(6,1fr);gap:3px')+'>'+r[1].split('').map(function(c){return '<i class="'+(c=='2'?'fade':'')+'"'+sty('height:16px;border-radius:0;background:'+(c=='0'?'#EEF1F6':c=='2'?'#1D4CD0':'#9DB7FB'))+'></i>'}).join('')+'</span></div>'}).join('')+'</div>'+foot(o.f)),0,0,show]}
 }})();
data.items.forEach(function (d) { X[d.key] = S[d.sample.draw](d.sample.data); });
return X;
  },
};
})();
