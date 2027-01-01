/**
 * Every page renders through this shell: head (title, description, robots, canonical, social card, structured data),
 * the page's own assets in their approved order, the shared header and footer, and the layout loader.
 *
 * Layouts: pages with a separate phone and tablet build hold the phone layout in the page and the desktop layout in a <template>.
 * The loader picks one by screen width (desktop from 981px, phone and tablet below) and runs only that layout's scripts;
 * crossing 981px reloads. This is the approved merge method (what-we-do/merge/merge.py).
 *
 * Pages designed for phones (the four MOVE pages, 24 Dec 2026) pass `phone` instead: the layout for 980px and below (phones and upright
 * tablets), with its own styles (ds/st-phone.css) and script (ds/st-phone.js). It takes the place of the older `mobile` layout, whose
 * scripts are left out, and it skips the page's other styles, except the few in components/phone/styles.ts.
 */
import Head from 'next/head';
import type { ReactNode } from 'react';
import type { BodyItem, HeadItem, PagePlan } from './plan-types';
import type { PageMeta } from '@/content/types';
import QuietTouch from '@/components/shared/QuietTouch';
import TouchBar from '@/components/shared/TouchBar';
import AboutDock, { type Chapter } from '@/components/shared/AboutDock';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import JsonLd from './JsonLd';
import Sideways from './Sideways';
import Visits from './Visits';
import NextPage from '@/components/shared/NextPage';
import AskDrawer from '@/components/shared/AskDrawer';
import { isGoogleFonts, webFonts } from './web-fonts';
import { asset } from '@/lib/assets';
import { IS_PRODUCTION, SITE_URL } from '@/lib/env';
import { routeById } from '@/config/routes';
import { PHONE_KEEPS } from '@/components/phone/styles';
import { themeSwitch } from '@/content/site/theme';
import { fold } from '@/content/site/fold';
import { askOn, type Ask } from '@/content/site/ask';

type Parts = (() => ReactNode)[];

/** The picture that WhatsApp, LinkedIn, Slack and others show with a shared link: the homepage banner. */
const SHARE = { src: '/images/site/share.jpg', alt: 'Rokkun: Enterprise AI that scales. Startup AI that ships.' };

const NOT_PHONE = '(min-width:981px)';
function skipOnPhone<T extends BodyItem>(it: T): T {
  if (it.kind !== 'css' || it.media || PHONE_KEEPS.test(it.src)) return it;
  return { ...it, media: NOT_PHONE };
}

/** The older mobile layout and its scripts, each with the `run` that follows it. */
const withoutMobile = (items: BodyItem[]) => {
  const old = (it?: BodyItem) => it?.kind === 'js' && it.gate === 'm';
  return items.filter((it, i) => !old(it) && !(it.kind === 'run' && old(items[i - 1])) && !(it.kind === 'layout' && it.variant === 'mobile'));
};

/**
 * The phone layout stands in the page itself, so that readers that run no scripts (most AI crawlers) get the full text; the desktop layout
 * waits in a <template>. EARLY runs in the head and names the layout; until the loader runs, a wide screen does not draw the phone layout.
 * The loader then either unwraps the phone layout or takes it out and puts the desktop layout in its place.
 * A page has one <h1> in its file: postbuild.ts turns the one in the template into <div data-h1>, and the loader turns it back.
 */
