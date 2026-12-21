/* data-and-systems · mobile · section "ready". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Ready() {
  return (
    <section className="s gy" id="ready" data-ch="Is your data ready?">{" "}
      <span className="anc" id="signs" aria-hidden="true" />{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.signs.theReadinessGap}
          </span>
          <h2 className="h2 kt">{c.signs.aIRarelyFailsBecause}
          </h2>
          <p className="ld rv">{c.ready.itFailsWhenIt}
          </p>
        </div>{" "}
        <div className="sg rv" id="sg">{" "}
          <div className="sg-h">
            <div>
              <span className="lab">{c.ready.soundsFamiliarTickWhats}
              </span>
              <b id="sgr" aria-live="polite">{c.ready.signsYourDataNeeds}
              </b>
            </div>
            <span className="sg-m" aria-hidden="true">
              <svg viewBox="0 0 56 56">
                <circle className="tr" cx="28" cy="28" r="24" />
                <circle className="pr" cx="28" cy="28" r="24" />
              </svg>
              <b>
                <span id="sgn">{"0"}
                </span>
                <small>{c.ready.s5}
                </small>
              </b>
            </span>
          </div>{" "}
          <label className="fk">
            <input type="checkbox" />
            <span className="cbx">
              <svg viewBox="0 0 12 12">
                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
              </svg>
            </span>
            <span>{c.signs.twoReportsGiveDifferent}
            </span>
          </label>{" "}
          <label className="fk">
            <input type="checkbox" />
            <span className="cbx">
              <svg viewBox="0 0 12 12">
                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
              </svg>
            </span>
            <span>{c.signs.theSameCustomerAppears}
            </span>
          </label>{" "}
          <label className="fk">
            <input type="checkbox" />
            <span className="cbx">
              <svg viewBox="0 0 12 12">
                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
              </svg>
            </span>
            <span>{c.ready.anAITestWorked}
            </span>
          </label>{" "}
          <label className="fk">
            <input type="checkbox" />
            <span className="cbx">
              <svg viewBox="0 0 12 12">
                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
              </svg>
            </span>
            <span>{c.signs.teamsExportDataTo}
            </span>
          </label>{" "}
          <label className="fk">
            <input type="checkbox" />
            <span className="cbx">
              <svg viewBox="0 0 12 12">
                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
              </svg>
            </span>
            <span>{c.signs.nobodyCanSayWho}
            </span>
          </label>{" "}
          <div className="sg-f">
            <b data-od="">{c.ready.s60}
            </b>
            <p>{c.ready.ofAIProjectsWithout}{" "}
              <a className="rk-il" href="https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk">{c.ready.gartnerPredicts}
              </a>
            </p>
          </div>{" "}
        </div>{" "}
        <div className="rm" id="rmean">
          <span className="eb rv">{c.ready.whatReadyMeans}
          </span>
          <h3 className="h3b rv">{c.ready.readyIsCheckedNot}
          </h3>
          <p className="ld rv">{c.ready.notPerfectGoodEnough}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="ctr" id="ctr">{" "}
        <article className="cc">
          <div className="cc-t">
            <span className="cc-n">{"01"}
            </span>
            <span className="cst">
              <i>{c.ready.toCheck}
              </i>
              <i>
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.proof.confirmed}
              </i>
            </span>
          </div>
          <h3>{c.ready.dataIsReachable}
          </h3>
          <p>{c.ready.aICanGetThe}
          </p>
          <div className="ev">
            <span>{c.ready.evidenceYouKeep}
            </span>
            <p>{c.ready.aSourceMapAnd}
            </p>
          </div>
        </article>{" "}
        <article className="cc">
          <div className="cc-t">
            <span className="cc-n">{"02"}
            </span>
            <span className="cst">
              <i>{c.ready.toCheck}
              </i>
              <i>
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.proof.confirmed}
              </i>
            </span>
          </div>
          <h3>{c.ready.numbersAreAgreed}
          </h3>
          <p>{c.ready.eachKeyMetricHas}
          </p>
          <div className="ev">
            <span>{c.ready.evidenceYouKeep}
            </span>
            <p>{c.ready.aSignedOffMetric}
            </p>
          </div>
        </article>{" "}
        <article className="cc">
          <div className="cc-t">
            <span className="cc-n">{"03"}
            </span>
            <span className="cst">
              <i>{c.ready.toCheck}
              </i>
              <i>
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.proof.confirmed}
              </i>
            </span>
          </div>
          <h3>{c.ready.dataIsProtected}
          </h3>
          <p>{c.ready.sensitiveFieldsAreMasked}
          </p>
          <div className="ev">
            <span>{c.ready.evidenceYouKeep}
            </span>
            <p>{c.ready.anAccessAndData}
            </p>
          </div>
        </article>{" "}
        <article className="cc">
          <div className="cc-t">
            <span className="cc-n">{"04"}
            </span>
            <span className="cst">
              <i>{c.ready.toCheck}
              </i>
              <i>
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.proof.confirmed}
              </i>
            </span>
          </div>
          <h3>{c.ready.systemsConnect}
          </h3>
          <p>{c.ready.aICanReadFrom}
          </p>
          <div className="ev">
            <span>{c.ready.evidenceYouKeep}
            </span>
            <p>{c.ready.integrationTestsOnLive}
            </p>
          </div>
        </article>{" "}
        <article className="cc">
          <div className="cc-t">
            <span className="cc-n">{"05"}
            </span>
            <span className="cst">
              <i>{c.ready.toCheck}
              </i>
              <i>
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.proof.confirmed}
              </i>
            </span>
          </div>
          <h3>{c.ready.someoneOwnsIt}
          </h3>
          <p>{c.ready.aNamedOwnerFor}
          </p>
          <div className="ev">
            <span>{c.ready.evidenceYouKeep}
            </span>
            <p>{c.ready.anOwnershipAndHandover}
            </p>
          </div>
        </article>{" "}
      </div>{" "}
      <div className="w">{" "}
        <div className="gate" id="gate">{" "}
          <div className="gate-b" role="tablist" aria-label={c.ready.theFiveChecks}>
            <button type="button" role="tab" aria-label={c.ready.dataIsReachable}>
              <i />
            </button>
            <button type="button" role="tab" aria-label={c.ready.numbersAreAgreed}>
              <i />
            </button>
            <button type="button" role="tab" aria-label={c.ready.dataIsProtected}>
              <i />
            </button>
            <button type="button" role="tab" aria-label={c.ready.systemsConnect}>
              <i />
            </button>
            <button type="button" role="tab" aria-label={c.ready.someoneOwnsIt}>
              <i />
            </button>
          </div>{" "}
          <div className="gate-r">
            <p className="gate-k">
              <b id="gaten">{c.ready.s0Of5}
              </b>{" "}
              <span id="gatek">{c.ready.confirmedSwipeToCheck}
              </span>
            </p>
            <a className="tl" href="/ai-transformation/put-ai-to-work">
              <span>{c.ready.thenPutAITo}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
