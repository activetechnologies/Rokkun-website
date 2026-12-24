/* QA engineering · What we build: the eight boxes and their samples, for ds/st-bento.js.
   A box: key, name, sentence, what we build, where AI helps, often built with, link. A sample: [html, width, height, start(el) -> stop]. */
window.rkBento = {
  ai: "Where AI helps",
  ask: ["/contact", "Talk to a QA specialist"],
  items: [
    ["e2e", "User journey tests", "The flows that make you money, tested on every change.", ["Tests for sign-up, payments and your core journeys", "Test data that sets itself up and cleans up after", "Parallel runs that finish in minutes", "A video and trace for every failure"], "Drafts tests from user stories and recorded sessions. An engineer reviews each one before it merges.", "Playwright · Cypress · Covlant", ["#covlant", "See end-to-end testing with Covlant"]],
    ["api", "API and contract tests", "A breaking change is caught before the app ships.", ["Tests for every endpoint your apps depend on", "Contracts between services and the mobile app", "Schemas checked on every pull request"], "Generates edge cases from your API schema, including the odd inputs people forget.", "Postman · Pact · REST Assured", null],
    ["unit", "Unit and integration tests", "Fast feedback where the logic lives.", ["Tests for pricing, permissions and other core rules", "Integration tests on real databases in containers", "Coverage aimed at risk, not a target number"], "Writes first drafts for untested code paths, so engineers spend time on the hard cases.", "Jest · pytest · Testcontainers", null],
    ["mobile", "Mobile and cross-browser", "Works on the phones and browsers your users really have.", ["Automated runs on a real-device cloud", "The OS versions and browsers in your analytics", "Checks on every app store build", "Exploratory testing on real devices"], "Compares screens across devices and flags only the differences that matter.", "Appium · Maestro · BrowserStack", null],
    ["perf", "Performance and load", "Ready for the launch, the campaign and the big customer.", ["Load tests on your busiest journeys", "Speed limits checked in CI", "A report on where it breaks, and why"], "Reads traces and points to the slow query or call behind a failed test.", "k6 · Locust · Grafana", ["/tech-startups/devops-and-cloud-engineering", "DevOps and cloud engineering"]],
    ["a11y", "Accessibility", "Usable by everyone, and ready when a buyer asks.", ["Automated checks against WCAG 2.2", "Screen reader and keyboard testing by hand", "A fix list designers and developers can act on"], "Groups issues by component, so one fix clears many pages.", "axe-core · Lighthouse · NVDA", null],
    ["ai", "AI feature evaluation", "Know your AI still works after every change.", ["Evaluation sets built from real user questions", "Scoring in CI for accuracy and made-up answers", "Checks when a prompt, model or data source changes", "Monitoring of live answers in production"], "Scores thousands of answers in minutes. Engineers set the bar and review every miss.", "Promptfoo · DeepEval · Langfuse", ["/tech-startups/ai-engineering", "AI engineering"]],
    ["gates", "Release gates and reporting", "One clear answer to “is it safe to release?”", ["Tests picked by what changed, on every pull request", "Release gates agreed with your team", "Flaky tests tracked, fixed or removed", "A quality dashboard a founder can read"], "Groups failures and drafts the bug report, with steps to reproduce.", "GitHub Actions · Allure · Covlant", ["#covlant", "See end-to-end testing with Covlant"]],
  ],
  short: {
    e2e: "Tested on every change.",
    api: "Breaking changes caught.",
    unit: "Fast feedback on core rules.",
    mobile: "Real phones and browsers.",
    perf: "Ready for the spike.",
    a11y: "Usable by everyone.",
    ai: "Scored on every change.",
    gates: "Safe to release, or not.",
  },
  samples: function (kit) {
var I = kit.I, RM = kit.RM, ic = kit.ic, tg = kit.tg, cb = kit.cb, loopT = kit.loopT, X = {};
/* QA engineering · What we build: one live sample per box.
   X.key=[html, natural width, natural height, start(el) -> stop]. Helpers from the shared bento engine: ic(), tg(), cb(), loopT(), I, RM.
   Box sizes by position: e2e wide, api and unit square, mobile wide, perf and a11y square, ai tall, gates wide. */
function seq(el,gap,every){var f=el.querySelectorAll('.fade');
 if(RM){f.forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){f.forEach(function(x){x.classList.remove('on')});f.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},250+i*gap))})},every)}
