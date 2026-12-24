/* product-engineering · desktop · section "problem". Words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';

const c = content.sections;

export default function Problem() {
  return (
    <section className="sec grey" id="problem">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.problem.whereStartupsGetStuck}
            </p>
            <h2 className="h2" data-rv="">{c.problem.theRoadmapIsGrowing}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.problem.mostFoundersAndCTOs}
          </p>
        </div>{" "}
        <div className="mg4 ae-mg" data-stagger="">
          <div className="qc">
            <small>{"01"}
            </small>
            <h3>{c.problem.aProductToLaunch}
            </h3>
            <p className="mt">{c.problem.investorsWantADate}
            </p>
            <a className="mfit" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.buildYourProduct}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"02"}
            </small>
            <h3>{c.problem.aRoadmapBiggerThan}
            </h3>
            <p className="mt">{c.problem.featuresQueueUpWhile}
            </p>
            <a className="mfit" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.scaleTheProduct}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"03"}
            </small>
            <h3>{c.problem.aCodebaseThatSlows}
            </h3>
            <p className="mt">{c.problem.eachChangeBreaksSomething}
            </p>
            <a className="mfit" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.reEngineerIt}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"04"}
            </small>
            <h3>{c.problem.customersNowExpectAI}
            </h3>
            <p className="mt">{c.problem.theProductWorksAnd}
            </p>
            <a className="mfit" href="/tech-startups/ai-engineering">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.aIEngineering}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
        </div>{" "}
        <p className="rk-call dt-call" data-call="">{c.problem.speedNowAndCode}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
