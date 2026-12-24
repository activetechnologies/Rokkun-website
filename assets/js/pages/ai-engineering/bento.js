/* AI engineering · What we build: the eight boxes and their samples, for ds/st-bento.js.
   A box: key, name, sentence, what we build, where AI helps, often built with, link. A sample: [html, width, height, start(el) -> stop]. */
window.rkBento = {
  ai: "When to use it",
  ask: ["/contact", "Discuss your project"],
  items: [
    ["agent", "Agents and agentic AI", "Agents that plan, use your tools and hand off to a person at set points.", ["Workflows over your own APIs and MCP", "Tight permissions for every tool", "Approval steps and a log of every action"], "The job spans several steps or systems, and each step can be checked.", "LangGraph · MCP · Temporal", null],
    ["rag", "Knowledge search and RAG", "Answers from your customers’ own documents, each with its source.", ["Search with each user’s permissions applied", "Clickable sources, and an honest “not found”", "An index that stays current as files change"], "Answers must trace back to a source, and the sources keep changing.", "LlamaIndex · pgvector · Pinecone", null],
    ["doc", "Vision and document AI", "Fields, tables and defects read from scans, photos and video.", ["Data pulled from invoices, forms and statements", "Detection and inspection on images and video", "A confidence score on every result, with unsure ones flagged"], "People retype documents today, or the signal is visual.", "Azure Document Intelligence · Tesseract · Ultralytics YOLO", null],
    ["pred", "Predictions and recommendations", "Forecasts, risk scores and rankings learned from your own history.", ["Demand, churn, credit and fraud models", "Recommendations, search ranking and personalisation", "A/B tests that measure the lift", "Pipelines that retrain models and watch for drift"], "You have history with outcomes, or a catalogue with enough clicks and purchases to learn from.", "XGBoost · PyTorch · scikit-learn", ["/tech-startups/data-engineering", "Prepare the data first"]],
    ["voice", "Voice and chat", "Assistants that reply fast, handle interruptions and know when to hand off.", ["Chat and voice agents inside your product", "A time budget for every reply", "Tests on real accents and background noise"], "Calls or chats follow patterns, and reply speed matters.", "Whisper · Deepgram · ElevenLabs", null],
    ["small", "Fine-tuned and small models", "A model of your own for one narrow job, at a lower cost.", ["Fine-tuning and distillation on your examples", "Learning from user feedback", "Each task sent to the cheapest model that passes"], "Volume is high, the task is narrow and the API bill is eating your margin.", "Hugging Face · vLLM", null],
    ["rules", "AI with fixed rules", "The model reads messy input. Plain code and your rules make the decision.", ["Your business rules written down as code", "Every model result checked against them", "The same answer for the same case, every time"], "Pricing, eligibility, compliance or calculations, where a changing answer is not acceptable.", "Python · TypeScript · Temporal", null],
    ["ops", "Evaluation and MLOps", "Test sets, tracing, guardrails and LLMOps for every model we ship.", ["A release bar agreed with you, and an owner for it", "Model graders, tracing and guardrails", "Drift, speed and cost watched after launch", "Every new failure added to the tests"], "Always. It is what makes the other seven safe to ship.", "MLflow · Langfuse · OpenTelemetry", ["/tech-startups/qa-engineering", "See QA engineering"]],
  ],
  short: {
    agent: "AI that acts, with sign-off.",
    rag: "Answers with their source.",
    doc: "No more retyping documents.",
    pred: "Good guesses, measured.",
    voice: "Quick, natural replies.",
    small: "Same quality, lower cost.",
    rules: "The same answer every time.",
    ops: "Keeps working after launch.",
  },
  samples: function (kit) {
var I = kit.I, RM = kit.RM, ic = kit.ic, tg = kit.tg, cb = kit.cb, loopT = kit.loopT, X = {};
/* AI engineering · What we build: one live sample per box, keyed like the items above.
   X.key=[html, natural width, natural height, start(el) -> stop]. Helpers from the bento engine: ic(), tg(), cb(), loopT(), I, RM. */
function show(f){f.forEach(function(x){x.classList.add('on')})}
function hide(f){f.forEach(function(x){x.classList.remove('on')})}
/* parts marked .fade appear one after the other, then the sample starts again */
function steps(el,gap,every){var f=[].slice.call(el.querySelectorAll('.fade'));if(RM){show(f);return null}
 return loopT(function(T){hide(f);f.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},250+i*gap))})},every)}