function ticks(el,gap,every){var c=el.querySelectorAll('.cb'),f=el.querySelectorAll('.fade');
 if(RM){c.forEach(function(x){x.classList.add('on')});f.forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){c.forEach(function(x){x.classList.remove('on')});f.forEach(function(x){x.classList.remove('on')});
  c.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},450+i*gap))});f.forEach(function(x){T.push(setTimeout(function(){x.classList.add('on')},450+c.length*gap))})},every)}

/* 1 user journey tests (end to end) (wide): a checkout journey, step by step, with the run time */
X.e2e=['<div class="sm cd" style="width:252px"><div class="hd"><span style="display:flex;align-items:center;gap:8px">'+ic('win')+'Checkout journey</span><small>Chrome</small></div>'+
 ['Open the product page','Add to cart','Apply a discount code','Pay with a test card'].map(function(s){return '<div class="rw" style="padding:7px 14px;font-size:12px">'+cb()+'<span>'+s+'</span></div>'}).join('')+
 '<div style="padding:8px 14px 12px"><span class="tg ok fade"><svg viewBox="0 0 12 12">'+I.tick+'</svg>Passed in 41 s</span></div></div>',252,196,function(el){return ticks(el,550,6500)}];

/* 2 API and contract tests (square): endpoints and their contract checks */
X.api=['<div class="sm cd" style="width:208px"><div class="hd">Contracts<small>v2</small></div>'+
 [['GET /bookings','ok','Match'],['POST /payments','ok','Match'],['GET /prices','wn','Changed']].map(function(r){return '<div class="rw fade" style="font-size:12px"><span class="mu">'+r[0]+'</span><span class="v">'+tg(r[1],r[2],r[1]=='wn'?'warn':'tick')+'</span></div>'}).join('')+
 '<div style="padding:8px 12px 12px;font:500 12px/1.4 Inter;color:#56627A" class="fade">Mobile app would break. Blocked.</div></div>',208,174,function(el){return seq(el,500,6500)}];

/* 3 unit and integration tests (square): suites with counts going green */
X.unit=['<div class="sm cd" style="width:208px"><div class="hd">Unit and integration<small>PR</small></div><div style="padding:8px 12px 4px">'+
 [['Pricing',.96],['Permissions',.9],['Bookings',.82]].map(function(r){return '<div style="display:grid;grid-template-columns:76px 1fr;align-items:center;gap:8px;padding:6px 0;font:500 12px/1 Inter"><span class="mu">'+r[0]+'</span><span class="bar"><i style="--w:'+r[1]+'"></i></span></div>'}).join('')+
 '</div><div class="rw" style="font-size:12px;border-bottom:0"><span class="mu">312 tests</span><span class="v">'+tg('ok','Passed')+'</span></div></div>',208,160,function(el){
 if(RM){el.classList.add('on-v');return null}return loopT(function(T){el.classList.remove('on-v');T.push(setTimeout(function(){el.classList.add('on-v')},250))},6000)}];

/* 4 mobile and cross-browser (wide): a device matrix filling in */
X.mobile=['<div class="sm cd" style="width:248px"><div class="hd"><span style="display:flex;align-items:center;gap:8px">'+ic('card')+'Login journey</span><small>real devices</small></div>'+
 [['iPhone 16 · iOS 26','ok','Passed'],['Pixel 9 · Android 16','ok','Passed'],['Galaxy A15 · Android 14','ok','Passed'],['Safari · macOS','ok','Passed']].map(function(r){return '<div class="rw fade" style="padding:7px 14px;font-size:12px"><span class="mu">'+r[0]+'</span><span class="v">'+tg(r[1],r[2])+'</span></div>'}).join('')+
 '</div>',248,182,function(el){return seq(el,450,6500)}];

