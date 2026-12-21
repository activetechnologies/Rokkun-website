/* how-we-work · mobile · section "problem". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Problem() {
  return (
    <section className="s gy" id="problem" data-ch="What we hold to">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.problem.whatWeHoldTo}
          </span>
          <h2 className="h2 kt">{c.problem.fourHabitsBehindEvery}
          </h2>
          <p className="ld rv">{c.problem.whetherYouAreTransforming}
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
        <p className="dcl rv">
          <span>{c.problem.wellTellYouWhat}
          </span>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
