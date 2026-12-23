/**
 * Builds the one shared navigation component from the approved prototype (tools/nav/prototype.html),
 * the menu content (src/content/site/navigation.ts) and the route registry.
 * Port of /mnt/project-files/site-navigation-v2/component/build.py (approved 21 Dec 2026): same CSS, markup and script,
 * only the menu data and links come from this repository. Never edit the output by hand.
 *
 *   returns { js, css } for assets/ds/rk-nav.js and assets/ds/rk-nav-css.css
 */
import fs from 'node:fs';
import path from 'node:path';
import { navigation, navLinks, navHeadLinks, navAllInsights, navHome, type NavLink } from '../../src/content/site/navigation';
import { routeById } from '../../src/config/routes';

const src = fs.readFileSync(path.join(import.meta.dirname, 'prototype.html'), 'utf8');

function cut(a: string, b: string, s = src) {
  const i = s.indexOf(a); if (i < 0) throw new Error('missing ' + a.slice(0, 60));
  const j = s.indexOf(b, i); if (j < 0) throw new Error('missing end ' + b.slice(0, 60));
  return s.slice(i, j);
}
function rep(s: string, a: string, b: string, n = 1) {
  const c = s.split(a).length - 1;
  if (c !== n) throw new Error(`expected ${n} of ${a.slice(0, 70)}, found ${c}`);
  return s.split(a).join(b);
}
export const href = (l: NavLink) => {
  const r = routeById(l.route);
  return r.path + (l.hash ? '#' + l.hash : '');
};

