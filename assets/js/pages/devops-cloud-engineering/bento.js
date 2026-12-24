/* DevOps and cloud engineering · What we build: the eight boxes and their samples, for ds/st-bento.js.
   A box: key, name, sentence, what we build, where AI helps, often built with, link. A sample: [html, width, height, start(el) -> stop]. */
window.rkBento = {
  ai: "Where AI helps",
  ask: ["/contact", "Talk to a cloud specialist"],
  items: [
    ["cloud", "Cloud foundation", "Accounts, networks and environments set up once, in code, the way they should be.", ["Separate accounts for production, staging and development", "Networks, databases and storage defined in Terraform", "Single sign-on and access set per role"], "Drafts Terraform modules and flags risky changes in every plan before it runs.", "Terraform · AWS · Google Cloud · Azure", null],
    ["cicd", "CI/CD and releases", "Every merge tested and shipped, by any engineer, any day of the week.", ["Pipelines that build, test and deploy every merge", "Preview environments for every pull request", "Feature flags, canary releases and one-click rollback"], "Writes pipeline config and summarises what each release changes.", "GitHub Actions · Argo CD · LaunchDarkly", ["/tech-startups/product-and-software-engineering", "Product and software engineering"]],
    ["ctr", "Containers and Kubernetes", "Containers on a managed service, and Kubernetes only when the product needs it.", ["Docker images that build fast and run the same everywhere", "ECS, Cloud Run or managed Kubernetes, sized for your stage", "GitOps, so the cluster always matches the code"], "Drafts Helm charts and explains why a service keeps restarting.", "Docker · ECS · EKS · GKE · Helm", null],
    ["obs", "Monitoring and on-call", "Know about a problem before customers do, and fix it in minutes.", ["Logs, metrics and traces in one place", "Alerts on what users feel, routed to the right person", "Runbooks, uptime targets and status pages"], "Groups related alerts, points to the likely cause and drafts the incident write-up.", "OpenTelemetry · Grafana · Datadog · PagerDuty", null],
    ["gpu", "AI in production", "Models and LLM features that stay fast and affordable as usage grows.", ["Model serving on GPUs that scale with demand", "An LLM gateway with fallbacks, rate limits and cost caps", "Tracing and cost per request for every model call"], "Tunes batch sizes and instance types against real traffic.", "vLLM · LiteLLM · Amazon Bedrock · Langfuse", ["/tech-startups/ai-engineering", "AI engineering"]],
    ["dr", "Backups and disaster recovery", "A bad deploy, a deleted table or a region outage costs you hours, not the business.", ["Automatic, encrypted backups kept in a separate account", "Restores tested on a schedule, with timings recorded", "Agreed limits on how much data and time you can lose, and a failover plan to match"], "Drafts recovery runbooks and checks that every database is covered by a backup.", "AWS Backup · pgBackRest · Terraform", null],
    ["sec", "Security and compliance", "Answers ready when a large customer sends the security questionnaire.", ["Least-privilege access, secrets management and audit logs", "Backups that are restored and tested on a schedule", "Groundwork for SOC 2, ISO 27001, HIPAA and PCI DSS"], "Checks infrastructure code against security rules on every change.", "Vault · Vanta · AWS Security Hub · Trivy", ["/tech-startups/cybersecurity-and-ai-security", "Cybersecurity and AI security"]],
    ["mig", "Migrations", "Move off a hosting platform, a single server or another cloud, with no downtime.", ["A map of what runs today and what depends on what", "Old and new running side by side until traffic moves", "Cloud credits and committed-use discounts put to use"], "Maps the existing setup and drafts the new infrastructure code.", "Terraform · AWS DMS · Cloudflare", null],
  ],
  short: {
    cloud: "Set up once, in code.",
    cicd: "Any engineer, any day.",
    ctr: "Kubernetes only when it pays.",
    obs: "Know before customers do.",
    gpu: "Fast and affordable at scale.",
    dr: "Hours, not the business.",
    sec: "Ready for the questionnaire.",
    mig: "Move with no downtime.",
  },
  samples: function (kit) {
var I = kit.I, RM = kit.RM, ic = kit.ic, tg = kit.tg, cb = kit.cb, loopT = kit.loopT, X = {};
/* DevOps and cloud engineering · What we build: one live sample per box.
   X.key=[html, natural width, natural height, start(el) -> stop]. Helpers from the shared bento engine: ic(), tg(), cb(), loopT(), I, RM.
   Box sizes by position: cloud wide, cicd and ctr square, obs wide, gpu and dr square, sec tall, mig wide. */
function seq(el,gap,every){var f=el.querySelectorAll('.fade');
 if(RM){f.forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){f.forEach(function(x){x.classList.remove('on')});f.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},250+i*gap))})},every)}

