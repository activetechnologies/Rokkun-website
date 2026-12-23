/* run-and-scale · mobile · section "faq". Words live in src/content/pages/run-and-scale.ts. */
import PaperLink from '@/components/shared/PaperLink';
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Faq() {
  return (
    <section className="s gy" id="faq" data-ch="Questions">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.faq.questionsLeadersAsk}
          </span>
          <h2 className="h2 kt">{c.faq.beforeYouScale}
          </h2>
          <p className="ld rv">{c.faq.straightAnswersToWhat}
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
                    </span>{c.faq.atLeastOneUse}
                  </li>{" "}
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.faq.moreTeamsWantAI}
                  </li>{" "}
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.faq.severalAISystemsOr}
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
                    </span>
                    <div>{c.faq.noPilotHasProved2}{" "}
                      <a className="fc-il" href="/ai-transformation/put-ai-to-work">{c.layer.putAIToWork}
                      </a>{"."}
                    </div>
                  </li>{" "}
                  <li>
                    <span className="x">
                      <svg viewBox="0 0 12 12">
                        <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                      </svg>
                    </span>{c.faq.youWantAPlatform}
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
              <span>{c.faq.howDoWeKnow}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa1" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.atEveryReviewYou}
                  </p>
                  <a className="tl" href="#portfolio">
                    <span>{c.faq.seeHowWeProve}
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
              <span>{c.faq.howIsItPriced}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa2" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.outcomeDrivenWeAgree}
                  </p>
                  <a className="tl" href="/contact">
                    <span>{c.faq.talkToASpecialist}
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
              <span>{c.faq.isSupportRoundThe}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa3" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.ifYouNeedIt}
                  </p>
                  <a className="tl" href="#run">
                    <span>{c.faq.seeHowWeRun}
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
              <span>{c.faq.doWeNeedA}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa4" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.noWeBuildIn}
                  </p>
                  <a className="tl" href="#layer">
                    <span>{c.faq.seeTheApproach}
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
              <span>{c.faq.canWeTakeIt}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa5" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.yesHandoverIncludesThe}
                  </p>
                  <a className="tl" href="#run">
                    <span>{c.faq.seeHowWeRun}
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
              <span>{c.faq.doYouOnlyRun}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa6" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.noAgentsWeBuild}
                  </p>
                  <a className="tl" href="#layer">
                    <span>{c.faq.seeTheApproach}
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
              <span>{c.faq.whenDoesAnAgent}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa7" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.whenItsTracesShow}
                  </p>
                  <a className="tl" href="#trace">
                    <span>{c.faq.seeHowWeImprove}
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
              <span>{c.faq.willTracesStoreSensitive}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa8" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.sensitiveFieldsAreMasked}
                  </p>
                  <a className="tl" href="#trace">
                    <span>{c.faq.seeHowWeImprove}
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
              <span>{c.faq.whatDoesReinforcementLearning}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa9" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.correctionsAndOutcomesBecome}
                  </p>
                  <a className="tl" href="#trace">
                    <span>{c.faq.seeHowWeImprove}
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
              <span>{c.faq.howManyUseCases}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa10" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.itIsBuiltTo}
                  </p>
                  <a className="tl" href="#layer">
                    <span>{c.faq.seeTheApproach}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-11">
            <button type="button" aria-expanded="false" aria-controls="fa11">
              <small className="n">{c.faq.s11}
              </small>
              <span>{c.faq.whatHappensWhenA}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa11" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.wePinModelVersions}
                  </p>
                  <a className="tl" href="#layer">
                    <span>{c.faq.seeTheApproach}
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
        <PaperLink page="run-and-scale" />
      </div>{" "}
    </section>
  );
}
