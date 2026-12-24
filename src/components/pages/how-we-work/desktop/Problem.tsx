/* how-we-work · desktop · section "problem". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Problem() {
  return (
    <section className="sec grey" id="problem">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.problem.whatWeHoldTo}
            </p>
            <h2 className="h2" data-rv="">{c.problem.fourHabitsBehindEvery}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.problem.whetherYouAreTransforming}
          </p>
        </div>{" "}
        <div className="hwh" id="hwh" data-stagger="">
          <article className="hwh-c">
            <span className="hwh-n" aria-hidden="true">{"01"}
            </span>
            <h3>{c.problem.theProblemBeforeThe}
            </h3>
            <p>{c.problem.weAgreeTheReal}
            </p>
            <a className="hwh-l" href="#move">
              <span>{c.problem.seeItInRokkun}
              </span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="hwh-c">
            <span className="hwh-n" aria-hidden="true">{"02"}
            </span>
            <h3>{c.problem.noMetricNoBuild}
            </h3>
            <p>{c.problem.everyPieceOfAI}
            </p>
            <a className="hwh-l" href="#move">
              <span>{c.problem.seeItInRokkun}
              </span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="hwh-c">
            <span className="hwh-n" aria-hidden="true">{"03"}
            </span>
            <h3>{c.problem.aIDraftsEngineersDecide}
            </h3>
            <p>{c.problem.aISpeedsUpCode}
            </p>
            <a className="hwh-l" href="#checks">
              <span>{c.problem.seeItInEvery}
              </span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="hwh-c">
            <span className="hwh-n" aria-hidden="true">{"04"}
            </span>
            <h3>{c.problem.yoursFromTheFirst}
            </h3>
            <p>{c.problem.codeLivesInYour}
            </p>
            <a className="hwh-l" href="#own">
              <span>{c.problem.seeItInWhat}
              </span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
        </div>{" "}
        <p className="dt-call" data-call="">{c.problem.wellTellYouWhat}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
