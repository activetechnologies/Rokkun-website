/* ai-engineering · mobile · section "problem". Words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Problem() {
  return (
    <section className="s gy" id="problem" data-ch="The gap after the demo">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.problem.theGapAfterThe}
          </span>
          <h2 className="h2 kt">{c.problem.theDemoWorkedReal}
          </h2>
          <p className="ld rv st-lead">{c.problem.aIFeaturesRarelyFail}
          </p>
        </div>{" "}
        <div className="stk" id="stk">
          <article className="sc" style={{ "--i": "0" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0104}
              </small>
            </div>
            <h3>{c.problem.aNewAINative}
            </h3>
            <p>{c.problem.aIIsTheProduct}
            </p>
            <a className="sc-f" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.buildAINative}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="sc" style={{ "--i": "1" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0204}
              </small>
            </div>
            <h3>{c.problem.aFeaturePromisedTo}
            </h3>
            <p>{c.problem.salesPromisedItIt}
            </p>
            <a className="sc-f" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.addAIToYour}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="sc" style={{ "--i": "2" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0304}
              </small>
            </div>
            <h3>{c.problem.aPrototypeThatBreaks}
            </h3>
            <p>{c.problem.itShinesOnClean}
            </p>
            <a className="sc-f" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.prototypeToProduction}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="sc" style={{ "--i": "3" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0404}
              </small>
            </div>
            <h3>{c.problem.aTeamThatMust}
            </h3>
            <p>{c.problem.yourEngineersOwnThe}
            </p>
            <a className="sc-f" href="#feature">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.seeWhatWeTake}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
        </div>{" "}
        <p className="dcl rv">
          <span>{c.problem.whatSeparatesYourDemo}
          </span>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
