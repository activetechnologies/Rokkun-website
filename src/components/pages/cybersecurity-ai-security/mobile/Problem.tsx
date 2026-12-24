/* cybersecurity-ai-security · mobile · section "problem". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';

const c = content.sections;

export default function Problem() {
  return (
    <section className="s gy" id="problem" data-ch="Where startups get stuck">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.problem.whereStartupsGetStuck}
          </span>
          <h2 className="h2 kt">{c.problem.aIMadeAttacksCheap}
          </h2>
          <p className="ld rv st-lead">{c.problem.mostFoundersAndCTOs}
          </p>
        </div>{" "}
        <div className="stk" id="stk">
          <article className="sc" style={{ "--i": "0" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0104}
              </small>
            </div>
            <h3>{c.problem.theBigDealWaits}
            </h3>
            <p>{c.problem.aLargeCustomerAsks}
            </p>
            <a className="sc-f" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.passTheSecurityReview}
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
            <h3>{c.problem.attacksThatNoLonger}
            </h3>
            <p>{c.problem.aIWritesPhishingIn}
            </p>
            <a className="sc-f" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.secureTheProduct}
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
            <h3>{c.problem.anAIFeatureNobody}
            </h3>
            <p>{c.problem.theAssistantCanBe}
            </p>
            <a className="sc-f" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.secureYourAI}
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
            <h3>{c.problem.securityThatBelongsTo}
            </h3>
            <p>{c.problem.secretsSitInThe}
            </p>
            <a className="sc-f" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.secureTheProduct}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
        </div>{" "}
        <p className="dcl rv">
          <span>{c.problem.makeAttacksExpensiveShip}
          </span>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
