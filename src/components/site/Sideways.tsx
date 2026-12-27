/** Phones held sideways (docs/STYLE.md, "Phones held sideways"). Everything they need stands in files of their own, so no other screen can be changed by them:
 *  the stylesheets apply to a low, wide phone screen only, and the scripts are fetched only when the phone is held that way.
 *  `ds/st-sideways` is for every page that has such a layout, `ds/st-sideways-<page>` for the page's own parts.
 *  The class `beside`: the browser already keeps the page out of the camera's strip (Chrome on an iPhone). */
import Head from 'next/head';
import { asset } from '@/lib/assets';

const LOW = '(min-width:641px) and (max-width:980px) and (max-height:500px) and (hover:none)';
const FETCH = (src: string[]) => `(function(){var q=matchMedia('${LOW}'),h=document.documentElement,got;function go(){h.classList.toggle('beside',q.matches&&Math.max(screen.width,screen.height)-innerWidth>40);if(got||!q.matches)return;got=1;${JSON.stringify(src)}.forEach(function(u){var s=document.createElement('script');s.src=u;document.body.append(s)})}q.addEventListener('change',go);go()})()`;

export default function Sideways({ page }: { page: 'home' | 'move' | 'startup' }) {
  const files = ['ds/st-sideways', `ds/st-sideways-${page}`];
  return (
    <>
      <Head>{files.map((f) => <link key={f} rel="stylesheet" href={asset(`${f}.css`)} media={LOW} />)}</Head>
      <script dangerouslySetInnerHTML={{ __html: FETCH(files.map((f) => asset(`${f}.js`))) }} />
    </>
  );
}
