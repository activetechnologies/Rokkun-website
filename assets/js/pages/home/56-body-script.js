(function(){
 var root=document.documentElement, btn=document.querySelector('.mm-btn'), mm=document.getElementById('mm'); if(!btn||!mm)return;
 function set(open){
  root.classList.toggle('mm-open',open); root.classList.toggle('mm-lock',open);
  btn.setAttribute('aria-expanded',open?'true':'false'); btn.setAttribute('aria-label',open?'Close menu':'Open menu');
  if(open){mm.hidden=false; var f=mm.querySelector('a'); setTimeout(function(){f&&f.focus({preventScroll:true});},60);}
  else{setTimeout(function(){if(!root.classList.contains('mm-open'))mm.hidden=true;},320);}
 }
 btn.addEventListener('click',function(){set(!root.classList.contains('mm-open'));});
 mm.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('mm-open')){set(false);btn.focus();}});
 window.addEventListener('resize',function(){if(innerWidth>1023&&root.classList.contains('mm-open'))set(false);});
})();
