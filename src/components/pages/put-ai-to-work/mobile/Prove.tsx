/* put-ai-to-work · mobile · section "prove". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Prove() {
  return (
    <section className="s wh" id="prove" data-ch="Prove and decide">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.prove.proveAndDecide}
          </span>
          <h2 className="h2 kt">{c.score.judgedOnCostPer}
          </h2>
          <p className="ld rv">{c.prove.weAgreeATarget}
          </p>
        </div>{" "}
        <div className="sc2 rv" id="sc2">{" "}
          <p className="sc2-h">
            <span>
              <b>{c.score.pilotScorecard}
              </b>{" "}{c.prove.example}
            </span>
            <em>{c.flow.illustration}
            </em>
          </p>{" "}
          <p className="sc2-k">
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
            <li style={{ "--sp": "46%", "--st": "60%", "--d": "0ms" }}>
              <div className="sc2-l">
                <b>{c.score.handlingTimePerCase}
                </b>
                <small>{c.score.lowerIsBetter}
                </small>
              </div>
              <span className="sc2-s">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.score.met}
              </span>
              <div className="sc2-b">
                <i className="bb0" />
                <i className="bb1" />
                <i className="btg" />
              </div>
            </li>
            <li style={{ "--sp": "52%", "--st": "70%", "--d": "220ms" }}>
              <div className="sc2-l">
                <b>{c.score.correctionRate}
                </b>
                <small>{c.score.lowerIsBetter}
                </small>
              </div>
              <span className="sc2-s">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.score.met}
              </span>
              <div className="sc2-b">
                <i className="bb0" />
                <i className="bb1" />
                <i className="btg" />
              </div>
            </li>
            <li style={{ "--sp": "34%", "--st": "45%", "--d": "440ms" }}>
              <div className="sc2-l">
                <b>{c.score.casesThatNeedStaff}
                </b>
                <small>{c.score.lowerIsBetter}
                </small>
              </div>
              <span className="sc2-s">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.score.met}
              </span>
              <div className="sc2-b">
                <i className="bb0" />
                <i className="bb1" />
                <i className="btg" />
              </div>
            </li>
            <li style={{ "--sp": "58%", "--st": "70%", "--d": "660ms" }}>
              <div className="sc2-l">
                <b>{c.score.costPerCorrectOutcome}
                </b>
                <small>{c.score.lowerIsBetter}
                </small>
              </div>
              <span className="sc2-s">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.score.met}
              </span>
              <div className="sc2-b">
                <i className="bb0" />
                <i className="bb1" />
                <i className="btg" />
              </div>
            </li>
            <li style={{ "--sp": "86%", "--st": "75%", "--d": "880ms" }}>
              <div className="sc2-l">
                <b>{c.score.useByThePilot}
                </b>
                <small>{c.score.higherIsBetter}
                </small>
              </div>
              <span className="sc2-s">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.score.met}
              </span>
              <div className="sc2-b">
                <i className="bb0" />
                <i className="bb1" />
                <i className="btg" />
              </div>
            </li>
          </ol>{" "}
          <div className="sc2-g">
            <p>{c.score.beforeItScalesFour}
            </p>
            <ul>
              <li>
                <span className="ck">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.score.agreedTargetsMet}
              </li>
              <li>
                <span className="ck">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.score.controlsSignedOff}
              </li>
              <li>
                <span className="ck">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.score.costPerCorrectOutcome2}
              </li>
            </ul>
            <span className="sc2-ok" id="sc2ok">
              <svg viewBox="0 0 12 12">
                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
              </svg>
              <span>{c.score.rOIProven}
              </span>
            </span>
          </div>{" "}
        </div>{" "}
        <p className="cpc rv">
          <b>{c.score.costPerCorrectOutcome}
          </b>{" "}{c.prove.isEverythingItCosts}
        </p>{" "}
        <div className="fo3 rv" id="fk">{" "}
          <p className="lab">{c.prove.atTheEndOf}
          </p>{" "}
          <div className="fo3-o go">
            <span className="fo3-t">
              <svg viewBox="0 0 12 12">
                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
              </svg>{c.decide.targetsMet}
            </span>
            <h3>{c.decide.scaleIt}
            </h3>
            <p>{c.decide.takeTheUseCase}
            </p>
            <a className="tl" href="/ai-transformation/run-and-scale">
              <span>{c.decide.runAndScale}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>{" "}
          <div className="fo3-o no">
            <span className="fo3-t">
              <svg viewBox="0 0 12 12">
                <circle cx="5.2" cy="5.2" r="3.2" />
                <path d="m7.6 7.6 2.6 2.6" />
              </svg>{c.decide.targetsMissed}
            </span>
            <h3>{c.decide.seeExactlyWhy}
            </h3>
            <p>{c.decide.theDataTheModel}
            </p>
          </div>{" "}
        </div>{" "}
        <p className="fo3-n rv">{c.decide.onceTargetsAreMet}
        </p>{" "}
        <div className="xps rv">{" "}
          <div className="xp">
            <button type="button" aria-expanded="false">{c.top.whatYouOwn}
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="cl">
              <div>
                <ul className="own3">
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.decide.testSetFromYour}
                  </li>
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.decide.testResults}
                  </li>
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.decide.shadowComparisonAIAnd}
                  </li>
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.decide.codeAndVersionedPrompts}
                  </li>
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.decide.deploymentPipeline}
                  </li>
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.decide.pilotDashboard}
                  </li>
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.decide.runbooks}
                  </li>
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.decide.pilotReport}
                  </li>
                </ul>
              </div>
            </div>
          </div>{" "}
          <div className="xp">
            <button type="button" aria-expanded="false">{c.decide.whatWeNeedFrom}
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="cl">
              <div>
                <p>{c.decide.aBusinessOwnerA}
                </p>
              </div>
            </div>
          </div>{" "}
          <div className="xp">
            <button type="button" aria-expanded="false">{c.decide.whatComesNext}
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="cl">
              <div>
                <p>{c.prove.rolloutToMoreTeams}
                </p>
                <a className="tl" href="/ai-transformation/run-and-scale">
                  <span>{c.prove.seeRunAndScale}
                  </span>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </a>
              </div>
            </div>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
