/* life-at-rokkun · mobile · section "moments": one wall inside the page margins: a wide photo, two even columns, a wide photo.
   The frames stay put and line up; the pictures move a little inside them as you scroll.
   A tap opens the photo full width. Photos only, no captions; each is described in its alt text. */
import { Drawer } from '@/components/shared/AboutDock';
import { aboutPhone as t } from '@/content/site/about-phone';
import { content } from '@/content/pages/life-at-rokkun';
import { photos } from '../single/Moments';

const m = content.sections.moments;

function Photo({ i }: { i: number }) {
  const [file, alt] = photos[i];
  return (
    <button type="button" data-i={i} aria-haspopup="dialog">
      <img src={`/images/pages/life-at-rokkun/img/${file}.jpg`} alt={alt} loading="lazy" width="1200" height="900" />
    </button>
  );
}

export default function Moments() {
  return (
    <section className="ab-band" id="moments">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{m.outsideTheSprint}</span>
            <h2 className="ab-h2 h2">{m.festivalDaysAndCricket}</h2>
          </div>
          <p className="ab-intro st-lead">{m.weCelebrateTogetherAt}</p>
        </div>
        <div className="lm-ph" id="lmPh">
          {[0, 1, 2, 3, 4, 5].map((i) => <Photo key={i} i={i} />)}
        </div>
      </div>
    </section>
  );
}

export function PhotoViewer() {
  return (
    <Drawer id="lmV" title={m.outsideTheSprint} foot={
      <>
        <p id="lmVn" aria-live="polite" />
        <span className="lm-vb">
          <button type="button" className="ab-rb" id="lmV0" aria-label={t.previous}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5L5.5 8l4.5 4.5" /></svg></button>
          <button type="button" className="ab-rb" id="lmV1" aria-label={t.next}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" /></svg></button>
        </span>
      </>
    }>
      <img id="lmVi" alt="" width="1200" height="900" />
    </Drawer>
  );
}
