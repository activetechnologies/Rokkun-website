/* Someone wrote to the contact page about a job: put what they wrote into the matcher and run it.
   The text stays in this browser tab (sessionStorage) and is removed as soon as it is read. */
(function(){
'use strict';
var n;try{n=JSON.parse(sessionStorage.getItem('rk-careers-note'));sessionStorage.removeItem('rk-careers-note')}catch(e){}
if(!n||!n.text&&!n.file)return;
var ta=document.getElementById('crTa'),go=document.getElementById('crGo'),box=document.getElementById('match');if(!ta||!go||!box)return;
ta.value=n.text||'';go.click();
addEventListener('load',function(){setTimeout(function(){box.scrollIntoView({block:'center',behavior:'instant'})},60)});
})();
