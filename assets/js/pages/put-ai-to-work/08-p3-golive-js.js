document.addEventListener('DOMContentLoaded',function(){var x=document.getElementById('sx');if(!x)return;
 var ss=[].slice.call(x.querySelectorAll('.sx-s')),ts=[].slice.call(x.querySelectorAll('#sxw i')),lg=document.getElementById('sxl'),n=document.getElementById('sxn'),ds=[].slice.call(x.querySelectorAll('.sx-ds i')),k=-1;
 var bs=ss.map(function(s){return s.querySelector('.sx-b')}),bd=ss.map(function(s){return s.querySelector('.sx-d>div')});
 var X=[3,9,14,18,22,27,31,36];
 var LG=[[['p','Past cases, replayed in a test environment']],[['h','Live cases, handled by your team'],['sd','AI answers alongside, to compare']],[['d','AI drafts every case, staff approve it']],[['a','Routine cases, handled end to end'],['x','Exceptions, approved by staff']]];
 function cls(s,i){return 'c-'+(s===0?'p':s===1?'sd':s===2?'d':(X.indexOf(i)>-1?'x':'a'))}
 function set(i){if(i===k)return;k=i;ss.forEach(function(s,j){s.classList.toggle('on',j===i);bs[j].setAttribute('aria-expanded',j===i)});ts.forEach(function(t,m){t.className=cls(i,m)});
  lg.innerHTML=LG[i].map(function(q,m){return '<li style="animation-delay:'+(m*80)+'ms"><i class="c-'+q[0]+'"></i>'+q[1]+'</li>'}).join('');
  n.textContent='step '+(i+1);ds.forEach(function(d,j){d.classList.toggle('on',j<=i)})}
 /* every step takes the height of the longest one, so choosing another never moves the page */
 function fit(){x.style.setProperty('--sx',Math.max.apply(0,bd.map(function(d){return d.scrollHeight}))+'px')}
 bs.forEach(function(b,j){b.addEventListener('click',function(){set(j)})});
 set(0);fit();window.addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);
});
