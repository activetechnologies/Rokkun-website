/* put-ai-to-work · desktop · section "score". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';
import Decide from './Decide';

const c = content.sections;

export default function Score() {
  return (
    <section className="sec" id="score">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head st-head">
          <div>
            <p className="eb" data-rv="">{c.prove.proveAndDecide}
            </p>
            <h2 className="h2" data-rv="">{c.score.judgedOnCostPer}
            </h2>
          </div>
          <p className="st-lead" data-rv="">{c.prove.targetsAreSetBefore}
          </p>
        </div>{" "}
        <div className="sc card" id="sc" aria-label={c.score.illustrationAPilotScorecard}>{" "}
          <div className="sc-m">{" "}
            <p className="sc-h">
              <span>
                <b>{c.score.pilotScorecard}
                </b>{" "}{c.score.exampleUseCase}
              </span>
              <em>{c.flow.illustration}
              </em>
            </p>{" "}
            <p className="sc-k">
              <span>
                <i className="k0" />{c.score.baseline}
              </span>
              <span>
                <i className="k1" />{c.score.pilot}
              </span>
              <span>
                <i className="k2" />{c.score.target}
              </span>
            </p>{" "}
            <ol>
              <li style={{ "--sb": "100%", "--sp": "46%", "--st": "60%", "--d": "0ms" }}>
                <div className="sc-l">
                  <b>{c.score.handlingTimePerCase}
                  </b>
                  <small>{c.score.lowerIsBetter}
                  </small>
                </div>
                <div className="sc-b">
                  <span className="b0" />
                  <span className="b1" />
                  <span className="tg" />
                </div>
                <span className="sc-s">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.score.met}
                </span>
              </li>
              <li style={{ "--sb": "100%", "--sp": "52%", "--st": "70%", "--d": "260ms" }}>
                <div className="sc-l">
                  <b>{c.score.correctionRate}
                  </b>
                  <small>{c.score.lowerIsBetter}
                  </small>
                </div>
                <div className="sc-b">
                  <span className="b0" />
                  <span className="b1" />
                  <span className="tg" />
                </div>
                <span className="sc-s">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.score.met}
                </span>
              </li>
              <li style={{ "--sb": "100%", "--sp": "34%", "--st": "45%", "--d": "520ms" }}>
                <div className="sc-l">
                  <b>{c.score.casesThatNeedStaff}
                  </b>
                  <small>{c.score.lowerIsBetter}
                  </small>
                </div>
                <div className="sc-b">
                  <span className="b0" />
                  <span className="b1" />
                  <span className="tg" />
                </div>
                <span className="sc-s">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.score.met}
                </span>
              </li>
              <li style={{ "--sb": "100%", "--sp": "58%", "--st": "70%", "--d": "780ms" }}>
                <div className="sc-l">
                  <b>{c.score.costPerCorrectOutcome}
                  </b>
                  <small>{c.score.lowerIsBetter}
                  </small>
                </div>
                <div className="sc-b">
                  <span className="b0" />
                  <span className="b1" />
                  <span className="tg" />
                </div>
                <span className="sc-s">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.score.met}
                </span>
              </li>
              <li style={{ "--sb": "8%", "--sp": "86%", "--st": "75%", "--d": "1040ms" }}>
                <div className="sc-l">
                  <b>{c.score.useByThePilot}
                  </b>
                  <small>{c.score.higherIsBetter}
                  </small>
                </div>
                <div className="sc-b">
                  <span className="b0" />
                  <span className="b1" />
                  <span className="tg" />
                </div>
                <span className="sc-s">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.score.met}
                </span>
              </li>
            </ol>{" "}
          </div>{" "}
          <div className="sc-g">{" "}
            <p className="sc-gt">{c.score.beforeItScalesFour}
            </p>{" "}
            <ul>
              <li>
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>{c.score.agreedTargetsMet}
              </li>
              <li>
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>{c.score.controlsSignedOff}
              </li>
              <li>
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>{c.score.costPerCorrectOutcome2}
              </li>
            </ul>{" "}
            <span className="sc-ok">
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
              </svg>{c.score.rOIProven}
            </span>{" "}
          </div>{" "}
        </div>{" "}
        <Decide />{" "}
      </div>{" "}
    </section>
  );
}
