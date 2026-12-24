/* cybersecurity-ai-security · desktop · section "problem". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';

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
            <h2 className="h2" data-rv="">{c.problem.aIMadeAttacksCheap}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.problem.mostFoundersAndCTOs}
          </p>
        </div>{" "}
        <div className="mg4 ae-mg" data-stagger="">
          <div className="qc">
            <small>{"01"}
            </small>
            <h3>{c.problem.theBigDealWaits}
            </h3>
            <p className="mt">{c.problem.aLargeCustomerAsks}
            </p>
            <a className="mfit" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.passTheSecurityReview}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"02"}
            </small>
            <h3>{c.problem.attacksThatNoLonger}
            </h3>
            <p className="mt">{c.problem.aIWritesPhishingIn}
            </p>
            <a className="mfit" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.secureTheProduct}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"03"}
            </small>
            <h3>{c.problem.anAIFeatureNobody}
            </h3>
            <p className="mt">{c.problem.theAssistantCanBe}
            </p>
            <a className="mfit" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.secureYourAI}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"04"}
            </small>
            <h3>{c.problem.securityThatBelongsTo}
            </h3>
            <p className="mt">{c.problem.secretsSitInThe}
            </p>
            <a className="mfit" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.secureTheProduct}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
        </div>{" "}
        <p className="rk-call dt-call" data-call="">{c.problem.makeAttacksExpensiveShip}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
