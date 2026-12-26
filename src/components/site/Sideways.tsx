/** The homepage on a phone held sideways (docs/STYLE.md, "Phones held sideways"). Everything it needs stands in two files of its own, so no other screen can be changed by it:
 *  the stylesheet applies to a low, wide phone screen only, and the script is fetched only when the phone is held that way.
 *  The class `beside`: the browser already keeps the page out of the camera's strip (Chrome on an iPhone). */
import Head from 'next/head';
import { asset } from '@/lib/assets';

const LOW = '(min-width:641px) and (max-width:980px) and (max-height:500px) and (hover:none)';
const FETCH = (src: string) => `(function(){var q=matchMedia('${LOW}'),h=document.documentElement,got;function go(){h.classList.toggle('beside',q.matches&&Math.max(screen.width,screen.height)-innerWidth>40);if(got||!q.matches)return;got=1;var s=document.createElement('script');s.src='${src}';document.body.append(s)}q.addEventListener('change',go);go()})()`;

export default function Sideways() {
  return (
    <>
      <Head><link rel="stylesheet" href={asset('ds/st-sideways-home.css')} media={LOW} /></Head>
      <script dangerouslySetInnerHTML={{ __html: FETCH(asset('ds/st-sideways-home.js')) }} />
    </>
  );
}
