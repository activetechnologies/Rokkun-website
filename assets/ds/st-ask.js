/* The enquiry form with our AI (components/shared/AskForm.tsx): in a guide, in the next step of a service page, or in a drawer on phones.
   Continue has /api/enquiry/read (Claude, on our server) sum the message up and ask one question back; when that is not available the visitor sees
   their own words and goes on. Send posts to /api/enquiry, as the contact form does. Words: src/content/pages/guides.ts and src/content/site/ask.ts. */
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const TEL = document.currentScript.dataset.tel;
  const touch = matchMedia('(pointer:coarse)').matches; /* a phone opens no keyboard for a field that nobody tapped: the next step is shown whole, and no field looks chosen */

/* `roll`: the part of a drawer that scrolls. In the page there is none. Returns `again`, which makes a sent form ready for another message, and `send`, which brings the result of a calculator along */
function form(box, roll) {
  const W = JSON.parse(box.dataset.words), $ = q => box.querySelector(q), fill = (t, o) => t.replace(/\{(\w+)\}/g, (m, k) => o[k]);
  const s1 = $('[data-step="1"]'), s2 = $('[data-step="2"]'), s3 = $('[data-step="3"]'), msg = $('#gdMsg'), chip = $('[data-numbers]'), err1 = $('#gdErr1'), err2 = $('#gdErr2');
  const tel = $('#gdTel');
  const ask = $('[data-e=ask]'), sum = $('[data-e=summary]'), ans = $('#gdAns'), taps = $('.gd-ans');
  let numbers = '', ai = {}, busy = false, phone = null;

  /* the code of the visitor's own country stands before the phone number (ds/st-tel.js). It is loaded when someone starts the form */
  const country = () => {
    if (box.dataset.tel) return;
    box.dataset.tel = 'on';
    const s = document.createElement('script'); s.src = TEL;
    s.onload = () => {
      let own = false; phone = rkTel.field({ id: 'gd', input: tel, changed: () => { own = true; } });
      phone.home = () => { own = false; rkTel.find(id => { if (!own && !tel.value.trim()) phone.set(id); }); }; phone.home();
    };
    document.head.append(s);
  };
  box.addEventListener('focusin', country);

  const post = async (url, body, ms) => {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(ms) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error('refused'), { status: r.status, code: j.error });
    return j;
  };
  const wait = (form, text) => {
    const b = form.querySelector('.btn'), l = b.querySelector('.btn-lb'), old = l.textContent;
    l.textContent = text; b.setAttribute('aria-disabled', 'true'); busy = true;
    return () => { l.textContent = old; b.removeAttribute('aria-disabled'); busy = false; };
  };
  const show = s => {
    for (const x of [s1, s2, s3]) x.hidden = x !== s;
    if (!calm) s.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });
    if (roll) { roll.scrollTop = 0; return; }
    const top = box.getBoundingClientRect().top;
    if (top < 64 && s !== s1) scrollTo({ top: scrollY + box.querySelector('.gd-enq-f').getBoundingClientRect().top - 104, behavior: calm ? 'auto' : 'smooth' });
  };
  const flag = (i, bad) => { if (bad) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); };
  /* what was typed stays in this tab until it is sent: a reload or a look at another page loses nothing */
  const KEY = 'rk-ask', kept = { message: msg, name: $('#gdName'), email: $('#gdMail'), phone: $('#gdTel') };
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries(Object.entries(kept).map(([k, i]) => [k, i.value])))); } catch { /* no storage: nothing is kept */ } };
  const forget = () => { try { sessionStorage.removeItem(KEY); } catch { /* the same */ } };
  try { const old = JSON.parse(sessionStorage.getItem(KEY) || '{}'); for (const k in kept) if (old[k] && !kept[k].value) kept[k].value = old[k]; } catch { /* the same */ }
  for (const k in kept) kept[k].addEventListener('input', keep);
  const whole = () => [msg.value.trim(), numbers].filter(Boolean).join('\n\n');

  /* the button of the calculator or the check brings its result along; the visitor can take them out again */
  const carry = (t, name = '') => { numbers = t; chip.hidden = !t; chip.firstElementChild.textContent = name; chip.firstElementChild.title = t; };
  chip.querySelector('button').addEventListener('click', () => { carry(''); msg.focus(); });
  const send = a => { carry(a.closest('#gdCalc,#gdCheck')?.gdNumbers?.() ?? '', a.dataset.sendNumbers); err1.textContent = ''; show(s1); };

  s1.addEventListener('submit', async e => {
    e.preventDefault(); if (busy) return;
    const t = whole();
    if (t.length < 12) { err1.textContent = W.tooShort; msg.focus(); return; }
    country(); err1.textContent = ''; if (touch) msg.blur(); /* the keyboard makes room for the next step */
    const done = wait(s1, W.reading);
    try { ai = await post('/api/enquiry/read', { message: t }, 9000); } catch { ai = {}; }
    done();
    if (ai.kind === 'job') { err1.textContent = W.job + ' '; const a = document.createElement('a'); a.href = W.careers; a.textContent = W.jobLink; err1.append(a); return; }
    const l = $('.gd-read .gd-l'); l.textContent = ai.summary ? l.dataset.ai : l.dataset.own;
    sum.textContent = ai.summary || t;
    ask.hidden = !ai.question; ask.querySelector('label').textContent = ai.question || ''; ans.value = ''; taps.textContent = '';
    (ai.question && ai.answers || []).forEach(x => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = x; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => { ans.value = ans.value === x ? '' : x; mark(); }); taps.append(b);
    });
    err2.textContent = ''; show(s2); (touch ? s2 : taps.firstElementChild || $('#gdName')).focus({ preventScroll: true });
  });
  const mark = () => { for (const b of taps.children) b.setAttribute('aria-pressed', String(b.textContent === ans.value)); };
  ans.addEventListener('input', mark);
  $('.gd-back').addEventListener('click', () => { show(s1); msg.focus({ preventScroll: true }); });

  s2.addEventListener('submit', async e => {
    e.preventDefault(); if (busy) return;
    const name = $('#gdName'), mail = $('#gdMail'), who = { name: name.value.trim().split(/\s+/)[0], email: mail.value.trim() };
    const noName = !who.name, noMail = !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(who.email);
    flag(name, noName); flag(mail, noMail);
    if (noName || noMail) { err2.textContent = noName ? W.missing.name : W.missing.email; (noName ? name : mail).focus(); return; }
    const wrong = phone ? phone.problem() : ''; flag(tel, wrong);
    if (wrong) { err2.textContent = wrong; tel.focus(); return; }
    err2.textContent = '';
    const done = wait(s2, W.sending);
    try {
      const r = await post('/api/enquiry', {
        message: `${whole()}\n\n${W.from}`, name: name.value.trim(), email: who.email, phone: phone ? phone.value() : tel.value.trim(), need: ai.need || box.dataset.need,
        industry: ai.industry || '', timing: ai.timing || '', question: ai.question || '', answer: ai.question ? ans.value.trim() : '', website: s2.elements.website.value, visit: window.rkVisit ? window.rkVisit() : null,
      }, 30000);
      s3.textContent = '';
      const h = document.createElement('h3'), p = document.createElement('p');
      h.textContent = fill(r.preview ? W.preview : W.sent, who); p.textContent = fill(r.preview ? W.previewText : W.sentText, who);
      s3.append(h, p);
      if (W.read) { /* one page to read while they wait */
        const n = document.createElement('p'), a = document.createElement('a'), l = document.createElement('span'), i = document.createElement('b');
        n.className = 'gd-next'; n.textContent = W.read.lead; a.href = W.read.href; l.textContent = W.read.name; i.textContent = '→'; i.setAttribute('aria-hidden', 'true'); a.append(l, ' ', i); n.append(a); s3.append(n);
      }
      forget(); show(s3); s3.focus({ preventScroll: true });
      s1.reset(); s2.reset(); carry(''); if (phone) phone.home();
    } catch (x) {
      const dead = x.code === 'email_domain';
      flag(mail, dead);
      err2.textContent = dead ? fill(W.dead, { domain: who.email.split('@').pop() }) : fill(x.status === 429 ? W.slow : W.failed, { phone: W.phone });
    } finally { done(); }
  });
  return { again: () => { if (!s3.hidden) show(s1); }, send };
}

  /* In the page: on a computer */
  const here = document.getElementById('gdEnq'), wait = document.getElementById('askD');
  const drawer = wait && matchMedia('(max-width:980px)').matches && window.RK && RK.pop;
  if (here && !drawer) {
    const f = form(here);
    document.querySelectorAll('a[data-send-numbers]').forEach(a => a.addEventListener('click', () => f.send(a)));
    return;
  }
  /* phones and upright tablets: every Get in touch opens the form in a drawer. What is typed stays when it is closed */
  if (!drawer) return;
  if (here) here.closest('section').remove(); /* the same form at the end of a guide */
  let pop = null, f = null;
  const make = () => {
    const root = wait.content.firstElementChild.cloneNode(true);
    (document.querySelector('main.pk-m') || document.body).append(root);
    f = form(root.querySelector('#gdEnq'), root.querySelector('.rk-pop-b'));
    pop = RK.pop(root, { onClose: () => { if (root.contains(document.activeElement)) document.activeElement.blur(); } }); /* the keyboard: ds/st-type.js */
    root.getBoundingClientRect(); /* drawn once below the screen, so that it slides up the first time too */
  };
  const open = a => {
    if (!pop) make();
    f.again(); if (a && a.dataset.sendNumbers) f.send(a);
    pop.open(a);
  };
  /* Every link to the contact page counts: in the bar, in a section, under the questions and in the menu. Only "Contact us" in the menus and the footer
     and a link in the text of the privacy policy lead to the page itself */
  const LINK = 'a[href$="#enquiry"],:is(main,.sf-dock,.abd,.dk,.pk-dock,.rk-pop) a[href="/contact"],a.rk-gt[href="/contact"]';
  document.addEventListener('click', e => {
    const n = e.composedPath()[0], a = n instanceof Element && n.closest(LINK); /* the menu is in a shadow root */
    if (!a || a.closest('.lg-sec') || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const menu = a.getRootNode() !== document, over = a.closest('.rk-pop.on');
    if (over) over.querySelector('.rk-pop-x').click(); /* one drawer at a time */
    if (menu) setTimeout(() => open(document.getElementById('rk-hd').shadowRoot.getElementById('mb'))); /* the menu closes itself first (rk-nav.js) */
    else { a.setAttribute('aria-haspopup', 'dialog'); open(a); }
  }, true);
  if (location.hash === '#enquiry') open(null);
})();
