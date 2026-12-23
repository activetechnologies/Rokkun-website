/* how-we-work · mobile · section "faq". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Faq() {
  return (
    <section className="s wh" id="faq" data-ch="Questions">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.faq.questionsLeadersAsk}
          </span>
          <h2 className="h2 kt">{c.faq.beforeWeStartWorking}
          </h2>
          <p className="ld rv">{c.faq.straightAnswersToWhat}
          </p>
        </div>{" "}
        <div className="fq2" id="fq2">
          <div className="fa" id="faq-1">
            <button type="button" aria-expanded="false" aria-controls="fa1">
              <small className="n">{"01"}
              </small>
              <span>{c.faq.whatHappensAfterThe}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa1" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.aSpecialistListensTo}
                  </p>
                  <a className="tl" href="#ways">
                    <span>{c.move.seeTheWaysTo}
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
              <span>{c.faq.howSoonCanWork}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa2" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.aDiscoveryOrProject}
                  </p>
                  <a className="tl" href="#ways">
                    <span>{c.move.seeTheWaysTo}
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
              <span>{c.faq.howDoYouPrice}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa3" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.aFixedFeeFor}
                  </p>
                  <a className="tl" href="#obp">
                    <span>{c.faq.seeHowOutcomeBased}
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
              <span>{c.faq.whatIfTheScope}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa4" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.newIdeasGoOn}
                  </p>
                  <a className="tl" href="#rhythm">
                    <span>{c.faq.seeTheRhythm}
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
              <span>{c.faq.willThePeopleWho}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa5" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.notAlwaysScopingNeeds}
                  </p>
                  <a className="tl" href="#people">
                    <span>{c.faq.seeWhoYouWork}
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
              <span>{c.faq.doYouWorkOn}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa6" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.mostWorkRunsFrom}
                  </p>
                  <a className="tl" href="#rhythm">
                    <span>{c.faq.seeTheRhythm}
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
              <span>{c.faq.howDoYourEngineers}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa7" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.aIDraftsCodeTests}
                  </p>
                  <a className="tl" href="#checks">
                    <span>{c.faq.seeEveryCheck}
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
              <span>{c.faq.whatIfTheAI}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa8" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.weDontStopAt}
                  </p>
                  <a className="tl" href="#move">
                    <span>{c.faq.seeRokkunMOVE}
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
              <span>{c.faq.whoOwnsTheCode}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa9" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.youDoByContract}
                  </p>
                  <a className="tl" href="#own">
                    <span>{c.faq.seeWhatYouOwn}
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
              <span>{c.faq.howDoYouKeep}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa10" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.rokkunIsISO27001}
                  </p>
                  <a className="tl" href="/about/trust-and-security">
                    <span>{c.checks.trustAndSecurity}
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
              <span>{c.faq.whatSupportIsThere}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa11" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.supportIsOptionalAnd}
                  </p>
                  <a className="tl" href="#own">
                    <span>{c.faq.seeTheHandover}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fa" id="faq-12">
            <button type="button" aria-expanded="false" aria-controls="fa12">
              <small className="n">{c.faq.s12}
              </small>
              <span>{c.faq.canWeTakeThe}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa12" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.yesHandoverIsPlanned}
                  </p>
                  <a className="tl" href="/tech-startups/remote-engineering-teams">
                    <span>{c.ways.remoteTeams}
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
          <span>{c.faq.stillHaveAQuestion2}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
      </div>{" "}
    </section>
  );
}
