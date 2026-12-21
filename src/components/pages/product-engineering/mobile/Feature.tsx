/* product-engineering · mobile · section "feature". Words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';

const c = content.sections;

export default function Feature() {
  return (
    <section className="s wh" id="feature" data-ch="How we work">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.feature.howWeWork}
          </span>
          <h2 className="h2 kt">{c.feature.fourStepsFromFirst}
          </h2>
          <p className="ld rv">{c.feature.aIToolsSpeedUp}
          </p>
        </div>{" "}
        <div className="rk-ct rv">
          <div className="rk-ct-tr" tabIndex={-1} aria-label={c.feature.stepsOfTheExample}>
            <article className="rk-ct-c" data-k="0">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"01"}
                  </b>{" "}{c.reeng.s04}
                  <em className="rk-ct-tg">{c.feature.startHere}
                  </em>
                </p>
                <h3>{c.feature.shapeTheRelease}
                </h3>
                <p className="rk-ct-d">{c.feature.weAgreeTheUsers}
                </p>
                <p className="rk-ct-ol">{c.feature.techniques}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.feature.discoverySprint}
                  </li>
                </ul>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.feature.whoDoesWhat}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="ftm-w">
                    <div className="ftm-r ai">
                      <span className="ftm-k">
                        <i aria-hidden="true">{c.design.aI}
                        </i>{c.reeng.aISpeedsUp}
                      </span>
                      <span className="ftm-t">{c.feature.draftsSpecsAndClickable}
                      </span>
                    </div>
                    <div className="ftm-r en">
                      <span className="ftm-k">
                        <i aria-hidden="true">
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.reeng.ourEngineerDecides}
                      </span>
                      <span className="ftm-t">{c.feature.cutsScopeSetsArchitecture}
                      </span>
                    </div>
                    <div className="ftm-o">
                      <span>{c.feature.youOwn}
                      </span>
                      <b>{c.feature.scopeDesignsAndPlan}
                      </b>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="1">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"02"}
                  </b>{" "}{c.reeng.s04}
                </p>
                <h3>{c.feature.buildInSprints}
                </h3>
                <p className="rk-ct-d">{c.feature.twoWeekSprintsEach}
                </p>
                <p className="rk-ct-ol">{c.feature.techniques}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.offer.yourStack}
                  </li>
                </ul>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.feature.whoDoesWhat}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="ftm-w">
                    <div className="ftm-r ai">
                      <span className="ftm-k">
                        <i aria-hidden="true">{c.design.aI}
                        </i>{c.reeng.aISpeedsUp}
                      </span>
                      <span className="ftm-t">{c.feature.draftsCodeTestsAnd}
                      </span>
                    </div>
                    <div className="ftm-r en">
                      <span className="ftm-k">
                        <i aria-hidden="true">
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.reeng.ourEngineerDecides}
                      </span>
                      <span className="ftm-t">{c.feature.reviewsEveryChange}
                      </span>
                    </div>
                    <div className="ftm-o">
                      <span>{c.feature.youOwn}
                      </span>
                      <b>{c.feature.codeInYourRepository}
                      </b>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="2">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"03"}
                  </b>{" "}{c.reeng.s04}
                </p>
                <h3>{c.feature.testAndRelease}
                </h3>
                <p className="rk-ct-d">{c.feature.everyChangeIsTested}
                </p>
                <p className="rk-ct-ol">{c.feature.techniques}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.build.cICD}
                  </li>
                </ul>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.feature.whoDoesWhat}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="ftm-w">
                    <div className="ftm-r ai">
                      <span className="ftm-k">
                        <i aria-hidden="true">{c.design.aI}
                        </i>{c.reeng.aISpeedsUp}
                      </span>
                      <span className="ftm-t">{c.feature.writesTestCasesFlags}
                      </span>
                    </div>
                    <div className="ftm-r en">
                      <span className="ftm-k">
                        <i aria-hidden="true">
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.reeng.ourEngineerDecides}
                      </span>
                      <span className="ftm-t">{c.feature.decidesWhatShips}
                      </span>
                    </div>
                    <div className="ftm-o">
                      <span>{c.feature.youOwn}
                      </span>
                      <b>{c.feature.testSuiteAndPipeline}
                      </b>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="3">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"04"}
                  </b>{" "}{c.reeng.s04}
                </p>
                <h3>{c.feature.runAndGrow}
                </h3>
                <p className="rk-ct-d">{c.feature.weWatchErrorsSpeed}
                </p>
                <p className="rk-ct-ol">{c.feature.techniques}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.feature.monitoring}
                  </li>
                </ul>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.feature.whoDoesWhat}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="ftm-w">
                    <div className="ftm-r ai">
                      <span className="ftm-k">
                        <i aria-hidden="true">{c.design.aI}
                        </i>{c.reeng.aISpeedsUp}
                      </span>
                      <span className="ftm-t">{c.feature.groupsErrorsDraftsFixes}
                      </span>
                    </div>
                    <div className="ftm-r en">
                      <span className="ftm-k">
                        <i aria-hidden="true">
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.reeng.ourEngineerDecides}
                      </span>
                      <span className="ftm-t">{c.feature.setsPrioritiesWithYou}
                      </span>
                    </div>
                    <div className="ftm-o">
                      <span>{c.feature.youOwn}
                      </span>
                      <b>{c.feature.runbooksDashboardsDocs}
                      </b>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
          <div className="rk-ct-ctl">
            <button type="button" className="rk-ct-pv" aria-label={c.reeng.previous}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 8H3M7 4L3 8l4 4" />
              </svg>
            </button>
            <button type="button" className="rk-ct-nx" aria-label={c.offer.next}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
            <span className="rk-ct-cn">{c.reeng.s1Of4}
            </span>
          </div>
        </div>{" "}
        <p className="stm-n rv">{c.feature.fixedFeeForA}
        </p>{" "}
        <div className="ftm-k rv">
          <p className="nx6-k" />
          <a className="tl" href="#design">
            <span>{c.feature.seeHowWeDesign}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.feature.whenQualityIsThe}
          </p>
          <a className="tl" href="/tech-startups/qa-engineering">
            <span>{c.feature.qAEngineering}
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
