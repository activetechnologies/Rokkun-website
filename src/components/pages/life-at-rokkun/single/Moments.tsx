/* life-at-rokkun · single · section "moments". Words live in src/content/pages/life-at-rokkun.ts.
   Photos only, no captions; each photo is described in its alt text. */
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;

/** File and description, used by the desktop and the phone layout. */
export const photos = [
  ['m-festival-a', c.moments.theWholeTeamOn], ['m-cricket', c.moments.cricketNightUnderThe], ['m-onam', c.moments.kasavuMundusAndMarigolds],
  ['m-badminton', c.moments.badmintonAfterWork], ['m-festival-c', c.moments.dressedUpForThe], ['m-festival-b', c.moments.theOfficeDecoratedFor],
];

export default function Moments() {
  return (
    <section className="ab-band" id="moments">
      <div className="ab-w">
        <div className="ab-head st-head">
          <div>
            <span className="ab-k eb">{c.moments.outsideTheSprint}</span>
            <h2 className="ab-h2 h2">{c.moments.festivalDaysAndCricket}</h2>
          </div>
          <p className="ab-intro st-lead">{c.moments.weCelebrateTogetherAt}</p>
        </div>
        <ul className="la-phs" id="laMo" data-st="">
          {photos.map(([file, alt]) => (
            <li key={file}><img src={`/images/pages/life-at-rokkun/img/${file}.jpg`} alt={alt} loading="lazy" width="1200" height="900" /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
