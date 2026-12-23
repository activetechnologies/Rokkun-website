/* modernise-existing-systems · mobile · section "faq". Words live in src/content/pages/modernise-existing-systems.ts. */
import PaperLink from '@/components/shared/PaperLink';
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Faq() {
  return (
    <section className="s gy" id="faq" data-ch="Questions">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.faq.questionsLeadersAsk}
          </span>
          <h2 className="h2 kt">{c.faq.beforeYouModernise}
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
                    </span>{c.faq.aSystemTheBusiness}
                  </li>{" "}
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.faq.aIOrNewIntegrations}
                  </li>{" "}
                  <li>
                    <span className="ck">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.faq.youNeedItTo}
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
                    </span>{c.faq.theSystemRunsOn}
                  </li>{" "}
                  <li>
                    <span className="x">
                      <svg viewBox="0 0 12 12">
                        <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                      </svg>
                    </span>
                    <div>{c.faq.youNeedABrand}{" "}
                      <a className="fc-il" href="/ai-first-software/build">{c.offer.buildAIFirstSoftware}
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
              <span>{c.faq.shouldWeRewriteFrom}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa1" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.usuallyInStagesA}
                  </p>
                  <a className="tl" href="#ready">
                    <span>{c.faq.seeTheFourOptions}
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
              <span>{c.faq.howDoYouAvoid}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa2" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.oldAndNewRun}
                  </p>
                  <a className="tl" href="#run">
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
              <span>{c.faq.howLongDoesIt}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa3" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.theModernisationMapTakes}
                  </p>
                  <a className="tl" href="#run">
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
          <div className="fa" id="faq-4">
            <button type="button" aria-expanded="false" aria-controls="fa4">
              <small className="n">{"04"}
              </small>
              <span>{c.faq.whichTechnologiesDoYou}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa4" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.pHPNETAndJava}
                  </p>
                  <a className="tl" href="#offer">
                    <span>{c.faq.seeWhatWeDo}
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
              <span>{c.faq.willWeLoseData}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa5" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.noRecordMovesWithout}
                  </p>
                  <a className="tl" href="#scope">
                    <span>{c.faq.seeHowYourData}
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
              <span>{c.faq.doesAIDoThe}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa6" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.aIHelpsUsRead}
                  </p>
                  <a className="tl" href="#offer">
                    <span>{c.faq.seeWhatWeDo}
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
              <span>{c.faq.canWeKeepChanging}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa7" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.yesBecauseWeWork}
                  </p>
                  <a className="tl" href="#run">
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
          <div className="fa" id="faq-8">
            <button type="button" aria-expanded="false" aria-controls="fa8">
              <small className="n">{"08"}
              </small>
              <span>{c.faq.willOurTeamsHave}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa8" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.noWeRedesignThe}
                  </p>
                  <a className="tl" href="#offer">
                    <span>{c.faq.seeWhatWeDo}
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
              <span>{c.faq.whatDoesItCost}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa9" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.theMapIsA}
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
          <div className="fa" id="faq-10">
            <button type="button" aria-expanded="false" aria-controls="fa10">
              <small className="n">{c.faq.s10}
              </small>
              <span>{c.faq.whoOwnsTheResult}
              </span>
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="fa-a" id="fa10" role="region">
              <div>
                <div className="fa-in">
                  <p>{c.faq.youOwnAllThe}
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
        </div>{" "}
        <a className="tl" href="/contact" style={{ "marginTop": "16px" }}>
          <span>{c.faq.stillHaveAQuestion}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
        <PaperLink page="modernise-existing-systems" />
      </div>{" "}
    </section>
  );
}