/* 1 cloud foundation (wide): accounts on the left, an infrastructure plan on the right */
X.cloud=['<div class="sm" style="position:relative;width:252px;height:176px">'+
 '<svg class="wire" viewBox="0 0 252 176">'+[30,88,146].map(function(y){return '<path d="M108 '+y+' C 114 '+y+', 114 88, 120 88"/><path class="fl" d="M108 '+y+' C 114 '+y+', 114 88, 120 88"/>'}).join('')+'</svg>'+
 [['Production','lock'],['Staging','lock'],['Dev','users']].map(function(s,i){return '<div class="ch" style="position:absolute;left:0;top:'+(14+i*58)+'px;width:108px;height:32px;font-size:12px;padding-right:10px">'+ic(s[1])+s[0]+'</div>'}).join('')+
 '<div class="cd" style="position:absolute;right:0;top:22px;width:132px"><div class="hd" style="padding:10px">Plan<small>main</small></div>'+
 [['network','ok','Add'],['database','ok','Add'],['ci-role','bl','Change']].map(function(r){return '<div class="rw fade" style="padding:7px 10px;font-size:12px"><span class="mu">'+r[0]+'</span><span class="v">'+tg(r[1],r[2])+'</span></div>'}).join('')+
 '</div></div>',252,176,function(el){return seq(el,420,6500)}];

/* 2 CI/CD (square): a merge moves through build, tests, preview and production */
X.cicd=['<div class="sm cd" style="width:208px"><div class="hd">Deploy<small>main</small></div>'+
 ['Build','Tests','Preview','Production'].map(function(s){return '<div class="rw st" style="font-size:12px"><span>'+s+'</span><span class="v"><span class="tg wt" style="background:#F7F8FB;color:#6B7790">Waiting</span></span></div>'}).join('')+
 '</div>',208,170,function(el){var rs=el.querySelectorAll('.st .v');
 function done(i){rs[i].innerHTML=i==3?tg('bl','Live','tick'):tg('ok','Passed','tick')}
 function reset(){rs.forEach(function(r){r.innerHTML='<span class="tg" style="background:#F7F8FB;color:#6B7790">Waiting</span>'})}
 if(RM){rs.forEach(function(r,i){done(i)});return null}
 return loopT(function(T){reset();[0,1,2,3].forEach(function(i){T.push(setTimeout(function(){done(i)},500+i*700))})},6000)}];

/* 3 containers (square): services with replicas; one scales up with traffic */
X.ctr=['<div class="sm cd" style="width:208px"><div class="hd"><span style="display:flex;align-items:center;gap:8px"><span class="pulse"></span>Services</span><small>healthy</small></div>'+
 [['api','3'],['worker','2'],['web','2']].map(function(r,i){return '<div class="rw" style="font-size:12px"><span>'+r[0]+'</span><span class="v mu"><b class="n'+i+'" style="color:#172C50">'+r[1]+'</b> running</span></div>'}).join('')+
 '<div style="padding:8px 12px 12px"><span class="tg bl fade"><svg viewBox="0 0 12 12">'+I.tick+'</svg>api scaled for traffic</span></div></div>',208,176,function(el){var n=el.querySelector('.n0'),f=el.querySelector('.fade');
 if(RM){n.textContent='5';f.classList.add('on');return null}
 return loopT(function(T){n.textContent='3';f.classList.remove('on');T.push(setTimeout(function(){n.textContent='4'},1400));T.push(setTimeout(function(){n.textContent='5';f.classList.add('on')},2200))},6500)}];

/* 4 monitoring and on-call (wide): an alert, its likely cause, the page and the rollback */
X.obs=['<div class="sm cd" style="width:248px"><div class="hd"><span style="display:flex;align-items:center;gap:8px">'+ic('act')+'Checkout latency</span>'+tg('wn','Alert','warn')+'</div>'+
 '<div class="spk" style="display:flex;align-items:flex-end;gap:4px;height:34px;padding:8px 14px 0">'+[8,9,8,10,9,11,10,24,28,26].map(function(h,i){return '<i style="flex:1;height:'+h+'px;background:'+(i>6?'#FFC44D':'#C9D6F5')+'"></i>'}).join('')+'</div>'+
 [['Likely cause','Last release','bl'],['On-call','Paged','bl'],['Fix','Rolled back','ok']].map(function(r){return '<div class="rw fade" style="padding:7px 14px;font-size:12px"><span class="mu">'+r[0]+'</span><span class="v">'+tg(r[2],r[1],r[2]=='ok'?'tick':'act')+'</span></div>'}).join('')+
 '</div>',248,196,function(el){return seq(el,600,7000)}];