/* 5 performance and load (square): users ramping up against a response-time limit */
X.perf=['<div class="sm cd" style="width:208px"><div class="hd">Load test<small>staging</small></div>'+
 '<div style="display:flex;align-items:flex-end;gap:4px;height:58px;padding:10px 14px 0;position:relative">'+[10,14,18,22,26,30,34,38,42,46].map(function(h,i){return '<i class="fade" style="flex:1;height:'+h+'px;background:#C9D6F5"></i>'}).join('')+
 '<span style="position:absolute;left:14px;right:14px;top:10px;border-top:1.5px dashed #FFC44D"></span></div>'+
 '<div class="rw" style="font-size:12px"><span class="mu">2,000 users</span><span class="v" style="font-weight:600">p95 · 420 ms</span></div>'+
 '<div style="padding:8px 12px 12px"><span class="tg ok">'+'<svg viewBox="0 0 12 12">'+I.tick+'</svg>Under the limit</span></div></div>',208,170,function(el){return seq(el,160,6000)}];

/* 6 accessibility (square): checks on one screen */
X.a11y=['<div class="sm cd" style="width:208px"><div class="hd">Payment screen<small>WCAG 2.2</small></div>'+
 ['Colour contrast','Labels on fields','Keyboard order','Screen reader'].map(function(s){return '<div class="rw" style="font-size:12px;padding:7px 12px">'+cb()+'<span>'+s+'</span></div>'}).join('')+
 '</div>',208,176,function(el){return ticks(el,500,6000)}];

/* 7 AI feature evaluation (tall): an evaluation run with a score per check */
X.ai=['<div class="sm cd" style="width:218px"><div class="hd"><span style="display:flex;align-items:center;gap:8px">'+ic('spark')+'Eval run</span><small>prompt v4</small></div>'+
 '<div style="padding:12px 14px 6px;font:500 12px/1.3 Inter;color:#56627A">240 real questions</div><div style="padding:0 14px 6px">'+
 [['Correct',.94,'94%'],['From your docs',.97,'97%'],['Made up',.02,'2%']].map(function(r,i){return '<div style="padding:6px 0;font:500 12px/1 Inter"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><span class="mu">'+r[0]+'</span><b>'+r[2]+'</b></div><span class="bar"><i style="--w:'+r[1]+(i==2?';background:#FFC44D':'')+'"></i></span></div>'}).join('')+
 '</div><div class="rw fade" style="font-size:12px"><span class="mu">vs prompt v3</span><span class="v">'+tg('ok','Better')+'</span></div>'+
 '<div class="rw fade" style="font-size:12px;border-bottom:0"><span class="mu">Release gate</span><span class="v">'+tg('bl','Open','tick')+'</span></div></div>',218,262,function(el){
 if(RM){el.classList.add('on-v');el.querySelectorAll('.fade').forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){el.classList.remove('on-v');el.querySelectorAll('.fade').forEach(function(x){x.classList.remove('on')});T.push(setTimeout(function(){el.classList.add('on-v')},250));
  el.querySelectorAll('.fade').forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},1400+i*500))})},7000)}];

/* 8 release gates and reporting (wide): the gates a release has to pass */
X.gates=['<div class="sm cd" style="width:252px"><div class="hd"><span style="display:flex;align-items:center;gap:8px">'+ic('lock')+'Release 2.14</span><small>gates</small></div>'+
 [['This change','38 tests'],['Flaky tests','0 open'],['Load and accessibility','Passed']].map(function(r){return '<div class="rw" style="padding:7px 14px;font-size:12px">'+cb()+'<span>'+r[0]+'</span><span class="v mu">'+r[1]+'</span></div>'}).join('')+
 '<div style="padding:8px 14px 12px"><span class="tg bl fade"><svg viewBox="0 0 12 12">'+I.tick+'</svg>Safe to release</span></div></div>',252,170,function(el){return ticks(el,600,6500)}];
return X;
  },
};
