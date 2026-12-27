/** The bar on phones and upright tablets for a page without chapters: Get in touch alone, in the frame of the chapter bar (AboutDock.tsx). It opens the enquiry drawer (AskDrawer.tsx). Styles: ds/rk-about-m.css and st-fold.css. */
import { aboutPhone as t } from '@/content/site/about-phone';
import Arrow from '@/components/pages/contact/single/Arrow';
import { href } from '@/lib/href';

export default function TouchBar() {
  return (
    <div className="sf-dock">
      <div className="abd solo" inert><a className="btn sm" href={href('contact')}><span className="btn-lb">{t.getInTouch}</span><Arrow /></a></div>
    </div>
  );
}
