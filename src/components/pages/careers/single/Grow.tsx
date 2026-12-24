/* careers · single · section "grow". Words live in src/content/pages/careers.ts. */
import { content } from '@/content/pages/careers';

const c = content.sections;

export default function Grow() {
  return (
    <section className="ab-band ab-paper st-quiet" id="grow">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{c.grow.yourFirstYear}
            </span>
            <h2 className="ab-h2 h2">{c.grow.learnByBuildingNext}
            </h2>
          </div>{" "}
          <p className="ab-intro st-lead">{c.grow.youLearnFastestOn}
          </p>
        </div>{" "}
        <div className="cr-fy s0" id="crFy" data-rv="">{" "}
          <div className="cr-fy-l">{" "}
            <div className="cr-fy-now" aria-live="polite">
              <p className="cr-fy-when" id="crFyW">{c.grow.week1}
              </p>
              <h3 id="crFyT">{c.grow.settleIn}
              </h3>
              <p className="cr-fy-d" id="crFyD">{c.grow.youMeetYourTeam}
              </p>
            </div>{" "}
            <div className="cr-fy-sl">{" "}
              <input type="range" id="crFyR" min="0" max="3" step="1" defaultValue="0" aria-label={c.grow.pointInYourFirst} />{" "}
              <div className="cr-fy-tk" id="crFyTk" />{" "}
              <p className="ab-note">{c.grow.dragTheSliderOr}
              </p>{" "}
            </div>{" "}
          </div>{" "}
          <div className="cr-fy-r">{" "}
            <div className="cr-fy-h">
              <p>{c.grow.whatYouWillHave}
              </p>
              <p className="cr-fy-c">
                <b id="crFyN">{"3"}
                </b>{" "}{c.grow.of12}
              </p>
            </div>{" "}
            <ol className="cr-fy-li" id="crFyLi" />{" "}
          </div>{" "}
        </div>{" "}
        <div className="cr-yfoot">{" "}
          <div className="cr-progs">
            <span>{c.grow.alongTheWay}
            </span>
            <span className="ab-tag">{c.grow.aIBuildersProgramme}
            </span>
            <span className="ab-tag">{c.grow.quarterlyResearchLab}
            </span>
            <span className="ab-tag">{c.grow.peerReviewOnEvery}
            </span>
            <span className="ab-tag">{c.grow.workAcrossIndustries}
            </span>
          </div>{" "}
          <a className="ab-lk" href="/about/life-at-rokkun">
            <span>{c.grow.seeLifeAtRokkun}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