const EARLY = (small: 'm' | 'p') => `document.documentElement.classList.add('v-'+(matchMedia('(max-width:980px)').matches?'${small}':'d'))`;
const WAIT = '.v-d #rk-vm,.v-d #rk-vp{display:none}';
const LOADER = `window.RKV=(function(){var mq=matchMedia('(max-width:980px)'),s=document.getElementById('rk-vp')||document.getElementById('rk-vm'),h=document.documentElement,v=h.classList.contains('v-d')?'d':s.id==='rk-vp'?'p':'m';
if(v==='d'){var t=document.getElementById('rk-vd'),c=t.content.cloneNode(true),a=c.querySelector('[data-h1]'),b;if(a){b=document.createElement('h1');[].forEach.call(a.attributes,function(x){if(x.name!=='data-h1')b.setAttribute(x.name,x.value)});b.append.apply(b,[].slice.call(a.childNodes));a.replaceWith(b)}s.remove();t.parentNode.insertBefore(c,t)}else s.replaceWith.apply(s,[].slice.call(s.childNodes));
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

export default function PageShell({ routeId, meta, plan: approved, desktop, mobile, phone, single, chapters, dock, enquiry, touch }: {
  routeId: string; meta: PageMeta; plan: PagePlan; desktop?: Parts; mobile?: Parts; phone?: Parts; single?: Parts;
  /** A page with one layout and no chapter bar of its own gets one on phones, in place of its closing section. */ chapters?: Chapter[];
  /** No chapters: on phones the bar has Get in touch alone; `quiet` is the small button of the homepage. */ touch?: boolean | 'quiet';
  /** Another button for the bar: the page's own enquiry form, or the open roles. */ dock?: { href: string; label: string };
  /** The question of that form, for the drawer that takes its place on phones. */ enquiry?: Ask & { from: string };
}) {
  const route = routeById(routeId);
  const plan: PagePlan = phone ? { ...approved, head: approved.head.map(skipOnPhone), body: withoutMobile(approved.body).map(skipOnPhone) } : approved;
  // Every page without its own phone layout: drawers, rows and swipe cards on phones (ds/st-fold.*), on the shared pop-up frame.
  const hasPop = [...plan.head, ...plan.body].some((it) => it.kind === 'js' && it.src === 'ds/rk-pop.js');
  const layouts = plan.body.some((it) => it.kind === 'loader');
  // The enquiry form with our AI: in the next step section, or in a drawer on phones. A guide has it at its end too (`own`).
  const ask = askOn(route) ?? ((chapters || touch) && enquiry) ?? null, own = dock?.href === '#enquiry';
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
        return it.variant === 'desktop'
          ? <template key={i} id="rk-vd">{desktop?.map((P, k) => <P key={k} />)}</template>
          : <div key={i} id="rk-vm">{mobile?.map((P, k) => <P key={k} />)}</div>;
      }
      case 'loader': return [
        phone && <div key="p" id="rk-vp">{phone.map((P, k) => <P key={k} />)}</div>,
        <script key={i} id="rk-view" dangerouslySetInnerHTML={{ __html: LOADER }} />,
      ];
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
        <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, viewport-fit=cover" />
        <meta name="color-scheme" content={plan.dark ? 'light dark' : 'light only'} />
        <style dangerouslySetInnerHTML={{ __html: SCHEME }} />
        <meta name="theme-color" content="#F7F6F2" />
        {IS_PRODUCTION
          ? <meta name="robots" content="index, follow" />
          : <meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex" />}
        <link rel="canonical" href={url} />
        {route.parent === 'guides' && <link rel="alternate" type="text/markdown" href={`${url}.md`} />}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Rokkun" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={SITE_URL + SHARE.src} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={SHARE.alt} />
        <meta name="twitter:card" content="summary_large_image" />
        {layouts && <script dangerouslySetInnerHTML={{ __html: EARLY(phone ? 'p' : 'm') }} />}
        {layouts && <style dangerouslySetInnerHTML={{ __html: WAIT }} />}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        {plan.head.map(headItem)}
        <link rel="stylesheet" href={asset('ds/rk-foot-map.css')} />
        {bodyCss.map((it, i) => headItem(it, plan.head.length + i))}
        {studio && <link rel="stylesheet" href={asset('ds/st-theme.css')} />}
        {!phone && !hasPop && <link rel="stylesheet" href={asset('ds/rk-pop.css')} />}
        {(chapters || touch) && <link rel="stylesheet" href={asset('ds/rk-about-m.css')} media="(max-width:980px)" />}
        {!phone && <link rel="stylesheet" href={asset('ds/st-fold.css')} />}
        {phone && <link rel="stylesheet" href={asset('ds/rk-pop.css')} media="(max-width:980px)" />}
        {phone && <link rel="stylesheet" href={asset('ds/st-phone.css')} media="(max-width:980px)" />}
        <link rel="stylesheet" href={asset('ds/st-faq.css')} />
        {ask && !own && <link rel="stylesheet" href={asset('ds/st-tel.css')} />}
        {ask && !own && <link rel="stylesheet" href={asset('ds/st-ask.css')} />}
        {['ds/st-next.css', 'ds/st-next-ai.css', 'ds/st-drawer.css'].map((css) => <link key={css} rel="stylesheet" href={asset(css)} media="(max-width:980px)" />)}
        <link rel="stylesheet" href={asset('ds/st-lock.css')} />
        <link rel="stylesheet" href={asset('ds/st-sep.css')} />
        <link rel="stylesheet" href={asset('ds/st-fit.css')} />
        <link rel="stylesheet" href={asset('ds/st-tap.css')} />
        <link rel="stylesheet" href={asset('ds/st-size.css')} />
        <link rel="stylesheet" href={asset('ds/st-level.css')} />
        <link rel="stylesheet" href={asset('ds/st-arrows.css')} />
        {!['home', 'privacy', 'terms'].includes(routeId) && <link rel="stylesheet" href={asset('ds/st-text.css')} media={NOT_PHONE} />}
        {plan.dark && <script dangerouslySetInnerHTML={{ __html: DARK(asset(`css/dark/${plan.dark}.css`)) + CANVAS }} />}
      </Head>
      <JsonLd route={route} description={description} title={meta.title} />
      {!phone && <script type="application/json" id="foldW" dangerouslySetInnerHTML={{ __html: JSON.stringify(fold) }} />}
      {!phone && <script src={asset('ds/st-swipe.js')} />}
      {plan.body.map((it, i) => (studio && isCss(it) ? null : body(it, i)))}
      {phone && <script type="text/rk-p" src={asset('ds/rk-pop.js')} />}
      {phone && body({ kind: 'run' }, -2)}
      {phone && <script type="text/rk-p" src={asset('ds/st-swipe.js')} />}
      {phone && body({ kind: 'run' }, -3)}
      {phone && <script type="text/rk-p" src={asset('ds/st-room.js')} />}
      {phone && body({ kind: 'run' }, -4)}
      {phone && <script type="text/rk-p" src={asset('ds/st-phone.js')} />}
      {phone && body({ kind: 'run' }, -1)}
      {!phone && !hasPop && <script src={asset('ds/rk-pop.js')} />}
      {chapters && <div className="sf-dock"><AboutDock chapters={chapters} action={dock} /></div>}
      {chapters && <script src={asset('ds/rk-about-m.js')} />}
      {touch && (touch === 'quiet' ? <QuietTouch /> : <TouchBar />)}
      {!phone && <script src={asset('ds/st-fold.js')} />}
      {!phone && <script src={asset('ds/st-room.js')} />}
      <NextPage id={routeId} phone={!!phone} />
      <script src={asset('ds/st-next.js')} />
      {ask && <AskDrawer route={route} ask={ask} from={enquiry?.from} phone={!!phone} />}
      {(ask || own) && <script src={asset('ds/st-ask.js')} data-tel={asset('ds/st-tel.js')} />}
      <script src={asset('ds/st-type.js')} defer />
      {studio && <script src={asset('ds/st-nav.js')} />}
      {studio && <script src={asset('ds/st-menu.js')} />}
      {plan.dark && <script src={asset('ds/st-dark-map.js')} />}
      {plan.dark && <script src={asset('ds/st-dark.js')} />}
      <script src={asset('ds/st-faq.js')} />
      <script src={asset('ds/st-list.js')} />
      <script src={asset('ds/st-rows.js')} />
      <script src={asset('ds/st-slide.js')} />
      <script src={asset('js/site/site.js')} data-turned={asset('js/site/turned.js')} />
      {routeId === 'home' && <Sideways page="home" />}
      {phone && <Sideways page="move" />}
      {route.path.startsWith('/tech-startups/') && <Sideways page="startup" />}
      {/^\/industries(\/|$)/.test(route.path) && <Sideways page="industry" />}
      {/^\/(about\/|careers$|contact$)/.test(route.path) && <Sideways page="about" />}
      {/^\/insights\/guides(\/|$)|\/company-in-india$/.test(route.path) && <Sideways page="guide" />}
      {/^\/insights\/(case-studies|white-papers)(\/|$)/.test(route.path) && <Sideways page="insight" />}
      {/^\/(digital-twins\/(operations|physical-assets)|ai-first-software\/|ai-transformation\/private)/.test(route.path) && <Sideways page="enterprise" />}
      <Visits />
      {!IS_PRODUCTION && <script src={asset('js/site/review.js')} defer />}
    </>
  );
}
