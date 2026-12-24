/* build-ai-first-software · mobile · section "ai". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Ai() {
  return (
    <section className="s gy" id="ai" data-ch="Lower risk">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.ai.lowerRisk}
          </span>
          <h2 className="h2 kt">{c.ai.writingCodeIsEasy}
          </h2>
          <p className="ld rv st-lead">{c.ai.theRiskIsWhat}
          </p>
        </div>{" "}
        <div className="vs5 rv" id="vs5" data-unique="">{" "}
          <p className="vs5-h">{c.ai.whosThereWhenIt2}
          </p>{" "}
          <div className="vs5-sg" role="tablist" aria-label={c.ai.compareRokkunWith}>
            <button type="button" role="tab" aria-selected="true" data-k="0" aria-label={c.ai.aFreelancer}>{c.ai.freelancer}
            </button>
            <button type="button" role="tab" aria-selected="false" data-k="1" aria-label={`${c.ai.ownTeam}: ${c.ai.yourOwnSmallTeam}`}>{c.ai.ownTeam}
            </button>
            <button type="button" role="tab" aria-selected="false" data-k="2" aria-label={c.ai.aGlobalConsultancy}>{c.ai.consultancy}
            </button>
            <i aria-hidden="true" />
          </div>{" "}
          <div className="vs5-hd" aria-hidden="true">
            <span id="vs5w">{c.ai.aFreelancer}
            </span>
            <span>{c.ai.rokkun}
            </span>
          </div>{" "}
          <ul className="vs5-l" aria-live="polite">
            <li>
              <p className="vs5-q">{c.ai.whoResponds}
              </p>
              <div className="vs5-c">
                <div className="vs5-o">
                  <span className="xk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                    </svg>
                  </span>
                  <p>
                    <span data-k="0">{c.ai.onlyThemWhenTheyre}
                    </span>
                    <span data-k="1" hidden>{c.ai.theOnePersonWho}
                    </span>
                    <span data-k="2" hidden>{c.ai.aSupportDeskThen}
                    </span>
                  </p>
                </div>
                <div className="vs5-r">
                  <span className="ck" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </span>
                  <p>{c.ai.seniorEngineersWhoKnow}
                  </p>
                </div>
              </div>
            </li>
            <li>
              <p className="vs5-q">{c.ai.ifAKeyPerson}
              </p>
              <div className="vs5-c">
                <div className="vs5-o">
                  <span className="xk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                    </svg>
                  </span>
                  <p>
                    <span data-k="0">{c.ai.theKnowledgeLeavesWith}
                    </span>
                    <span data-k="1" hidden>{c.ai.workStopsUntilYou}
                    </span>
                    <span data-k="2" hidden>{c.ai.replacedAtEnterpriseRates}
                    </span>
                  </p>
                </div>
                <div className="vs5-r">
                  <span className="ck" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </span>
                  <p>{c.ai.aTeamOf100}
                  </p>
                </div>
              </div>
            </li>
            <li>
              <p className="vs5-q">{c.ai.recoveryPlan}
              </p>
              <div className="vs5-c">
                <div className="vs5-o">
                  <span className="xk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                    </svg>
                  </span>
                  <p>
                    <span data-k="0">{c.ai.rarelyWritten}
                    </span>
                    <span data-k="1" hidden>{c.ai.writtenAfterTheFirst}
                    </span>
                    <span data-k="2" hidden>{c.ai.formalSizedForLarge}
                    </span>
                  </p>
                </div>
                <div className="vs5-r">
                  <span className="ck" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </span>
                  <p>{c.ai.backupsAndRollbackTested}
                  </p>
                </div>
              </div>
            </li>
            <li>
              <p className="vs5-q">{c.ai.support}
              </p>
              <div className="vs5-c">
                <div className="vs5-o">
                  <span className="xk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                    </svg>
                  </span>
                  <p>
                    <span data-k="0">{c.ai.bestEffort}
                    </span>
                    <span data-k="1" hidden>{c.ai.officeHours}
                    </span>
                    <span data-k="2" hidden>{c.ai.contractedPricedForThe}
                    </span>
                  </p>
                </div>
                <div className="vs5-r">
                  <span className="ck" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </span>
                  <p>{c.ai.sLAsAgreedPerSystem}
                  </p>
                </div>
              </div>
            </li>
          </ul>{" "}
        </div>{" "}
        <p className="vs5-n rv">
          <b>{c.ai.yourBusinessIsntBuilding}
          </b>{" "}{c.ai.oursIs}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
