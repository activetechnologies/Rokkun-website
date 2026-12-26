/* The enquiry form with our AI (components/shared/AskForm.tsx): in a guide, in the next step of a service page, or in a drawer on phones.
   Continue has /api/enquiry/read (Claude, on our server) sum the message up and ask one question back; when that is not available the visitor sees
   their own words and goes on. Send posts to /api/enquiry, as the contact form does. Words: src/content/pages/guides.ts and src/content/site/ask.ts. */
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* `roll`: the part of a drawer that scrolls. In the page there is none. Returns what makes a sent form ready for another message */
function form(box, roll) {
  const W = JSON.parse(box.dataset.words), $ = q => box.querySelector(q), fill = (t, o) => t.replace(/\{(\w+)\}/g, (m, k) => o[k]);
  const s1 = $('[data-step="1"]'), s2 = $('[data-step="2"]'), s3 = $('[data-step="3"]'), msg = $('#gdMsg'), chip = $('[data-numbers]'), err1 = $('#gdErr1'), err2 = $('#gdErr2');
  const ask = $('[data-e=ask]'), sum = $('[data-e=summary]'), ans = $('#gdAns'), taps = $('.gd-ans');
  let numbers = '', ai = {}, busy = false;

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
  const whole = () => [msg.value.trim(), numbers].filter(Boolean).join('\n\n');

  /* the button of the calculator or the check brings its result along; the visitor can take them out again */
  const carry = (t, name = '') => { numbers = t; chip.hidden = !t; chip.firstElementChild.textContent = name; chip.firstElementChild.title = t; };
  chip.querySelector('button').addEventListener('click', () => { carry(''); msg.focus(); });
  document.querySelectorAll('a[data-send-numbers]').forEach(a => a.addEventListener('click', () => { carry(window.gdNumbers ? window.gdNumbers() : '', a.dataset.sendNumbers); err1.textContent = ''; show(s1); }));

  s1.addEventListener('submit', async e => {
    e.preventDefault(); if (busy) return;
    const t = whole();
    if (t.length < 12) { err1.textContent = W.tooShort; msg.focus(); return; }
    err1.textContent = '';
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
    err2.textContent = ''; show(s2); (taps.firstElementChild || $('#gdName')).focus({ preventScroll: true });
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
    err2.textContent = '';
    const done = wait(s2, W.sending);
    try {
      const r = await post('/api/enquiry', {
        message: `${whole()}\n\n${W.from}`, name: name.value.trim(), email: who.email, phone: $('#gdTel').value.trim(), need: ai.need || box.dataset.need,
        industry: ai.industry || '', timing: ai.timing || '', question: ai.question || '', answer: ai.question ? ans.value.trim() : '', website: s2.elements.website.value, visit: window.rkVisit ? window.rkVisit() : null,
      }, 30000);
      s3.textContent = '';
      const h = document.createElement('h3'), p = document.createElement('p');
      h.textContent = fill(r.preview ? W.preview : W.sent, who); p.textContent = fill(r.preview ? W.previewText : W.sentText, who);
      s3.append(h, p); show(s3); s3.focus({ preventScroll: true });
      s1.reset(); s2.reset(); carry('');
    } catch (x) {
      const dead = x.code === 'email_domain';
      flag(mail, dead);
      err2.textContent = dead ? fill(W.dead, { domain: who.email.split('@').pop() }) : fill(x.status === 429 ? W.slow : W.failed, { phone: W.phone });
    } finally { done(); }
  });
  return () => { if (!s3.hidden) show(s1); };
}

  const here = document.getElementById('gdEnq');
  if (here) { form(here); return; }

  /* phones and upright tablets: Get in touch beside Chapters opens the form in a drawer. What is typed stays when it is closed */
  const wait = document.getElementById('askD');
  if (!wait || !matchMedia('(max-width:980px)').matches || !window.RK || !RK.pop) return;
  let pop = null, fresh = null;
  const make = () => {
    const root = wait.content.firstElementChild.cloneNode(true), view = window.visualViewport;
    (document.querySelector('main.pk-m') || document.body).append(root);
    fresh = form(root.querySelector('#gdEnq'), root.querySelector('.rk-pop-b'));
    /* The keyboard of a phone. An iPhone moves the whole page up to show a field that the keyboard would cover, a fixed drawer goes along, and what
       its browsers then report about the move is wrong (WebKit bug 311821). So nothing here follows the page. Before a field gets the focus the
       drawer fills the screen from the top (.keys), with that field in its upper part: then there is nothing to move. The one thing measured is
       how much the keyboard covers (--ask-k): the form ends above it. Until a keyboard has been seen, st-ask.css takes 45% of the screen. */
    const roll = root.querySelector('.rk-pop-b'), text = n => n instanceof Element && n.matches('input,textarea') && root.contains(n);
    let leave = 0, touch = null, tall = 0, was = null, runs = [];
    /* The change itself is made at once, because the iPhone looks at the moment of the focus where the field stands. Only then, before the next picture
       is drawn, everything is put back to where it was seen and glides to its new place */
    const panel = root.querySelector('.rk-pop-p'), inner = root.querySelector('.gd-enq-f'), msg = root.querySelector('#gdMsg');
    const spots = high => {
      const top = n => n ? n.getBoundingClientRect().top : 0, go = [...root.querySelectorAll('.gd-go')].find(n => n.offsetParent), high0 = msg.offsetHeight;
      if (high) msg.style.height = msg.style.minHeight = high + 'px'; /* the button as it stands below the text box in its old height */
      const o = { panel: top(panel), inner: top(inner), go: top(go && go.querySelector('.btn')), high: high0, on: go };
      msg.style.height = msg.style.minHeight = '';
      return o;
    };
    const glide = change => {
      if (calm) { change(); return; }
      const first = !was;
      if (first) { was = spots(); for (const a of runs) a.cancel(); runs = []; }
      change();
      if (first) requestAnimationFrame(() => {
        const a = was, b = spots(a.high), by = a.panel - b.panel, on = a.inner - b.inner - by, go = a.on === b.on ? a.go - b.go - on - by : 0; was = null;
        const run = (n, from, to) => runs.push(n.animate([from, to], { duration: 460, easing: 'cubic-bezier(.32,.72,0,1)' })); /* the drawer's own movement, ds/rk-pop.css */
        const move = (n, y) => { if (n && Math.abs(y) > 1) run(n, { transform: `translateY(${y}px)` }, { transform: 'none' }); };
        if (by < -1) { /* on the way down the drawer is shorter already: its colour goes on below it */
          const fill = `0 ${-by}px 0 ${getComputedStyle(panel).backgroundColor}`; run(panel, { transform: `translateY(${by}px)`, boxShadow: fill }, { transform: 'none', boxShadow: fill });
        } else move(panel, by);
        move(inner, on); move(b.on, go);
        if (by > 1 && !roll.scrollTop) { /* on the way up the button is still where the keyboard is about to be: do not cut it off */
          const cut = parseFloat(getComputedStyle(roll).marginBottom); run(roll, { marginBottom: Math.max(0, cut - 1.5 * by) + 'px' }, { marginBottom: cut + 'px' });
        }
        if (a.high && b.high && a.high !== b.high) run(msg, { height: a.high + 'px', minHeight: 0 }, { height: b.high + 'px', minHeight: 0 });
      });
    };
    const rest = ms => { clearTimeout(leave); leave = setTimeout(() => {
      if (!root.classList.contains('keys') || pop.isOpen() && text(document.activeElement)) return;
      const off = () => root.classList.remove('keys');
      if (pop.isOpen()) glide(off); else off();
    }, ms); };
    const covered = () => {
      const high = root.offsetHeight, k = Math.round(high - view.height);
      const v = k > 120 ? k + 'px' : root.classList.contains('keys') && high < tall - 120 ? '0px' : ''; /* 0: a browser that makes the page smaller instead */
      if (!v || v === root.style.getPropertyValue('--ask-k')) return;
      const set = () => root.style.setProperty('--ask-k', v);
      if (root.classList.contains('keys')) glide(set); else set();
    };
    const type = f => {
      clearTimeout(leave); if (!root.classList.contains('keys')) tall = root.offsetHeight;
      glide(() => {
        root.classList.add('keys');
        roll.scrollTop += f.getBoundingClientRect().top - roll.getBoundingClientRect().top - 44; /* 44: the field's label */
      });
    };
    if (matchMedia('(pointer:coarse)').matches) {
      root.addEventListener('touchstart', e => { const t = e.touches[0]; touch = { x: t.clientX, y: t.clientY }; }, { passive: true });
      root.addEventListener('touchend', e => {
        const f = e.target, t = e.changedTouches[0];
        if (!text(f) || f === document.activeElement || !touch || Math.hypot(t.clientX - touch.x, t.clientY - touch.y) > 10) return;
        e.preventDefault(); type(f); f.focus({ preventScroll: true });
      });
      root.addEventListener('focusin', e => { if (text(e.target)) type(e.target); });
      root.addEventListener('focusout', () => rest(200));
      /* with the keyboard open a finger could pull the page, and the drawer with it */
      root.addEventListener('touchmove', e => {
        const c = root.classList, own = e.target.closest('textarea');
        if (c.contains('keys') && e.cancelable && !(own && own.scrollHeight > own.clientHeight) && !(roll.contains(e.target) && roll.scrollHeight > roll.clientHeight)) e.preventDefault();
      }, { passive: false });
      if (view) view.addEventListener('resize', covered);
    }
    pop = RK.pop(root, { onClose: () => { if (text(document.activeElement)) document.activeElement.blur(); rest(320); } }); /* 320: it slides away first */
    root.getBoundingClientRect(); /* drawn once below the screen, so that it slides up the first time too */
  };
  document.addEventListener('click', e => {
    const a = e.target.closest(':is(.dk,.abd,.pk-dock) a.btn[href="/contact"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (!pop) make();
    a.setAttribute('aria-haspopup', 'dialog'); fresh(); pop.open(a);
  });
})();
