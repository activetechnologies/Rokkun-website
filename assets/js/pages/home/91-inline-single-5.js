(function(){
  var cards=document.querySelectorAll('.of-card');
  cards.forEach(function(c){c.addEventListener('click',function(){
    c.setAttribute('aria-expanded', c.getAttribute('aria-expanded')==='true'?'false':'true');
  });});
  var num=document.querySelector('.of-num[data-count]'), done=false;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting && !done){done=true;
      var end=5,v=0,t=setInterval(function(){v+=1;num.textContent=v;if(v>=end)clearInterval(t);},160);
    }});},{threshold:0.5});
  if(num) io.observe(num.closest('.of-card'));
})();