X.agent=['<div class="sm cd" style="width:248px"><div class="hd"><span style="display:flex;align-items:center;gap:8px">'+ic('spark')+'Order agent</span><small>Run 1,204</small></div>'+
 [['mail','Read the email'],['db','Check stock'],['doc','Draft the reply']].map(function(r){return '<div class="rw" style="font-size:12px;padding:7px 12px">'+ic(r[0])+'<span>'+r[1]+'</span><span class="v cb"><svg viewBox="0 0 12 12">'+I.tick+'</svg></span></div>'}).join('')+
 '<div style="padding:8px 10px 10px"><div class="nvy" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;font:500 12px/1.3 Inter"><span>Large order</span><span class="ap" style="color:#FFDC94">Waiting for you</span></div></div></div>',248,204,function(el){
 var c=el.querySelectorAll('.cb'),a=el.querySelector('.ap');
 function ap(on){a.textContent=on?'Approved':'Waiting for you';a.style.color=on?'#C9D9FF':'#FFDC94'}
 if(RM){show([].slice.call(c));return null}
 return loopT(function(T){hide([].slice.call(c));ap(false);[].forEach.call(c,function(x,i){T.push(setTimeout(function(){x.classList.add('on')},500+i*700))});T.push(setTimeout(function(){ap(true)},4200))},6500)}];

X.rag=['<div class="sm cd" style="width:208px"><div class="hd" style="justify-content:flex-start;gap:8px;font-weight:500;font-size:12px">'+ic('search')+'Can I sublet my flat?</div>'+
 '<div style="padding:10px 12px 12px"><p class="fade" style="font:500 13px/1.45 Inter">Yes, with written consent from the owner.</p>'+
 '<div class="fade" style="display:flex;gap:6px;margin-top:10px">'+tg('bl','Lease, page 4','tick')+'</div>'+
 '<div class="fade" style="display:flex;align-items:center;gap:6px;margin-top:10px;font:500 12px/1.3 Inter"><span class="mu">Only files this tenant can see</span></div></div></div>',208,152,function(el){return steps(el,600,6000)}];

X.doc=['<div class="sm cd" style="width:208px;overflow:hidden"><div class="hd">Invoice<small>scan.pdf</small></div>'+
 [['Supplier','Nova Foods',1],['Total','$2,480.00',1],['Due date','18 Mar',0]].map(function(r){return '<div class="rw fade" style="font-size:12px;padding:9px 12px;gap:6px"><span class="mu">'+r[0]+'</span><span class="v" style="display:flex;align-items:center;gap:6px">'+r[1]+(r[2]?'<span class="cb on"><svg viewBox="0 0 12 12">'+I.tick+'</svg></span>':tg('wn','Check','warn'))+'</span></div>'}).join('')+'</div>',208,146,function(el){return steps(el,550,5600)}];

X.pred=['<div class="sm cd" style="width:248px"><div class="hd">Demand, 7 days'+tg('ok','Within range')+'</div><div style="padding:10px 12px 12px">'+
 '<svg viewBox="0 0 224 96" style="display:block;width:224px;height:96px;overflow:visible"><path d="M0 24H224M0 60H224" stroke="rgba(23,44,80,.08)"/><path d="M124 46C148 34 172 30 224 8V46C184 58 156 58 124 46Z" fill="#EAF0FF"/>'+
 '<path d="M0 74C18 70 30 56 48 60S78 74 94 56s18-14 30-10" fill="none" stroke="#143DB2" stroke-width="2" stroke-linecap="round"/>'+
 '<path class="fc" pathLength="1" d="M124 46C150 48 176 40 224 26" fill="none" stroke="#386AF8" stroke-width="2" stroke-linecap="round" style="stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1)"/><circle cx="124" cy="46" r="3.5" fill="#fff" stroke="#143DB2" stroke-width="2"/></svg>'+
 '<div style="display:flex;justify-content:space-between;margin-top:8px;font:500 12px/1 Inter"><span class="mu">Past sales</span><span style="color:#143DB2">Forecast</span></div></div></div>',248,176,function(el){
 var p=el.querySelector('.fc');if(RM){p.style.strokeDashoffset=0;return null}
 return loopT(function(T){p.style.transition='none';p.style.strokeDashoffset=1;p.getBoundingClientRect();p.style.transition='';p.style.transition='stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1)';T.push(setTimeout(function(){p.style.strokeDashoffset=0},400))},5600)}];

