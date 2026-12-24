/**
 * Every page renders through this shell: head (title, description, robots, canonical, social card, structured data),
 * the page's own assets in their approved order, the shared header and footer, and the layout loader.
 *
 * Layouts: pages with a separate phone and tablet build keep both layouts in <template> elements.
 * The loader picks one by screen width (desktop from 981px, phone and tablet below) and runs only that layout's scripts;
 * crossing 981px reloads. This is the approved merge method (what-we-do/merge/merge.py), kept unchanged.
 */
import Head from 'next/head';
import type { ReactNode } from 'react';
import type { BodyItem, HeadItem, PagePlan } from './plan-types';
import type { PageMeta } from '@/content/types';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import JsonLd from './JsonLd';
import { isGoogleFonts, webFonts } from './web-fonts';
import { asset } from '@/lib/assets';
import { IS_PRODUCTION, SITE_URL } from '@/lib/env';
import { routeById } from '@/config/routes';
import { themeSwitch } from '@/content/site/theme';

type Parts = (() => ReactNode)[];

const LOADER = `window.RKV=(function(){var mq=matchMedia('(max-width:980px)'),v=mq.matches?'m':'d';document.documentElement.classList.add('v-'+v);
var t=document.getElementById('rk-v'+v);t.parentNode.insertBefore(t.content.cloneNode(true),t);
mq.addEventListener('change',function(){location.reload()});
return {v:v,run:function(){var s=document.currentScript.previousElementSibling;if(!s||s.type!=='text/rk-'+v)return;
var src=s.getAttribute('src'),id=s.id?' id="'+s.id+'-run"':'';document.write(src?'<script'+id+' src="'+src+'"><\\/script>':'<script'+id+'>'+s.textContent+'<\\/script>')}}})();`;

/** Moving pictures choose their own colours while they draw. In the dark theme a navy line becomes pale blue, and a pale resting mark a dark one. */
const CANVAS = `(function(){var P=CanvasRenderingContext2D.prototype,M={'#eef3fe':'#14203f','#d3dae6':'#33446b'};['fillStyle','strokeStyle'].forEach(function(k){var d=Object.getOwnPropertyDescriptor(P,k);
Object.defineProperty(P,k,{get:d.get,set:function(v){if(typeof v==='string'&&document.documentElement.dataset.theme==='dark'){var m=/^rgba\\(23, ?44, ?80, ?([^)]+)\\)$/.exec(v);v=m?'rgba(205,219,247,'+Math.min(1,m[1]*1.6)+')':M[v.toLowerCase()]||v}d.set.call(this,v)}})})})();`;

/** Dark theme: the visitor's own choice, else the device's setting. Runs before the page is drawn, so it never flashes light first. */
const DARK = (css: string) => `(function(){var e=document.documentElement,c;try{c=localStorage.getItem('rk-theme')}catch(x){}
window.RKT={css:'${css}',words:${JSON.stringify(themeSwitch)}};
if(c?c==='dark':matchMedia('(prefers-color-scheme:dark)').matches){e.setAttribute('data-theme','dark');document.write('<link rel="stylesheet" id="rk-dark" href="${css}">')}})();`;

/** Safari can darken a site by itself ("Adaptive Dark Mode", Safari 27.3). It leaves alone a page that has a dark theme or says "light only".
 *  Every page says so here; the pages' own `color-scheme:light` is weaker and would not stop it. */
const SCHEME = 'html:root{color-scheme:light only}';

function headItem(it: HeadItem, i: number) {
  switch (it.kind) {
    case 'css': return <link key={i} rel="stylesheet" href={asset(it.src)} media={it.media} id={it.id} />;
    case 'ext-css': if (isGoogleFonts(it.href)) return webFonts(it.href, i); return <link key={i} rel="stylesheet" href={it.href} media={it.media} />;
    case 'preconnect': if (isGoogleFonts(it.href)) return null; return <link key={i} rel="preconnect" href={it.href} crossOrigin={it.crossOrigin ? '' : undefined} />;
    case 'js': return <script key={i} src={asset(it.src)} id={it.id} type={it.gate ? `text/rk-${it.gate}` : undefined} />;
    case 'ext-js': return <script key={i} src={it.src} />;
  }
}

export default function PageShell({ routeId, meta, plan, desktop, mobile, single }: {
  routeId: string; meta: PageMeta; plan: PagePlan; desktop?: Parts; mobile?: Parts; single?: Parts;
}) {
  const route = routeById(routeId);
  const url = SITE_URL + route.path;
  const description = meta.description || route.summary;
  // Studio pages: every stylesheet goes in the head, in the plan's order and the theme last. Left in the body, the page is first drawn
  // in its old look and then jumps into the new one.
  const studio = plan.theme === 'studio';
  const isCss = (it: BodyItem) => it.kind === 'css';
  const bodyCss = studio ? (plan.body.filter(isCss) as HeadItem[]) : [];
  const body = (it: BodyItem, i: number): ReactNode => {
    switch (it.kind) {
      case 'header': return <SiteHeader key={i} fixed={it.fixed} deep={it.deep} />;
      case 'footer': return <SiteFooter key={i} wordmark={plan.theme === 'studio'} />;
      case 'layout': {
        const parts = it.variant === 'desktop' ? desktop : mobile;
        return <template key={i} id={it.variant === 'desktop' ? 'rk-vd' : 'rk-vm'}>{parts?.map((P, k) => <P key={k} />)}</template>;
      }
      case 'loader': return <script key={i} id="rk-view" dangerouslySetInnerHTML={{ __html: LOADER }} />;
      case 'run': return <script key={i} dangerouslySetInnerHTML={{ __html: 'RKV.run()' }} />;
      case 'content': { const P = single?.[it.part]; return P ? <P key={i} /> : null; }
      default: return headItem(it, i);
    }
  };
  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="color-scheme" content={plan.dark ? 'light dark' : 'light only'} />
        <style dangerouslySetInnerHTML={{ __html: SCHEME }} />
        <meta name="theme-color" content="#F7F6F2" />
        {IS_PRODUCTION
          ? <meta name="robots" content="index, follow" />
          : <meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex" />}
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Rokkun" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        {plan.head.map(headItem)}
        <link rel="stylesheet" href={asset('ds/rk-foot-map.css')} />
        {bodyCss.map((it, i) => headItem(it, plan.head.length + i))}
        {studio && <link rel="stylesheet" href={asset('ds/st-theme.css')} />}
        {plan.dark && <script dangerouslySetInnerHTML={{ __html: DARK(asset(`css/dark/${plan.dark}.css`)) + CANVAS }} />}
      </Head>
      <JsonLd route={route} description={description} title={meta.title} />
      {plan.body.map((it, i) => (studio && isCss(it) ? null : body(it, i)))}
      {studio && <script src={asset('ds/st-nav.js')} />}
      {studio && <script src={asset('ds/st-menu.js')} />}
      {plan.dark && <script src={asset('ds/st-dark-map.js')} />}
      {plan.dark && <script src={asset('ds/st-dark.js')} />}
      <script src={asset('js/site/site.js')} />
      {!IS_PRODUCTION && <script src={asset('js/site/review.js')} defer />}
    </>
  );
}
