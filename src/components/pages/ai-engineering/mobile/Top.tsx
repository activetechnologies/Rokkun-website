/* ai-engineering · mobile · section "top". Words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.aIEngineering}
        </span>{" "}
        <h1>
          <i>{c.top.shipAIThatWorks}
          </i>
          <i>{c.top.onRealData}
          </i>
        </h1>{" "}
        <p className="ld">{c.top.weBuildTestAnd}
        </p>{" "}
        <div className="cta">
          <a className="btn" href="#contact">
            <span className="btn-lb">{c.top.discussYourProject}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
        </div>{" "}
        <div className="aeh aem-hc" id="aeh" aria-label={c.top.illustrationADocumentAssistant2}>{" "}
          <div className="aeh-h">
            <span>{c.top.sample}
            </span>
            <b>{c.top.documentAssistantReleaseCheck}
            </b>
          </div>{" "}
          <div className="aeh-seg" role="tablist" aria-label={c.top.version}>
            <button type="button" role="tab" aria-selected="false" data-m="0">{c.top.prototype}
            </button>
            <button type="button" role="tab" aria-selected="true" data-m="1">{c.top.releaseCandidate}
            </button>
          </div>{" "}
          <ul className="aeh-rs">
            <li>
              <div>
                <span>{c.top.answersBackedByA}
                </span>
                <small>{c.top.target95}
                </small>
              </div>
              <b className="aeh-v ok" data-v={"[\"81%\", \"96%\"]"} data-ok="[false, true]">
                <em className="y">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <em className="n">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </em>
                <span>{c.top.s96}
                </span>
              </b>
            </li>
            <li>
              <div>
                <span>{c.top.saysSoWhenEvidence}
                </span>
                <small>{c.top.target90}
                </small>
              </div>
              <b className="aeh-v ok" data-v={"[\"42%\", \"93%\"]"} data-ok="[false, true]">
                <em className="y">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <em className="n">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </em>
                <span>{c.top.s93}
                </span>
              </b>
            </li>
            <li>
              <div>
                <span>{c.top.restrictedDocumentsShown}
                </span>
                <small>{c.top.target0}
                </small>
              </div>
              <b className="aeh-v ok" data-v={"[\"3\", \"0\"]"} data-ok="[false, true]">
                <em className="y">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <em className="n">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </em>
                <span>{"0"}
                </span>
              </b>
            </li>
            <li>
              <div>
                <span>{c.top.answerTime95thPercentile}
                </span>
                <small>{c.top.targetUnder3S}
                </small>
              </div>
              <b className="aeh-v ok" data-v={"[\"6.8 s\", \"2.4 s\"]"} data-ok="[false, true]">
                <em className="y">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <em className="n">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </em>
                <span>{c.top.s24S}
                </span>
              </b>
            </li>
            <li>
              <div>
                <span>{c.top.costPerAnswer}
                </span>
                <small>{c.top.targetUnder2}
                </small>
              </div>
              <b className="aeh-v ok" data-v={"[\"4.1¢\", \"1.2¢\"]"} data-ok="[false, true]">
                <em className="y">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <em className="n">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </em>
                <span>{c.top.s12}
                </span>
              </b>
            </li>
          </ul>{" "}
          <p className="aeh-st ok" data-s={"[\"Not ready: 5 of 5 below the bar\", \"Ready for a 10% rollout\"]"}>
            <i aria-hidden="true" />
            <span>{c.top.readyForA10}
            </span>
          </p>{" "}
        </div>{" "}
      </div>{" "}
      <div className="fb">{" "}
        <div className="rv" style={{ "--i": "0" }}>
          <span>{c.top.howLong}
          </span>
          <b>{c.top.weeksToMonths}{" "}
            <small>{c.top.dependingOnWhereYou}
            </small>
          </b>
        </div>
        <div className="rv" style={{ "--i": "1" }}>
          <span>{c.top.howItsPriced}
          </span>
          <b>{c.top.fixedFee}{" "}
            <small>{c.top.forAnAgreedScope}
            </small>
          </b>
        </div>
        <div className="rv" style={{ "--i": "2" }}>
          <span>{c.top.whereItStarts}
          </span>
          <b>{c.top.yourRealData}{" "}
            <small>{c.top.and2050Real}
            </small>
          </b>
        </div>
        <div className="rv" style={{ "--i": "3" }}>
          <span>{c.top.whatYouOwn}
          </span>
          <b>{c.top.allOfIt}{" "}
            <small>{c.top.codePromptsTestSets}
            </small>
          </b>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