/* 5 AI in production (square): an LLM gateway routes requests and holds the budget */
X.gpu=['<div class="sm cd" style="width:208px"><div class="hd">LLM gateway<small>today</small></div><div style="padding:6px 12px 4px">'+
 [['Small model',.78,'78%'],['Large model',.22,'22%']].map(function(r,i){return '<div style="display:grid;grid-template-columns:72px 1fr 30px;align-items:center;gap:8px;padding:6px 0;font:500 12px/1 Inter"><span class="mu">'+r[0]+'</span><span class="bar"><i style="--w:'+r[1]+(i?';background:#143DB2':'')+'"></i></span><span style="text-align:right;font-weight:600">'+r[2]+'</span></div>'}).join('')+
 '</div><div class="rw" style="font-size:12px"><span class="mu">Budget</span><span class="v">'+tg('ok','Within cap')+'</span></div><div class="rw" style="font-size:12px"><span class="mu">GPUs idle</span><span class="v">'+tg('bl','Scaled to zero')+'</span></div></div>',208,178,function(el){
 if(RM){el.classList.add('on-v');return null}return loopT(function(T){el.classList.remove('on-v');T.push(setTimeout(function(){el.classList.add('on-v')},250))},6000)}];

/* 6 backups and disaster recovery (square): a scheduled restore test ticks through */
X.dr=['<div class="sm cd" style="width:208px"><div class="hd">Restore test<small>weekly</small></div>'+
 ['Latest backup found','Restored to staging','Data checked'].map(function(s){return '<div class="rw" style="font-size:12px">'+cb()+'<span>'+s+'</span></div>'}).join('')+
 '<div style="padding:8px 12px 12px"><span class="tg ok fade"><svg viewBox="0 0 12 12">'+I.tick+'</svg>Back online in 18 min</span></div></div>',208,170,function(el){var c=el.querySelectorAll('.cb'),f=el.querySelector('.fade');
 if(RM){c.forEach(function(x){x.classList.add('on')});f.classList.add('on');return null}
 return loopT(function(T){c.forEach(function(x){x.classList.remove('on')});f.classList.remove('on');c.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},500+i*650))});T.push(setTimeout(function(){f.classList.add('on')},500+c.length*650))},6500)}];

/* 7 security and compliance (tall): who can reach production, and what the checks found */
X.sec=['<div class="sm" style="width:218px;height:278px;position:relative">'+
 '<div class="cd" style="position:absolute;left:0;right:0;top:0"><div class="hd">Production access</div>'+
 [['Priya','Admin'],['Sam','Deploy'],['Lee','Read only']].map(function(r){return '<div class="rw fade" style="font-size:12px"><span>'+r[0]+'</span><span class="v mu" style="display:flex;align-items:center;gap:6px">'+r[1]+tg('ok','MFA','lock')+'</span></div>'}).join('')+'</div>'+
 '<div class="cd" style="position:absolute;left:0;right:0;top:178px">'+
 [['Image scan','No critical','ok'],['Secrets','In vault','bl']].map(function(r){return '<div class="rw fade" style="font-size:12px"><span class="mu">'+r[0]+'</span><span class="v">'+tg(r[2],r[1],r[2]=='ok'?'tick':'lock')+'</span></div>'}).join('')+'</div>'+
 '</div>',218,278,function(el){return seq(el,380,7000)}];

/* 8 migrations (wide): traffic moves from the old platform to the new one while checks stay green */
X.mig=['<div class="sm cd" style="width:244px"><div class="hd">Traffic move<small>no downtime</small></div><div style="padding:10px 14px 6px">'+
 '<div style="display:flex;justify-content:space-between;font:500 12px/1 Inter;margin-bottom:8px"><span class="mu">Old platform</span><span><b class="pc">10%</b> <span class="mu">on new</span></span></div>'+
 '<div class="bar" style="height:10px"><i class="mv" style="--w:.1;transform:scaleX(.1);background:#143DB2"></i></div></div>'+
 [['Errors','Same as before'],['Response time','Same as before']].map(function(r){return '<div class="rw" style="font-size:12px"><span class="mu">'+r[0]+'</span><span class="v">'+tg('ok',r[1])+'</span></div>'}).join('')+
 '</div>',244,168,function(el){var p=el.querySelector('.pc'),b=el.querySelector('.mv'),S=[10,25,50,100];
 function set(v){p.textContent=v+'%';b.style.transform='scaleX('+(v/100)+')'}
 if(RM){set(100);return null}
 return loopT(function(T){set(10);S.forEach(function(v,i){T.push(setTimeout(function(){set(v)},700+i*1100))})},6500)}];
return X;
  },
};
