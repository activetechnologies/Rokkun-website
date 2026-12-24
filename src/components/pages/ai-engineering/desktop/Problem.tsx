/* ai-engineering · desktop · section "problem". Words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Problem() {
  return (
    <section className="sec grey" id="problem">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.problem.theGapAfterThe}
            </p>
            <h2 className="h2" data-rv="">{c.problem.theDemoWorkedReal}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.problem.aIFeaturesRarelyFail}
          </p>
        </div>{" "}
        <div className="mg4 ae-mg" data-stagger="">
          <div className="qc">
            <small>{"01"}
            </small>
            <h3>{c.problem.aNewAINative}
            </h3>
            <p className="mt">{c.problem.aIIsTheProduct}
            </p>
            <a className="mfit" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.buildAINative}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"02"}
            </small>
            <h3>{c.problem.aFeaturePromisedTo}
            </h3>
            <p className="mt">{c.problem.salesPromisedItIt}
            </p>
            <a className="mfit" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.addAIToYour}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"03"}
            </small>
            <h3>{c.problem.aPrototypeThatBreaks}
            </h3>
            <p className="mt">{c.problem.itShinesOnClean}
            </p>
            <a className="mfit" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.prototypeToProduction}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"04"}
            </small>
            <h3>{c.problem.aTeamThatMust}
            </h3>
            <p className="mt">{c.problem.yourEngineersOwnThe}
            </p>
            <a className="mfit" href="#feature">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.seeWhatWeTake}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
        </div>{" "}
        <p className="rk-call dt-call" data-call="">{c.problem.whatSeparatesYourDemo}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
