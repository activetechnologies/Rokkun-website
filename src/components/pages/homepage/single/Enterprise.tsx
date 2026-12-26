/* homepage · single · section "enterprise". Words live in src/content/pages/homepage.ts. */
import { href } from '@/lib/href';
import { NextButton } from '@/components/shared/NextButton';
import { content } from '@/content/pages/homepage';

const c = content.sections;

export default function Enterprise() {
  return (
    <section className="ent" id="enterprise" aria-labelledby="eh">
      <div className="mst">
        <div className="mh">
          <p className="k">{c.enterprise.forEnterprises}
          </p>
          <h2 id="eh">
            <span>{c.enterprise.fromFirstUseCase}
            </span>{" "}
            <span>{c.enterprise.toAnAIFirst}
            </span>
          </h2>
          <p className="lead st-lead">
            <b>{c.enterprise.rokkunMOVE}
            </b>{" "}{c.enterprise.takesYouThereIn}
          </p>
          <div className="mwn" role="group" aria-label={c.enterprise.stagesOfRokkunMOVE}>
            <button type="button">
              <i data-m={c.enterprise.m} aria-hidden="true">{c.enterprise.m}
              </i>
              <b>{c.enterprise.m}
              </b>{c.enterprise.easure}
            </button>
            <button type="button">
              <i data-m={c.enterprise.o} aria-hidden="true">{c.enterprise.o}
              </i>
              <b>{c.enterprise.o}
              </b>{c.enterprise.rganise}
            </button>
            <button type="button">
              <i data-m={c.enterprise.v} aria-hidden="true">{c.enterprise.v}
              </i>
              <b>{c.enterprise.v}
              </b>{c.enterprise.alidate}
            </button>
            <button type="button">
              <i data-m={c.enterprise.e} aria-hidden="true">{c.enterprise.e}
              </i>
              <b>{c.enterprise.e}
              </b>{c.enterprise.volve}
            </button>
          </div>
        </div>
        <ol className="mwc">
          <li>
            <svg viewBox="0 0 319.5 314.8" aria-hidden="true">
              <linearGradient id="mwg0" x1="0" y1="0" x2="1" y2=".6">
                <stop stopColor="#C3D5FF" />
                <stop offset=".48" stopColor="#A9C4FF" />
                <stop offset="1" stopColor="#8FB0FE" />
              </linearGradient>
              <path fill="url(#mwg0)" d="M0.0 308.8V6.1H96.9L156.1 273.8H163.4L222.6 6.1H319.5V308.8H269.1V43.5H261.8L202.9 308.8H116.5L57.7 43.5H50.4V308.8Z" />
            </svg>
            <a className="mwi" href={href('ai-strategy')}>
              <p className="mwk">
                <b>{c.enterprise.m}
                </b>{c.enterprise.easure}
              </p>
              <h3>{c.enterprise.findWhereAIPays}
              </h3>
              <div className="mwf">
                <p className="mwt">{c.enterprise.youGet}
                </p>
                <ul className="mwd">
                  <li>{c.enterprise.aBoardReadyInvestment}
                  </li>
                  <li>{c.enterprise.aCostedStagedRoadmap}
                  </li>
                </ul>
                <span className="mwg">
                  <span>{c.enterprise.seeAIStrategy}
                  </span>
                  <b aria-hidden="true">{"→"}
                  </b>
                </span>
              </div>
            </a>
          </li>
          <li>
            <svg viewBox="351.1 0 246.2 314.8" aria-hidden="true">
              <linearGradient id="mwg1" x1="0" y1="0" x2="1" y2=".6">
                <stop stopColor="#A9C4FF" />
                <stop offset=".48" stopColor="#8DB0FE" />
                <stop offset="1" stopColor="#6C95FB" />
              </linearGradient>
              <path fill="url(#mwg1)" d="M474.2 314.8Q417.8 314.8 384.5 283.5Q351.1 252.1 351.1 193.3V121.5Q351.1 62.7 384.5 31.4Q417.8 0.0 474.2 0.0Q530.6 0.0 564.0 31.4Q597.3 62.7 597.3 121.5V193.3Q597.3 252.1 564.0 283.5Q530.6 314.8 474.2 314.8ZM474.2 268.3Q508.0 268.3 526.7 248.5Q545.4 228.7 545.4 194.9V119.9Q545.4 86.1 526.7 66.3Q508.0 46.5 474.2 46.5Q440.8 46.5 421.9 66.3Q403.0 86.1 403.0 119.9V194.9Q403.0 228.7 421.9 248.5Q440.8 268.3 474.2 268.3Z" />
            </svg>
            <a className="mwi" href={href('data-and-systems')}>
              <p className="mwk">
                <b>{c.enterprise.o}
                </b>{c.enterprise.rganise}
              </p>
              <h3>{c.enterprise.getYourDataAnd}
              </h3>
              <div className="mwf">
                <p className="mwt">{c.enterprise.youGet}
                </p>
                <ul className="mwd">
                  <li>{c.enterprise.aGovernedDataPlatform}
                  </li>
                  <li>{c.enterprise.aBaselineReportBefore}
                  </li>
                </ul>
                <span className="mwg">
                  <span>{c.enterprise.seeHowWePrepare}
                  </span>
                  <b aria-hidden="true">{"→"}
                  </b>
                </span>
              </div>
            </a>
          </li>
          <li>
            <svg viewBox="608.8 0 250.3 314.8" aria-hidden="true">
              <linearGradient id="mwg2" x1="0" y1="0" x2="1" y2=".6">
                <stop stopColor="#86A9FC" />
                <stop offset=".48" stopColor="#638DFA" />
                <stop offset="1" stopColor="#386AF8" />
              </linearGradient>
              <path fill="url(#mwg2)" d="M689.3 308.8 608.8 6.1H662.4L731.0 275.6H736.9L805.5 6.1H859.1L778.6 308.8Z" />
            </svg>
            <a className="mwi" href={href('put-ai-to-work')}>
              <p className="mwk">
                <b>{c.enterprise.v}
                </b>{c.enterprise.alidate}
              </p>
              <h3>{c.enterprise.proveItOnLive}
              </h3>
              <div className="mwf">
                <p className="mwt">{c.enterprise.youGet}
                </p>
                <ul className="mwd">
                  <li>{c.enterprise.aPilotRunningOn}
                  </li>
                  <li>{c.enterprise.aScorecardAgainstYour}
                  </li>
                </ul>
                <span className="mwg">
                  <span>{c.enterprise.seeHowWePut}
                  </span>
                  <b aria-hidden="true">{"→"}
                  </b>
                </span>
              </div>
            </a>
          </li>
          <li>
            <svg viewBox="885.0 0 195.0 314.8" aria-hidden="true">
              <linearGradient id="mwg3" x1="0" y1="0" x2="1" y2=".6">
                <stop stopColor="#1D4CD0" />
                <stop offset=".48" stopColor="#386AF8" />
                <stop offset="1" stopColor="#6C95FB" />
              </linearGradient>
              <path fill="url(#mwg3)" d="M885.0 308.8V6.1H1077.6V53.3H936.9V132.7H1065.4V179.9H936.9V261.6H1080.0V308.8Z" />
            </svg>
            <a className="mwi" href={href('run-and-scale')}>
              <p className="mwk">
                <b>{c.enterprise.e}
                </b>{c.enterprise.volve}
              </p>
              <h3>
                <span>{c.enterprise.scaleWhatWorks}
                </span>{" "}
                <span>{c.enterprise.theImpact}
                </span>
              </h3>
              <div className="mwf">
                <p className="mwt">{c.enterprise.youGet}
                </p>
                <ul className="mwd">
                  <li>{c.enterprise.aIRolledOutTeam}
                  </li>
                  <li>{c.enterprise.regularReviewsOfCost}
                  </li>
                </ul>
                <span className="mwg">
                  <span>{c.enterprise.seeHowWeRun}
                  </span>
                  <b aria-hidden="true">{"→"}
                  </b>
                </span>
              </div>
            </a>
          </li>
        </ol>
        {/* phones: one step at a time; the script writes the name of the next step after "Next:" */}
        <div className="mwb"><NextButton className="mwx" words={c.enterprise.next} data-last={c.enterprise.backTo} hidden /></div>
        <div className="obl">
          <p>{c.enterprise.payForValue}
          </p>
          <a className="lk" href={href('how-we-work', 'obp')}>
            <span>{c.enterprise.outcomeBasedPricing}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>
      </div>
    </section>
  );
}