X.voice=['<div class="sm" style="width:208px"><div class="nvy" style="display:flex;align-items:center;gap:10px;padding:11px 12px"><span class="wv" style="display:flex;align-items:center;gap:3px;height:22px;flex:1">'+
 [8,16,11,20,13,18,9,15,20,10,16,8].map(function(h){return '<i style="width:3px;height:'+h+'px;background:#C9D9FF;transition:height .3s cubic-bezier(.22,1,.36,1)"></i>'}).join('')+'</span><span style="font:500 12px/1 Inter;color:#C9D3E6">0:14</span></div>'+
 '<div class="cd fade" style="margin-top:8px;padding:10px 12px;font:500 12px/1.45 Inter">Can we move it to Friday?</div>'+
 '<div class="cd fade" style="margin-top:8px;padding:10px 12px;font:500 12px/1.45 Inter;display:flex;align-items:center;justify-content:space-between;gap:8px">Friday, 10:30'+tg('ok','Booked')+'</div></div>',208,150,function(el){
 var b=el.querySelectorAll('.wv i'),stop=steps(el,1300,6200);if(RM)return null;
 var T=setInterval(function(){[].forEach.call(b,function(x){x.style.height=(6+Math.random()*16).toFixed(0)+'px'})},300);return function(){clearInterval(T);stop()}}];

X.small=['<div class="sm cd" style="width:208px"><div class="hd">Ticket tagging<small>per 1,000</small></div><div style="padding:8px 12px 12px">'+
 [['Large model','$4.10',1,''],['Yours, tuned','$0.30',.08,';background:#143DB2']].map(function(r){return '<div style="padding:5px 0 7px;font:500 12px/1 Inter"><div style="display:flex;justify-content:space-between;margin-bottom:7px"><span class="mu">'+r[0]+'</span><b style="font-weight:600">'+r[1]+'</b></div><div class="bar"><i style="--w:'+r[2]+r[3]+'"></i></div></div>'}).join('')+
 '<div style="margin-top:4px">'+tg('ok','Same test score')+'</div></div></div>',208,152,function(el){
 if(RM){el.classList.add('on-v');return null}return loopT(function(T){el.classList.remove('on-v');T.push(setTimeout(function(){el.classList.add('on-v')},250))},6000)}];

X.rules=['<div class="sm" style="width:218px"><div class="cd" style="padding:12px;font:500 12px/1.5 Inter"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font-weight:600;font-size:13px">'+ic('spark')+'AI reads the claim</div><span class="mu">Water damage, kitchen, reported in 2 days</span></div>'+
 '<div style="width:1.5px;height:14px;margin:0 auto;background:#C9D3E6"></div>'+
 '<div class="cd"><div class="hd">'+'<span style="display:flex;align-items:center;gap:8px">'+ic('lock')+'Your rules decide</span></div>'+
 ['Policy is active','Reported in 30 days','Below the limit'].map(function(r){return '<div class="rw" style="font-size:12px;padding:8px 12px"><span>'+r+'</span><span class="v cb"><svg viewBox="0 0 12 12">'+I.tick+'</svg></span></div>'}).join('')+'</div>'+
 '<div class="nvy fade" style="margin-top:10px;padding:10px 12px;font:500 12px/1.3 Inter;display:flex;justify-content:space-between"><span>Pay the claim</span><span style="color:#C9D9FF">Same every time</span></div></div>',218,278,function(el){
 var c=[].slice.call(el.querySelectorAll('.cb')),f=el.querySelector('.fade');if(RM){show(c);f.classList.add('on');return null}
 return loopT(function(T){hide(c);f.classList.remove('on');c.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},600+i*550))});T.push(setTimeout(function(){f.classList.add('on')},2500))},6500)}];

X.ops=['<div class="sm cd" style="width:248px"><div class="hd">Release check<small>v14</small></div>'+
 [['Answer quality','96%','bar 95%'],['Speed','1.2 s','bar 2 s'],['Cost per answer','$0.004','bar $0.01']].map(function(r){return '<div class="rw fade" style="font-size:12px;padding:8px 12px;gap:8px"><span class="mu">'+r[0]+'</span><span class="v" style="display:flex;align-items:center;gap:8px"><b style="font-weight:600">'+r[1]+'</b><span class="cb on"><svg viewBox="0 0 12 12">'+I.tick+'</svg></span></span></div>'}).join('')+
 '<div class="fade" style="padding:9px 12px 11px">'+tg('ok','Safe to release')+'</div></div>',248,186,function(el){return steps(el,500,6200)}];
return X;
  },
};
