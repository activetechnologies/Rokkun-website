/* The next page, on phones and upright tablets (docs/STYLE.md, "Next page"; components/shared/NextPage.tsx).
   The row rises out of the chapter bar when the end of the page is near, or when a finger races down the page. It goes when the reader turns back up.
   Chapters and Get in touch keep their place, so nothing changes under a thumb. */
(() => {
  'use strict';
  const wait = document.getElementById('nxpT'), bar = document.querySelector('#dk,#abD,.pk-dock');
  if (!wait || !bar || !matchMedia('(max-width:980px)').matches) return;
  const row = wait.content.firstElementChild.cloneNode(true), links = [...row.querySelectorAll('a')], foot = document.querySelector('footer');
  /* one name only: the first page, or the one after it for a reader who has just come from there */
  let from = ''; try { const u = new URL(document.referrer); if (u.origin === location.origin) from = u.pathname.replace(/\.html$|\/$/, ''); } catch { /* no page before this one */ }
  const pick = links.find(a => a.getAttribute('href') !== from) || links[0];
  links.forEach(a => { if (a !== pick) a.remove(); });
  bar.prepend(row);

  const FAST = 2.5, WITHIN = 1000, BACK = 48; /* screens passed within this many ms; px up until the row goes */
  let on = false, due = 0, last = scrollY, turn = last, down = false, raced = false, free = false, trail = [];
  const set = v => { if (v !== on) { on = v; row.classList.toggle('on', on); row.inert = !on; } };
  const sync = () => {
    due = 0;
    /* an iPhone's page springs past its ends: that is no turn */
    const now = performance.now(), y = Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
    if (y !== last && y > last !== down) { down = y > last; turn = last; trail = []; }
    if (!trail.length) trail.push([now, last]);
    last = y;
    if (!down) { if (turn - y > BACK) { raced = false; set(false); } return; }
    trail.push([now, y]); while (now - trail[0][0] > WITHIN) trail.shift();
    if (free && y - trail[0][1] > innerHeight * FAST) raced = true;
    set(raced || (!!foot && foot.getBoundingClientRect().top < innerHeight * 1.5));
  };
  /* only the reader's own scrolling can race: a jump to a chapter does not */
  const hand = e => { free = !e.target.closest('.rk-pop,.sh,.dk,.abd,.pk-dock'); trail = []; };
  addEventListener('touchstart', hand, { passive: true }); addEventListener('wheel', e => { if (!free) hand(e); }, { passive: true });
  addEventListener('click', e => { if (e.target.closest('a[href^="#"],.rk-pop,.sh')) { free = false; trail = []; } }, true);
  addEventListener('scroll', () => { due ||= requestAnimationFrame(sync); }, { passive: true });
})();
