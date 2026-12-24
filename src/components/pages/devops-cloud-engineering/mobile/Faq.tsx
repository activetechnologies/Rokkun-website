/* devops-cloud-engineering · mobile · section "faq". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

const c = content.sections;

export default function Faq() {
  return (
    <section className="s gy" id="faq" data-ch="Questions">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.faq.questionsLeadersAsk}
          </span>
          <h2 className="h2 kt">{c.faq.beforeYouBringIn}
          </h2>
          <p className="ld rv st-lead">{c.faq.straightAnswersToWhat}
          </p>
        </div>{" "}
        <div className="fc rv" id="fc">{" "}
          <div className="xp fc-x">
            <button type="button" aria-expanded="false">{c.faq.theRightFitWhen}
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="cl">
              <div>
                <ul>{" "}
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.faq.yourProductHasPaying}
                  </li>
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.faq.youPlanAIFeatures}
                  </li>
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.faq.someoneOnYourSide}
                  </li>
                </ul>
              </div>
            </div>
          </div>{" "}
          <div className="xp fc-x">
            <button type="button" aria-expanded="false">{c.faq.notTheRightFit}
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="cl">
              <div>
                <ul>{" "}
                  <li>
                    <span className="x">
                      <svg viewBox="0 0 12 12">
                        <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                      </svg>
                    </span>{c.faq.youNeedOneServer}
                  </li>
                  <li>
                    <span className="x">
                      <svg viewBox="0 0 12 12">
                        <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                      </svg>
                    </span>
                    <div>{c.faq.youOnlyNeedThe}{" "}
                      <a className="fc-il" href="/tech-startups/ai-engineering">{c.offer.aIEngineering}
                      </a>{")"}
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>{" "}
        </div>{" "}
        <div className="fq2" id="fq2">
          <div className="fa" id="faq-1">
            <button type="button" aria-expanded="false" aria-controls="fa1">
              <small className="n">{"01"}
              </small>
              <span>{c.faq.doWeNeedKubernetes}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa1" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.usuallyNotEarlyOn}
                  </p>
                  <a className="tl" href="#build">
                    <span>{c.faq.seeContainersAndKubernetes}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-2">
            <button type="button" aria-expanded="false" aria-controls="fa2">
              <small className="n">{"02"}
              </small>
              <span>{c.faq.doWeNeedA}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa2" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.notAtTheStart}
                  </p>
                  <a className="tl" href="#feature">
                    <span>{c.faq.seeHowWeWork}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-3">
            <button type="button" aria-expanded="false" aria-controls="fa3">
              <small className="n">{"03"}
              </small>
              <span>{c.faq.canYouCutOur}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa3" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.usuallyYesACost}
                  </p>
                  <a className="tl" href="#bill">
                    <span>{c.faq.seeWhereCloudBills}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-4">
            <button type="button" aria-expanded="false" aria-controls="fa4">
              <small className="n">{"04"}
              </small>
              <span>{c.faq.whichCloudShouldWe}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa4" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.theOneYourTeam}
                  </p>
                  <a className="tl" href="#tech">
                    <span>{c.faq.seeOurStack}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-5">
            <button type="button" aria-expanded="false" aria-controls="fa5">
              <small className="n">{"05"}
              </small>
              <span>{c.faq.canYouRunOur}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa5" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.yesWeServeModels}
                  </p>
                  <a className="tl" href="#build">
                    <span>{c.faq.seeAIInProduction}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-6">
            <button type="button" aria-expanded="false" aria-controls="fa6">
              <small className="n">{"06"}
              </small>
              <span>{c.faq.canYouGetUs}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa6" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.weSetUpThe}
                  </p>
                  <a className="tl" href="/tech-startups/cybersecurity-and-ai-security">
                    <span>{c.faq.cybersecurityAndAISecurity}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-7">
            <button type="button" aria-expanded="false" aria-controls="fa7">
              <small className="n">{"07"}
              </small>
              <span>{c.faq.willMovingCloudsOr}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa7" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.noOldAndNew}
                  </p>
                  <a className="tl" href="#build">
                    <span>{c.faq.seeMigrations}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-8">
            <button type="button" aria-expanded="false" aria-controls="fa8">
              <small className="n">{"08"}
              </small>
              <span>{c.faq.whoOwnsTheInfrastructure}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa8" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.youDoFromThe}
                  </p>
                  <a className="tl" href="#offer">
                    <span>{c.faq.seeWhatYouGet}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-9">
            <button type="button" aria-expanded="false" aria-controls="fa9">
              <small className="n">{"09"}
              </small>
              <span>{c.faq.doYouUseAI}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa9" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.yesForDraftsOf}
                  </p>
                  <a className="tl" href="#feature">
                    <span>{c.faq.seeWhoDecidesWhat}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-10">
            <button type="button" aria-expanded="false" aria-controls="fa10">
              <small className="n">{c.faq.s10}
              </small>
              <span>{c.faq.howFastCanYou}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa10" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.signedContractToFirst}
                  </p>
                  <a className="tl" href="/contact">
                    <span>{c.top.discussYourProject}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>{" "}
        <a className="tl" href="/contact" style={{ "marginTop": "16px" }}>
          <span>{c.faq.stillHaveAQuestion}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
      </div>{" "}
    </section>
  );
}
