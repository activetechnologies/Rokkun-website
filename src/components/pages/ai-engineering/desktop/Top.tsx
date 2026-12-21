/* ai-engineering · desktop · section "top". Words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero hx" id="top">{" "}
      <svg className="glass" id="glass" aria-hidden="true" viewBox="0 0 900 760" preserveAspectRatio="xMaxYMax slice" />{" "}
      <div className="wrap hgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.top.aIEngineering}
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.shipAIThatWorks}
            </i>
            <i className="hl">
              <span>{c.top.onRealData}
              </span>
            </i>
          </h1>{" "}
          <p className="lead" data-rv="">{c.top.weBuildTestAnd}
          </p>{" "}
          <div className="hbtns" data-rv="">
            <a href="#contact" className="btn">
              <span className="btn-lb">{c.top.discussYourProject}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
            <a href="#feature" className="lk">
              <span>{c.top.seeHowWeWork}
              </span>{" "}
              <b aria-hidden="true">{"↓"}
              </b>
            </a>
          </div>{" "}
        </div>{" "}
        <div className="aeh" id="aeh" data-m="1" aria-label={c.top.illustrationADocumentAssistant}>{" "}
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
            <li style={{ "--i": "0" }}>
              <div>
                <span>{c.top.answersBackedByA}
                </span>
                <small>{c.top.target95}
                </small>
              </div>
              <b className="aeh-v ok" data-v={"[\"81%\", \"96%\"]"} data-ok="[false, true]">
                <em className="y">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <em className="n">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </em>
                <span>{c.top.s96}
                </span>
              </b>
            </li>
            <li style={{ "--i": "1" }}>
              <div>
                <span>{c.top.saysSoWhenEvidence}
                </span>
                <small>{c.top.target90}
                </small>
              </div>
              <b className="aeh-v ok" data-v={"[\"42%\", \"93%\"]"} data-ok="[false, true]">
                <em className="y">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <em className="n">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </em>
                <span>{c.top.s93}
                </span>
              </b>
            </li>
            <li style={{ "--i": "2" }}>
              <div>
                <span>{c.top.restrictedDocumentsShown}
                </span>
                <small>{c.top.target0}
                </small>
              </div>
              <b className="aeh-v ok" data-v={"[\"3\", \"0\"]"} data-ok="[false, true]">
                <em className="y">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <em className="n">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </em>
                <span>{"0"}
                </span>
              </b>
            </li>
            <li style={{ "--i": "3" }}>
              <div>
                <span>{c.top.answerTime95thPercentile}
                </span>
                <small>{c.top.targetUnder3S}
                </small>
              </div>
              <b className="aeh-v ok" data-v={"[\"6.8 s\", \"2.4 s\"]"} data-ok="[false, true]">
                <em className="y">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <em className="n">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </em>
                <span>{c.top.s24S}
                </span>
              </b>
            </li>
            <li style={{ "--i": "4" }}>
              <div>
                <span>{c.top.costPerAnswer}
                </span>
                <small>{c.top.targetUnder2}
                </small>
              </div>
              <b className="aeh-v ok" data-v={"[\"4.1¢\", \"1.2¢\"]"} data-ok="[false, true]">
                <em className="y">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <em className="n">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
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
      <div className="hband" id="mj" data-stagger="">
        <div className="hband-in">
          <div className="hb-c">
            <span>{c.top.howLong}
            </span>
            <p>
              <b>{c.top.weeksToMonths}
              </b>{" "}{c.top.dependingOnWhereYou}
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.howItsPriced}
            </span>
            <p>
              <b>{c.top.fixedFee}
              </b>{" "}{c.top.forAnAgreedScope}
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whereItStarts}
            </span>
            <p>
              <b>{c.top.yourRealData}
              </b>{" "}{c.top.and2050Real}
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whatYouOwn}
            </span>
            <p>
              <b>{c.top.allOfIt}
              </b>{" "}{c.top.codePromptsTestSets}
            </p>
          </div>
        </div>
      </div>{" "}
    </section>
  );
}
