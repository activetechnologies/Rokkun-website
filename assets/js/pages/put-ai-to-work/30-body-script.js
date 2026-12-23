(function(){
var SAY={'Integrations':'A request comes in from your systems','Data and ontology':'Its data is checked against one governed model',
'Context and knowledge':'Documents and rules are added as context','Decision layer':'The right technique makes the call',
'Agents and workflows':'An agent acts, or hands over to a person','Applications':'The result shows up where people work',
'Outcome':'Measured against the baseline'};
var ORDER=['Integrations','Data and ontology','Context and knowledge','Decision layer','Agents and workflows','Applications','Outcome'];
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setup(p){var q=function(k){return p.querySelector('[data-k="'+k+'"]')},st=p.querySelector('.ox-st3'),sp=st.querySelector('span'),
 svg=p.querySelector('.ox-w3'),pb=svg.querySelector('.ox-w3b'),pp=svg.querySelector('.ox-w3p'),dot=svg.querySelector('.ox-w3d');
 var SS=p.dataset.say?JSON.parse(p.dataset.say):{};
 var live=ORDER.filter(function(k){var e=q(k);return e&&!e.classList.contains('ox-faint')});
 var gov=q('Govern'),asr=q('Assure'),run=q('Run');function on(e){return e&&!e.classList.contains('ox-faint')}
 var pts=[],L=[0],tot=0,timer=null,raf=0;
 function geo(){var r=p.getBoundingClientRect();pts=live.map(function(k){var b=q(k).getBoundingClientRect();
   if(k==='Outcome'){var a=q('Applications').getBoundingClientRect();return[a.left+a.width/2-r.left,b.top+b.height/2-r.top]}
   return[b.left+b.width/2-r.left,b.top+b.height/2-r.top]});
  var d='';pts.forEach(function(t,i){d+=(i?'L':'M')+t[0].toFixed(1)+' '+t[1].toFixed(1)});pb.setAttribute('d',d);pp.setAttribute('d',d);
  L=[0];tot=0;for(var i=1;i<pts.length;i++){tot+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(tot)}
  pp.style.strokeDasharray=tot+' '+tot;pp.style.strokeDashoffset=tot}
 function at(len){for(var i=1;i<L.length;i++)if(len<=L[i]){var u=(len-L[i-1])/(L[i]-L[i-1]||1);return[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*u,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*u]}return pts[pts.length-1]}
 function hot(e,v){if(e)e.classList.toggle('ox-hot',v)}
 function clear(){p.querySelectorAll('.ox-hot').forEach(function(e){e.classList.remove('ox-hot')})}
 function unwin(){var o=q('Outcome');if(o)o.classList.remove('ox-won')}
 function say(t,idle){sp.style.opacity=0;setTimeout(function(){sp.textContent=t;sp.style.opacity=1},150);st.classList.toggle('ox-idle',!!idle)}
 function end(){var last=live[live.length-1];
  if(SS.end){say(SS.end,true);return}
  say(last==='Outcome'?'Every run governed, traced and tested. Then the next request':(last==='Applications'?'Working in the pilot. Govern and the Outcome layer come at scale':'The foundation is ready for the layers that do the work'),true)}
 function step(i){if(i>=live.length){hot(run,false);end();timer=setTimeout(play,2600);return}
  var k=live[i],e=q(k);clear();hot(e,true);if(on(run))hot(run,true);
  if((k==='Decision layer'||k==='Agents and workflows')&&on(gov))hot(gov,true);
  if((k==='Outcome'||(k==='Applications'&&live.indexOf('Outcome')<0))&&on(asr))hot(asr,true);
  say(SS[k]||SAY[k]);if(k==='Outcome')setTimeout(function(){e.classList.add('ox-won')},350);
  if(i+1<live.length){var a=L[i],b=L[i+1],t0=performance.now(),D=650;timer=setTimeout(function(){
    (function f(n){var u=Math.min(1,(n-t0-0)/D),e2=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,len=a+(b-a)*e2,xy=at(len);
     pp.style.strokeDashoffset=tot-len;dot.setAttribute('cx',xy[0]);dot.setAttribute('cy',xy[1]);dot.style.opacity=1;
     if(u<1)raf=requestAnimationFrame(f);else step(i+1)})(t0=performance.now())},900)}
  else{dot.style.opacity=0;timer=setTimeout(function(){step(i+1)},1100)}}
 function play(){stop();geo();clear();unwin();var xy=pts[0];dot.setAttribute('cx',xy[0]);dot.setAttribute('cy',xy[1]);dot.style.opacity=1;step(0)}
 function stop(){clearTimeout(timer);cancelAnimationFrame(raf);clear();if(pp)pp.style.strokeDashoffset=tot}
 p._play=function(){setTimeout(play,RM?0:1500)};p._stop=stop;
 if(RM){geo();pp.style.strokeDashoffset=0;say('One request runs bottom to top through the layers that are built',true)}
 addEventListener('resize',function(){geo()})}
var P=[].slice.call(document.querySelectorAll('.ox-p3'));P.forEach(setup);
var io=new IntersectionObserver(function(es){es.forEach(function(e){var p=e.target;
 if(e.isIntersecting&&!p.classList.contains('ox-go')){p.classList.add('ox-go');if(!RM)p._play()}
 else if(e.intersectionRatio===0){p.classList.remove('ox-go');p._stop()}})},{threshold:[0,.45]});
P.forEach(function(p){io.observe(p);p.addEventListener('click',function(){p._stop();p.classList.remove('ox-go');void p.offsetWidth;p.classList.add('ox-go');p._play()})})})();
