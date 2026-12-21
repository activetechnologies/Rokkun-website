/* life-at-rokkun · single · section "moments". Words live in src/content/pages/life-at-rokkun.ts. */
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;

export default function Moments() {
  return (
    <section className="ab-band" id="moments">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head">
          <div>
            <span className="ab-k">{c.moments.outsideTheSprint}
            </span>
            <h2 className="ab-h2">{c.moments.festivalDaysAndCricket}
            </h2>
          </div>
          <p className="ab-intro">{c.moments.weCelebrateTogetherAt}
          </p>
        </div>{" "}
        <div className="la-seg" role="group" aria-label={c.moments.showMoments}>
          <button type="button" data-f="all" aria-pressed="true">{c.moments.all}
          </button>
          <button type="button" data-f="fest" aria-pressed="false">{c.moments.festivals}
          </button>
          <button type="button" data-f="sport" aria-pressed="false">{c.moments.sport}
          </button>
        </div>{" "}
        <ul className="la-phs" id="laMo" data-st="">
          <li className="la-ph" data-kind="fest">{" "}
            <img src="/images/pages/life-at-rokkun/img/m-festival-a.jpg" alt={c.moments.theWholeTeamOn} loading="lazy" width="1200" height="900" />{" "}
            <div className="la-ph-c">
              <p>{c.moments.theWholeTeamOn}
              </p>
              <span>{c.moments.festival}
              </span>
            </div>{" "}
          </li>
          <li className="la-ph" data-kind="sport">{" "}
            <img src="/images/pages/life-at-rokkun/img/m-cricket.jpg" alt={c.moments.cricketNightUnderThe} loading="lazy" width="1200" height="900" />{" "}
            <div className="la-ph-c">
              <p>{c.moments.cricketNightUnderThe}
              </p>
              <span>{c.moments.sport}
              </span>
            </div>{" "}
          </li>
          <li className="la-ph" data-kind="fest">{" "}
            <img src="/images/pages/life-at-rokkun/img/m-onam.jpg" alt={c.moments.kasavuMundusAndMarigolds} loading="lazy" width="1200" height="900" />{" "}
            <div className="la-ph-c">
              <p>{c.moments.kasavuMundusAndMarigolds}
              </p>
              <span>{c.moments.festival}
              </span>
            </div>{" "}
          </li>
          <li className="la-ph" data-kind="sport">{" "}
            <img src="/images/pages/life-at-rokkun/img/m-badminton.jpg" alt={c.moments.badmintonAfterWork} loading="lazy" width="1200" height="900" />{" "}
            <div className="la-ph-c">
              <p>{c.moments.badmintonAfterWork}
              </p>
              <span>{c.moments.sport}
              </span>
            </div>{" "}
          </li>
          <li className="la-ph" data-kind="fest">{" "}
            <img src="/images/pages/life-at-rokkun/img/m-festival-c.jpg" alt={c.moments.dressedUpForThe} loading="lazy" width="1200" height="900" />{" "}
            <div className="la-ph-c">
              <p>{c.moments.dressedUpForThe}
              </p>
              <span>{c.moments.festival}
              </span>
            </div>{" "}
          </li>
          <li className="la-ph" data-kind="fest">{" "}
            <img src="/images/pages/life-at-rokkun/img/m-festival-b.jpg" alt={c.moments.theOfficeDecoratedFor} loading="lazy" width="1200" height="900" />{" "}
            <div className="la-ph-c">
              <p>{c.moments.theOfficeDecoratedFor}
              </p>
              <span>{c.moments.festival}
              </span>
            </div>{" "}
          </li>
        </ul>{" "}
      </div>{" "}
    </section>
  );
}
