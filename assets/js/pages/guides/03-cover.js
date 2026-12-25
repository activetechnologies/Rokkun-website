/* The Guides page: the rows on phones and tablets open and close (ds/st-rows.js moves them and closes the others), and each drawing plays once when it is first seen. */
(() => {
  'use strict';
  const items = [...document.querySelectorAll('.gl-i')];
  if (!items.length) return;
  items.forEach(li => { const b = li.querySelector('h3 button'); b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'))); });
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const see = new IntersectionObserver(all => all.forEach(e => { if (e.isIntersecting) { see.unobserve(e.target); e.target.classList.remove('wait'); } }), { threshold: .4 });
  document.querySelectorAll('.gl-art').forEach(a => { a.classList.add('wait'); see.observe(a); });
})();