export function buildNav() {
  // ---------------- CSS ----------------
  let css = cut(':root{color-scheme', '/* ---------- page around the menu ---------- */');
  for (const [a, b] of [
    [':root{color-scheme:light;', ':host{color-scheme:light;color:var(--body);font:16px/1.55 Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased;text-align:left;'],
    ['html{overflow-x:clip;scroll-padding-top:72px}\n', ''],
    ['body{margin:0;background:#fff;color:var(--body);font:16px/1.55 Inter,Arial,sans-serif;overflow-x:clip;-webkit-font-smoothing:antialiased}\n', ''],
    ['::selection{background:#D6E2FE;color:#172C50}\n', ''],
    ['.hd{position:fixed;top:0;left:0;right:0;z-index:1000;height:var(--hd);', '.hd{position:relative;z-index:1000;height:100%;'],
  ]) css = rep(css, a, b);
  css = css.split('html body ').join('');
  css = rep(css, 'h1,h2,h3{font-family', 'h1,h2,h3,p{margin:0}h1,h2,h3{font-family');
  css += cut('@media (max-width:1120px)', '@media (max-width:980px)') + `@media (max-width:980px){.logo svg{width:148px}}
@media (max-width:767px){:host{--hd:64px}}
@media (max-width:640px){.hi{padding:0 20px}.sh-g{display:none}.ph{display:block}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
`;
  if (css.includes('tries') || css.replace(/text/g, '').includes('html')) throw new Error('page CSS leaked into the menu');

  const HOST = `#rk-hd.rk-hd{position:sticky;top:0;z-index:1000;display:block!important;height:72px;margin:0;padding:0!important;border:0!important;background:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;transform:none!important}
#rk-hd.rk-hd.rk-fixed{position:fixed;left:0;right:0}
@media (max-width:767px){#rk-hd.rk-hd{height:64px}}
.rk-hd:not([data-rkn])>*{visibility:hidden}
.rk-mega,.rk-sheet,.rk-cur{display:none!important}
`;

  // ---------------- markup ----------------
  const logo = src.match(/<a class="logo"[^>]*>(<svg[\s\S]*?<\/svg>)<\/a>/);
  if (!logo) throw new Error('logo not found');
  let shell = cut('<header class="hd" id="hd">', '<main>');
  shell = rep(shell, '<header class="hd" id="hd">', '<div class="hd" id="hd">');
  shell = rep(shell, '</header>', '</div>');
  shell = shell.replace(/<a class="logo"[^>]*>[\s\S]*?<\/a>/, `<a class="logo" id="logo" href="${href(navHome)}" aria-label="Rokkun home"></a>`);
  shell = rep(shell, '<a class="rk-gt" href="#">', `<a class="rk-gt" href="${routeById('contact').path}">`);

  // ---------------- script ----------------
  let js = cut('const sv=(d,vb=20', '/* demo buttons */') + cut('/* global */', '}\n</script>');
  // menu data from src/content/site/navigation.ts, each item carrying its link at index 4
  const withLinks = (k: keyof typeof navigation) => {
    const items = navigation[k] as unknown[];
    if (k === 'ind') return items;
    const links = navLinks[k];
    if (!links || links.length !== (k === 'sov' ? 1 : items.length)) throw new Error(`navLinks.${k} does not match navigation.${k}`);
    if (k === 'sov') { const it = [...(items as unknown[])]; while (it.length < 4) it.push(undefined); it[4] = href(links[0]); return it; }
    return (items as unknown[][]).map((r, i) => { const it = [...r]; while (it.length < 4) it.push(undefined); it[4] = href(links[i]); return it; });
  };
  const D = Object.fromEntries(Object.keys(navigation).map((k) => [k, withLinks(k as keyof typeof navigation)]));
  const IND = navLinks.ind.map(href);
  const HEAD = Object.fromEntries(Object.entries(navHeadLinks).map(([k, v]) => [k, href(v)]));
  const dataBlock = `const D=${JSON.stringify(D)};
/* where section labels and industries go; generated from src/content/site/navigation.ts */
const HEAD=${JSON.stringify(HEAD)},IND=${JSON.stringify(IND)};
const CONTACT=${JSON.stringify(routeById('contact').path)},ALL_INSIGHTS=${JSON.stringify(href(navAllInsights))};
`;
  const dStart = js.indexOf('const D={'); const dEnd = js.indexOf('const S=[');
  if (dStart < 0 || dEnd < dStart) throw new Error('menu data block not found');
  js = js.slice(0, dStart) + dataBlock + js.slice(dEnd);

  for (const [a, b, n] of [
    ["const $=i=>document.getElementById(i),Q=(s,r=document)=>[...r.querySelectorAll(s)];", "const $=i=>root.getElementById(i),Q=(s,r=root)=>[...r.querySelectorAll(s)];", 1],
    ['const it=(r,n)=>`<a class="it" href="#">', 'const it=(r,n)=>`<a class="it" href="${r[4]||\'#\'}">', 1],
    ['const gh=h=>`<a class="gh" href="#">${h}${AR}</a>`;', 'const gh=h=>HEAD[h]?`<a class="gh" href="${HEAD[h]}">${h}${AR}</a>`:`<span class="gh">${h}</span>`;', 1],
    ['`<a class="s" href="#">', '`<a class="s" href="${r[4]}">', 1],
    ['<a class="sv2" href="#">', '<a class="sv2" href="${D.sov[4]}">', 1],
    ['`<a class="vs" href="#" style', '`<a class="vs" href="${r[4]}" style', 1],
    ['`<a class="msv" href="#">', '`<a class="msv" href="${r[4]}">', 1],
    ['<a class="go" href="#" style="margin-top:16px"><span>All insights</span>', '<a class="go" href="${ALL_INSIGHTS}" style="margin-top:16px"><span>All insights</span>', 1],
    ['<a class="go" href="#"><span>All insights</span>', '<a class="go" href="${ALL_INSIGHTS}"><span>All insights</span>', 1],
    ['`<a class="rk-gt" href="#"><span class="btn-lb">Get in touch</span>', '`<a class="rk-gt" href="${CONTACT}"><span class="btn-lb">Get in touch</span>', 2],
    ["$('tries').insertAdjacentHTML('beforeend',S.map(s=>`<button data-o=\"${s.id}\">${s.t}</button>`).join(''));\n", '', 1],
    ["document.querySelector('.hi')", "root.querySelector('.hi')", 1],
    ["document.addEventListener('click',e=>{const a=e.target.closest('a[href=\"#\"]');a&&e.preventDefault()});",
      "root.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;if(a.getAttribute('href')==='#'){e.preventDefault();return}hide();setSheet(false)});", 1],
    ["const onScroll=()=>hd.classList.toggle('sc',scrollY>40);", "const onScroll=()=>{const s=scrollY>40;hd.classList.toggle('sc',s);host.classList.toggle('rk-sc',s)};", 1],
  ] as [string, string, number][]) js = rep(js, a, b, n);
  // industries: each one opens its place on the industries page
  js = js.replace(/D\.ind\.map\(\(?x\)?=>`<a class="it" href="#">/g, 'D.ind.map((x,i)=>`<a class="it" href="${IND[i]}">');
  js = js.replace(/s\.ind\.map\(\(?x\)?=>`<a class="it" href="#">/g, 's.ind.map((x,i)=>`<a class="it" href="${IND[i]}">');
  if (js.includes('document.get') || js.includes("$('tries')") || js.includes('document.querySelector')) throw new Error('leftover page code in menu script');

  const out = `/* ===== Rokkun site navigation v2 · one shared component · approved 21 Dec 2026 =====
   Generated by tools/nav/build-nav.ts from the approved prototype and src/content/site/navigation.ts.
   Do not edit by hand. A page needs <header class="rk-hd" id="rk-hd"></header> (class rk-fixed when it floats over the hero),
   ds/rk-nav-css.css in the head and this script before the closing body tag. */
(()=>{
let host=document.getElementById('rk-hd');
if(!host){host=document.createElement('header');host.id='rk-hd';host.className='rk-hd';document.body.prepend(host)}
if(host.shadowRoot)return;
host.classList.add('rk-hd');
if(!document.getElementById('rkn-host')){const st=document.createElement('style');st.id='rkn-host';st.textContent=${JSON.stringify(HOST)};document.head.appendChild(st)}
document.querySelectorAll('#rk-mega,#rk-sheet,.rk-cur').forEach(e=>{if(!host.contains(e))e.remove()});
const old=host.querySelector('.rk-logo');
const root=host.attachShadow({mode:'open'});
root.innerHTML='<style>'+${JSON.stringify(css)}+'</style>'+${JSON.stringify(shell)};
const lg=root.getElementById('logo');lg.innerHTML=old&&old.querySelector('svg')?old.innerHTML:${JSON.stringify(logo[1])};if(old&&old.getAttribute('href'))lg.setAttribute('href',old.getAttribute('href'));
host.setAttribute('data-rkn','2');
${js}
})();
`;
  const navCss = `/* ===== Rokkun site navigation v2 · approved 21 Dec 2026 =====
   The menu's own styles live inside ds/rk-nav.js (one component). This file only places the header
   before the script runs. Generated by tools/nav/build-nav.ts. */
${HOST}
/* kept from the earlier navigation file: retire the old header, keep the page nav under the phone header */
#hdr,#menu{display:none!important}
@media (max-width:767px){.pnav{top:64px!important}}
`;
  return { js: out, css: navCss };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { js } = buildNav();
  console.log('rk-nav.js', js.length, 'bytes');
}
