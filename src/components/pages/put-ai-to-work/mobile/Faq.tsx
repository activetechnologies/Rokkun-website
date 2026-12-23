/* put-ai-to-work · mobile · section "faq". Words live in src/content/pages/put-ai-to-work.ts. */
import PaperLink from '@/components/shared/PaperLink';
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Faq() {
  return (
    <section className="s gy" id="faq" data-ch="Questions">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.faq.questionsLeadersAsk}
          </span>
          <h2 className="h2 kt">{c.faq.beforeYouStart}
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
                    </span>{c.faq.theDataAndSystems}
                  </li>{" "}
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.faq.aBusinessOwnerAnd}
                  </li>{" "}
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.faq.someoneCanSetApproval}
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
                    </span>{c.faq.youWantADemo}
                  </li>{" "}
                  <li>
                    <span className="x">
                      <svg viewBox="0 0 12 12">
                        <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                      </svg>
                    </span>
                    <span>{c.faq.theDataIsntReady}{" "}
                      <a className="fc-il" href="/ai-transformation/prepare-your-data-and-systems">{c.faq.prepareYourDataAnd}
                      </a>{")"}
                    </span>
                  </li>{" "}
                  <li>
                    <span className="x">
                      <svg viewBox="0 0 12 12">
                        <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                      </svg>
                    </span>
                    <span>{c.faq.theresNoUseCase}{" "}
                      <a className="fc-il" href="/ai-transformation/ai-strategy">{c.faq.aIStrategy}
                      </a>{")"}
                    </span>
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
              <span>{c.faq.howLongDoesA}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa1" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.fromAFewWeeks}
                  </p>
                  <a className="tl" href="#flow">
                    <span>{c.faq.seeHowWeDesign}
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
              <span>{c.faq.howIsAPilot}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa2" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.eitherAFixedFee}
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
              <span>{c.faq.whatIfThePilot}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa3" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.youSeeWhyThe}
                  </p>
                  <a className="tl" href="#prove">
                    <span>{c.faq.seeHowWeDecide}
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
              <span>{c.faq.whichModelDoYou}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa4" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.theOneThatDoes}
                  </p>
                  <a className="tl" href="#offer">
                    <span>{c.faq.seeTheOfferings}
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
              <span>{c.faq.howDoYouStop}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa5" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.answersComeFromYour}
                  </p>
                  <a className="tl" href="#prove">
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
          <div className="fa" id="faq-6">
            <button type="button" aria-expanded="false" aria-controls="fa6">
              <small className="n">{"06"}
              </small>
              <span>{c.faq.isOurDataUsed}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa6" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.noWeUseProvider}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-7">
            <button type="button" aria-expanded="false" aria-controls="fa7">
              <small className="n">{"07"}
              </small>
              <span>{c.faq.canWeRollBack}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa7" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.yesEveryReleaseIs}
                  </p>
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
        <PaperLink page="put-ai-to-work" />
      </div>{" "}
    </section>
  );
}
