/* Contact form: one searchable list for the country and the phone code. A panel under the field on larger screens, a sheet from the bottom on phones.
   window.ctPicker({title, codes, items, first, value, from, pick}) opens it. items: {id, name, code}; first: ids shown on top; pick(id) gets the choice.
   Search finds names, short names (UK, UAE), and calling codes. Arrow keys, Enter and Escape work. Words come from src/content/pages/contact.ts. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)},T=JSON.parse($('#ctData').textContent).form.picker;
var box=$('#ctPick'),inp=$('#ctPickI'),list=$('#ctPickL'),none=$('#ctPickN'),small=matchMedia('(max-width:640px)'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var o=null,act=-1,shut=false,rows=[];
function plain(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function el(t,c,x){var e=document.createElement(t);e.className=c;if(x!=null)e.textContent=x;return e}
function head(t){var e=el('li','ct-ph1',t);e.setAttribute('role','presentation');list.appendChild(e)}
function row(c){var e=el('li','ct-pr'),i=rows.length;e.id='ctPick'+i;e.dataset.id=c.id;e.setAttribute('role','option');e.setAttribute('aria-selected',c.id===o.value);
 e.appendChild(el('b','',c.name));if(o.codes)e.appendChild(el('span','','+'+c.code));e.appendChild(el('i',''));
 e.addEventListener('click',function(){done(c.id)});e.addEventListener('pointermove',function(v){if(v.pointerType==='mouse'&&act!==i)mark(i,true)});list.appendChild(e);rows.push(e)}
function mark(i,still){if(rows[act])rows[act].classList.remove('on');act=i;var r=rows[i];if(!r){inp.removeAttribute('aria-activedescendant');return}r.classList.add('on');inp.setAttribute('aria-activedescendant',r.id);if(!still)r.scrollIntoView({block:'nearest'})}
/* 0 is the best match: the start of the name or a short name, then the start of a later word, then anywhere */
function rank(c,q,n){if(n)return c.code===n?0:c.code.indexOf(n)===0?1:9;var a=plain(c.name),s=[c.id.toLowerCase()].concat((T.also[c.id]||'').split('|'));
 if(s.some(function(x){return x===q}))return 0;if(a.indexOf(q)===0)return 1;if(a.indexOf(' '+q)>-1)return 2;if(s.some(function(x){return x&&x.length>2&&x.indexOf(q)===0}))return 2;return q.length>2&&a.indexOf(q)>-1?3:9}
function draw(){var q=plain(inp.value.trim()),n=/^(\+|00)?\d+$/.test(q)?q.replace(/^(\+|00)/,''):'',by={};list.textContent='';rows=[];act=-1;
 if(!q){o.items.forEach(function(c){by[c.id]=c});head(T.first);o.first.forEach(function(id){if(by[id])row(by[id])});head(T.all);o.items.forEach(function(c){if(o.first.indexOf(c.id)<0)row(c)})}
 else o.items.map(function(c,i){return [rank(c,q,n),i,c]}).filter(function(x){return x[0]<9}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).forEach(function(x){row(x[2])});
 list.scrollTop=0;none.textContent=rows.length?'':T.none;list.hidden=!rows.length;
 var s=q?0:rows.findIndex(function(r){return r.dataset.id===o.value});mark(rows.length?Math.max(0,s):-1)}
/* phones: keep the sheet above the keyboard. Larger screens: under the field, or above it when there is no room */
function place(){if(!o)return;var v=window.visualViewport||{height:innerHeight,offsetTop:0};
 if(small.matches){box.style.cssText='height:'+Math.min(v.height-16,640)+'px;bottom:'+Math.max(0,innerHeight-v.height-v.offsetTop)+'px';return}
 var b=o.from.getBoundingClientRect(),w=Math.max(b.width,340),h=Math.min(400,innerHeight-24),y=b.bottom+8;
 if(y+h>innerHeight-8)y=b.top-8-h>72?b.top-8-h:Math.max(8,innerHeight-8-h);
 box.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(Math.max(8,Math.min(b.left,document.documentElement.clientWidth-w-8))+scrollX)+'px;top:'+(y+scrollY)+'px'}
function slide(out){if(RM)return null;var s=small.matches,a=s?{transform:'translateY(100%)'}:{opacity:0,transform:'translateY(-4px)'},z=s?{transform:'none'}:{opacity:1,transform:'none'};
 return box.animate(out?[z,a]:[a,z],{duration:s?(out?300:460):(out?120:200),easing:out?'cubic-bezier(.4,0,.6,1)':'cubic-bezier(.32,.72,0,1)',fill:out?'forwards':'none'})}
function close(then){if(shut||!o)return;shut=true;var a=slide(true);function end(){if(a)a.cancel();var from=o.from;box.close();o.from.setAttribute('aria-expanded','false');o=null;shut=false;document.documentElement.classList.remove('ct-lock');from.focus({preventScroll:true});if(then)then()}
 if(a)a.finished.then(end,end);else end()}
function done(id){var p=o.pick;close(function(){p(id)})}
inp.addEventListener('input',draw);
inp.addEventListener('keydown',function(e){var k=e.key,m=rows.length;if(e.isComposing)return;
 if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();if(m)mark((act+(k==='ArrowDown'?1:m-1))%m)}else if(k==='Enter'){e.preventDefault();if(rows[act])done(rows[act].dataset.id)}});
box.addEventListener('cancel',function(e){e.preventDefault();close()});
box.addEventListener('click',function(e){if(e.target===box)close()});
$('#ctPickX').addEventListener('click',function(){close()});
addEventListener('resize',place);if(window.visualViewport)visualViewport.addEventListener('resize',place);
window.ctPicker=function(p){if(o)return;o=p;$('#ctPickT').textContent=p.title;inp.value='';box.showModal();document.documentElement.classList.toggle('ct-lock',small.matches);place();draw();p.from.setAttribute('aria-expanded','true');slide(false);
 /* on touch screens the keyboard waits until the visitor taps the search box, so the list is seen first */
 (matchMedia('(pointer:coarse)').matches?box:inp).focus({preventScroll:true})};
})();
