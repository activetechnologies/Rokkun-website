document.addEventListener('DOMContentLoaded',function(){var x=document.getElementById('sx');if(!x)return;
 var st=x.querySelector('.sx-st'),ss=[].slice.call(x.querySelectorAll('.sx-s')),ts=[].slice.call(x.querySelectorAll('#sxw i')),lg=document.getElementById('sxl'),f=document.getElementById('sxf'),n=document.getElementById('sxn'),ds=[].slice.call(x.querySelectorAll('.sx-ds i')),k=-1;
 var X=[3,9,14,18,22,27,31,36];
 var LG=[[['p','Past cases, replayed in a test environment']],[['h','Live cases, handled by your team'],['sd','AI answers alongside, to compare']],[['d','AI drafts every case, staff approve it']],[['a','Routine cases, handled end to end'],['x','Exceptions, approved by staff']]];
 function cls(s,i){return 'c-'+(s===0?'p':s===1?'sd':s===2?'d':(X.indexOf(i)>-1?'x':'a'))}
 function set(i){if(i===k)return;k=i;ss.forEach(function(s,j){s.classList.toggle('on',j===i)});ts.forEach(function(t,m){t.className=cls(i,m)});
  lg.innerHTML=LG[i].map(function(q,m){return '<li style="animation-delay:'+(m*80)+'ms"><i class="c-'+q[0]+'"></i>'+q[1]+'</li>'}).join('');
  n.textContent='step '+(i+1);ds.forEach(function(d,j){d.classList.toggle('on',j<=i)})}
 function T(){return parseFloat(getComputedStyle(st).top)||150}
 function prog(){var r=x.getBoundingClientRect(),span=x.offsetHeight-st.offsetHeight;return Math.max(0,Math.min(1,(T()-r.top)/Math.max(1,span)))}
 function up(){var p=prog();f.style.transform='scaleY('+(.08+p*.92)+')';set(Math.min(3,Math.floor(p*4)))}
 window.addEventListener('scroll',function(){requestAnimationFrame(up)},{passive:true});window.addEventListener('resize',up);
 ss.forEach(function(s,j){s.querySelector('.sx-b').addEventListener('click',function(){var span=x.offsetHeight-st.offsetHeight,y=window.scrollY+x.getBoundingClientRect().top-T()+span*(j+.5)/4;window.scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})})});
 up();
});
