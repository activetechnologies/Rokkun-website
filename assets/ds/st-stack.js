/* The technologies of a page open in the site's pop-up frame: a window on a computer, a drawer on phones and tablets (components/shared/ToolStack.tsx) */
(() => {
  'use strict';
  const root = document.getElementById('stack'), link = document.querySelector('[data-stack]');
  if (!root || !link) return;
  document.body.append(root); /* out of the section, so that nothing in the page lies over it */
  let pop; /* made at the first click: the frame may load after this file */
  const open = (from) => { if (!window.RK || !RK.pop) return; pop = pop || RK.pop(root); root.getBoundingClientRect(); pop.open(from); };
  link.addEventListener('click', () => open(link));
  document.querySelectorAll('a[href="#stack"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); open(a); })); /* such as the link in an answer */
})();
