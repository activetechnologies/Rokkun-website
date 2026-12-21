/* how-we-work · mobile · section "ways". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Ways() {
  return (
    <section className="s gy" id="ways" data-ch="Ways to work">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.ways.waysToWorkWith}
          </span>
          <h2 className="h2 kt">{c.ways.fourWaysToWork}
          </h2>
          <p className="ld rv">{c.ways.fourWaysToWork2}
          </p>
        </div>{" "}
        <div className="rk-ct rv">
          <div className="rk-ct-tr" tabIndex={-1} aria-label={c.ways.fourWaysToWork3}>
            <article className="rk-ct-c" data-k="0">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"01"}
                  </b>{" "}{c.move.s04}
                  <em className="rk-ct-tg">{c.ways.forAITransformation}
                  </em>
                </p>
                <p className="wcm-w">{c.ways.growingEnterprises}
                </p>
                <h3>{c.ways.outcomeBased}
                </h3>
                <p className="rk-ct-d">{c.ways.youPayForAgents}
                </p>
                <div className="wcm-x">
                  <p className="wcm-b">
                    <small>{c.ways.howItsBilled}
                    </small>
                    <b>{c.ways.perAgentAndONICX}
                    </b>
                  </p>
                  <dl className="wcm-dl">
                    <div>
                      <dt>{c.ways.bestWhen}
                      </dt>
                      <dd>{c.ways.youAreTransformingThe}
                      </dd>
                    </div>
                    <div>
                      <dt>{c.ways.youEndWith}
                      </dt>
                      <dd>{c.ways.agentsInProductionEach}
                      </dd>
                    </div>
                  </dl>
                  <a className="wcm-l" href="#obp">
                    <span>{c.ways.howOutcomeBasedPricing}
                    </span>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="1">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"02"}
                  </b>{" "}{c.move.s04}
                </p>
                <p className="wcm-w">{c.ways.aDefinedScope}
                </p>
                <h3>{c.ways.fixedScopeProject}
                </h3>
                <p className="rk-ct-d">{c.ways.scopeTimelineAndPrice}
                </p>
                <div className="wcm-x">
                  <p className="wcm-b">
                    <small>{c.ways.howItsBilled}
                    </small>
                    <b>{c.ways.fixedFeeByMilestone}
                    </b>
                  </p>
                  <dl className="wcm-dl">
                    <div>
                      <dt>{c.ways.bestWhen}
                      </dt>
                      <dd>{c.ways.youKnowWhatYou}
                      </dd>
                    </div>
                    <div>
                      <dt>{c.ways.youEndWith}
                      </dt>
                      <dd>{c.ways.softwareInProductionAll}
                      </dd>
                    </div>
                  </dl>
                  <a className="wcm-l" href="/tech-startups/product-and-software-engineering">
                    <span>{c.ways.productAndSoftwareEngineering}
                    </span>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="2">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"03"}
                  </b>{" "}{c.move.s04}
                </p>
                <p className="wcm-w">{c.ways.aMovingRoadmap}
                </p>
                <h3>{c.ways.timeAndMaterials}
                </h3>
                <p className="rk-ct-d">{c.ways.sprintBySprintWith}
                </p>
                <div className="wcm-x">
                  <p className="wcm-b">
                    <small>{c.ways.howItsBilled}
                    </small>
                    <b>{c.ways.actualEffortPerSprint}
                    </b>
                  </p>
                  <dl className="wcm-dl">
                    <div>
                      <dt>{c.ways.bestWhen}
                      </dt>
                      <dd>{c.ways.theRoadmapIsMoving}
                      </dd>
                    </div>
                    <div>
                      <dt>{c.ways.youEndWith}
                      </dt>
                      <dd>{c.ways.whateverEachSprintShips}
                      </dd>
                    </div>
                  </dl>
                  <a className="wcm-l" href="#faq-3">
                    <span>{c.ways.howWePriceThe}
                    </span>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="3">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"04"}
                  </b>{" "}{c.move.s04}
                </p>
                <p className="wcm-w">{c.ways.yourTeamMoreEngineers}
                </p>
                <h3>{c.ways.dedicatedTeam}
                </h3>
                <p className="rk-ct-d">{c.ways.seniorEngineersInsideYour}
                </p>
                <div className="wcm-x">
                  <p className="wcm-b">
                    <small>{c.ways.howItsBilled}
                    </small>
                    <b>{c.ways.monthlyPerEngineer}
                    </b>
                  </p>
                  <dl className="wcm-dl">
                    <div>
                      <dt>{c.ways.bestWhen}
                      </dt>
                      <dd>{c.ways.youWantToLead}
                      </dd>
                    </div>
                    <div>
                      <dt>{c.ways.youEndWith}
                      </dt>
                      <dd>{c.ways.aTeamThatShips}
                      </dd>
                    </div>
                  </dl>
                  <a className="wcm-l" href="/tech-startups/remote-engineering-teams">
                    <span>{c.ways.remoteTeams}
                    </span>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          </div>
          <div className="rk-ct-ctl">
            <button type="button" className="rk-ct-pv" aria-label={c.move.previous}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 8H3M7 4L3 8l4 4" />
              </svg>
            </button>
            <button type="button" className="rk-ct-nx" aria-label={c.move.next}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
            <span className="rk-ct-cn">{c.move.s1Of4}
            </span>
          </div>
        </div>{" "}
        <div className="obp" id="obp" data-s="y">{" "}
          <div className="obp-l">
            <span className="obp-tag">{c.ways.forGrowingEnterprisesOn}
            </span>
            <h3>{c.ways.howOutcomeBasedPricing}
            </h3>
            <p className="obp-p">{c.ways.whenWeTakeYou}
            </p>
            <ol className="obp-s">
              <li>
                <span className="obp-n">{"01"}
                </span>
                <div>
                  <b>{c.ways.pricedLayerByLayer}
                  </b>
                  <p>{c.ways.eachLayerOfRokkun}
                  </p>
                </div>
              </li>
              <li>
                <span className="obp-n">{"02"}
                </span>
                <div>
                  <b>{c.ways.spreadOver24Months}
                  </b>
                  <p>{c.ways.theCostOfEach}
                  </p>
                </div>
              </li>
              <li>
                <span className="obp-n">{"03"}
                </span>
                <div>
                  <b>{c.ways.checkedAtMonthThree}
                  </b>
                  <p>{c.ways.ifAnAgentHasnt}
                  </p>
                </div>
              </li>
            </ol>
          </div>{" "}
          <div className="obp-v">{" "}
            <div className="obp-seg" role="radiogroup" aria-label={c.ways.showWhatHappens}>{" "}
              <button type="button" role="radio" aria-checked="true" data-s="y">{c.ways.deliversValue}
              </button>
              <button type="button" role="radio" aria-checked="false" data-s="n">{c.ways.noValueByMonth}
              </button>{" "}
            </div>{" "}
            <p className="obp-ag">
              <b>{c.ways.oneAgent}
              </b>
              <span>{c.ways.costSpreadOver24}
              </span>
            </p>{" "}
            <div className="obp-tw">
              <span className="obp-vc" aria-hidden="true">{c.ways.valueCheck}
              </span>
              <div className="obp-tr" aria-hidden="true">
                <i style={{ "--i": "0" }} />
                <i style={{ "--i": "1" }} />
                <i style={{ "--i": "2" }} />
                <i style={{ "--i": "3" }} />
                <i style={{ "--i": "4" }} />
                <i style={{ "--i": "5" }} />
                <i style={{ "--i": "6" }} />
                <i style={{ "--i": "7" }} />
                <i style={{ "--i": "8" }} />
                <i style={{ "--i": "9" }} />
                <i style={{ "--i": "10" }} />
                <i style={{ "--i": "11" }} />
                <i style={{ "--i": "12" }} />
                <i style={{ "--i": "13" }} />
                <i style={{ "--i": "14" }} />
                <i style={{ "--i": "15" }} />
                <i style={{ "--i": "16" }} />
                <i style={{ "--i": "17" }} />
                <i style={{ "--i": "18" }} />
                <i style={{ "--i": "19" }} />
                <i style={{ "--i": "20" }} />
                <i style={{ "--i": "21" }} />
                <i style={{ "--i": "22" }} />
                <i style={{ "--i": "23" }} />
              </div>{" "}
              <div className="obp-ax" aria-hidden="true">
                <span>{c.ways.month1}
                </span>
                <span>{c.ways.month24}
                </span>
              </div>
            </div>{" "}
            <p className="obp-cap" aria-live="polite" data-y="It delivers value in its first three months, so it keeps running and its cost stays spread over the 24 months." data-n="No value by month three. What you paid for it so far goes back into your wallet, as credit for your next agent.">{c.ways.itDeliversValueIn}
            </p>{" "}
            <div className="obp-w">
              <span className="obp-wi" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <rect x="2.5" y="5" width="15" height="11" rx="2.5" />
                  <path d="M2.5 8.5h15M13 12h2" />
                </svg>
              </span>
              <span className="obp-wl">{c.ways.yourWallet}
              </span>
              <b data-y="No credit needed" data-n="Months 1 to 3 returned as credit">{c.ways.noCreditNeeded}
              </b>
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <p className="hwm-n rv">{c.ways.rangesAreConfirmedFor}
        </p>{" "}
        <div className="lr rv hwm-lr">
          <p className="nx6-k">{c.ways.notSureWhichFits}
          </p>
          <a className="tl" href="#contact">
            <span>{c.ways.talkItThroughWith}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
