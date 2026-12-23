/* ===== Our story v3 · page behaviour (21 Dec 2026). Reveals, count-ups and footer folding come from ds/rk-about.js. ===== */
(function () {
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const once = (el, fn, th) => { if (!el) return; if (RM) { fn(el); return } const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target) } }), { threshold: th || .25 }); io.observe(el) };

/* the record: year rail fills; why: the chart draws; believe: the statement underline */
once($('.rc-y'), x => x.classList.add('on'), .35);
once($('.aw-ch'), x => x.classList.add('on'), .4);
once($('.os-st'), x => x.classList.add('on'), .6);

/* our story: the chapter in the middle of the screen sets the stack */
const cs = $$('.as-c'), ly = $$('.as-ls li'), now = $('#asNow'), pg = $('#asPg');
const NAMES = cs.map(c => c.querySelector('.ab-lbl').textContent.replace(/^Added /, ''));
let cur = -1;
function setCh(k) { if (k === cur) return; cur = k; cs.forEach((c, i) => c.classList.toggle('act', i === k));
  ly.forEach(l => { const i = +l.dataset.k; l.classList.toggle('on', i <= k); l.classList.toggle('cur', i === k) });
  if (now) now.textContent = NAMES[k]; if (pg) pg.style.width = ((k + 1) / cs.length * 100) + '%' }
if (cs.length) { setCh(0);
  const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) setCh(cs.indexOf(e.target)) }) }, { rootMargin: '-45% 0px -45% 0px' });
  cs.forEach(c => io.observe(c)) }

/* FAQ: the design-system list (white, no right-fit card) */
if (window.RK && RK.faq) RK.faq($('#faqList'), [
 ['Where is Rokkun based?', 'Our engineering studio and headquarters are in Bengaluru, India. Partners in the United Kingdom, Australia and India work close to our clients there.'],
 ['Do you work with startups or with larger companies?', 'Both. Tech startups bring us in for AI and product engineering, remote teams and forward deployment. Growing companies and enterprises work with us on AI transformation, data, cloud and modernising older systems. The standards are the same; where we start is different.'],
 ['Who will work on our project?', 'Senior people lead every engagement. Before the work starts, we tell you who is on each part of it.'],
 ['Who owns the code and the IP?', 'You do. Code and IP are yours under contract, documented and handed over so your own team can run it.'],
 ['Are you certified?', 'Yes. We are ISO 27001:2022 certified for information security and ISO 9001:2015 certified for quality, and we work in line with GDPR, HIPAA, India’s DPDP Act, the UAE Health Data Law, PCI DSS and AML rules.'],
 ['How do we start?', 'With a conversation with one of our specialists about what you are building. We ask the hard questions and tell you honestly where we can help.']
], [null, ['For tech startups', '/tech-startups/ai-engineering'], ['Meet the leadership', '#people'], null, ['See trust and security', '/about/trust-and-security'], ['Discuss your project', '/contact']]);

/* closing band: rows of chain links drift slowly; one row is forged link by link in the brand gradient (every link, since 2008) */
(function (c) { if (!c) return; const x = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1); let W, H, on = false, raf = 0, R = [], last = 0, acc = 0, F = null;
  function seed() { R = []; const gap = W < 700 ? 44 : 56, n = Math.ceil(H / gap) + 1; for (let i = 0; i < n; i++) R.push({ y: (i + .5) * gap, o: (i * 37) % 60, v: (i % 2 ? 1 : -1) * (.006 + .002 * (i % 3)) }); F = null }
  function link(px, py, horiz, a, grad) { const w = horiz ? 26 : 16, h = horiz ? 12 : 8; x.beginPath(); x.ellipse(px, py, w / 2, h / 2, 0, 0, Math.PI * 2); x.lineWidth = horiz ? 1.6 : 1.4;
    if (grad) { const g = x.createLinearGradient(px - w / 2, 0, px + w / 2, 0); g.addColorStop(0, '#F2C894'); g.addColorStop(.5, '#7FD0D8'); g.addColorStop(1, '#386AF8'); x.strokeStyle = g; x.globalAlpha = a } else { x.strokeStyle = 'rgba(23,44,80,' + a + ')'; x.globalAlpha = 1 }
    x.stroke(); x.globalAlpha = 1 }
  function size() { const b = c.getBoundingClientRect(); W = b.width; H = b.height; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); seed(); if (RM || !on) draw() }
  function draw() { x.clearRect(0, 0, W, H); R.forEach(r => { const step = 20, start = -((r.o % step) + step); for (let i = 0; i * step + start < W + step; i++) { const px = start + i * step, horiz = i % 2 === 0, forging = F && F.r === r;
      if (forging && i >= F.k) continue; link(px, r.y, horiz, horiz ? .085 : .06, false); if (forging && F.g[i] > 0) link(px, r.y, horiz, F.g[i], true) } }) }
  function loop(t) { if (!on) return; const dt = Math.min(50, t - last || 16); last = t; acc += dt; R.forEach(r => { if (!(F && F.r === r)) r.o += r.v * dt * 4 });
    if (!F) F = { r: R[Math.floor(Math.random() * R.length)], k: 0, g: [] };
    if (acc > 70) { acc = 0; F.g[F.k] = 1; F.k++; if (F.k > W / 20 + 4) F = null }
    if (F) for (let i = 0; i < F.g.length; i++) if (F.g[i] > 0) F.g[i] = Math.max(0, F.g[i] - dt / 1600);
    draw(); raf = requestAnimationFrame(loop) }
  addEventListener('resize', size); size();
  if (!RM) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { if (!on) { on = true; last = 0; raf = requestAnimationFrame(loop) } } else { on = false; cancelAnimationFrame(raf) } }), { threshold: .2 }).observe(c);
})($('#osC'));
})();
