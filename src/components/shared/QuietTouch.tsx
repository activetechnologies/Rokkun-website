/** The homepage on phones and upright tablets: no chapter bar, only Get in touch, quiet until a finger is on it (it opens the enquiry drawer, AskDrawer.tsx; docs/STYLE.md, "The homepage on phones"). Styles: ds/st-fold.css and st-tap.css. */
import { aboutPhone as t } from '@/content/site/about-phone';
import { href } from '@/lib/href';

export default function QuietTouch() {
  return (
    <div className="sf-dock">
      <a className="qt" href={href('contact')} inert>
        {t.getInTouch}
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
      </a>
    </div>
  );
}
