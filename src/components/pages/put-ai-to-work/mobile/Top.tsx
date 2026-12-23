/* put-ai-to-work · mobile · section "top". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.putAIToWork}
        </span>{" "}
        <h1>
          <i>{c.top.proveAIOnReal}
          </i>
          <i>{c.top.beforeYouScaleIt}
          </i>
        </h1>{" "}
        <p className="ld">{c.top.weTakeOneUse}
        </p>{" "}
        <div className="cta">
          <a className="btn" href="#contact">
            <span className="btn-lb">{c.top.discussYourAIInitiative}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
        </div>{" "}
        <div className="lpc" id="lpc" data-unique="" aria-label={c.top.livePilotIllustrative}>{" "}
          <div className="lpc-h">
            <div>
              <span id="lpk">{c.top.livePilotFintech}
              </span>
              <b id="lpt">{c.top.customerOnboarding}
              </b>
            </div>
            <em id="lps">
              <i />
              <span>{c.proof.live}
              </span>
            </em>
          </div>{" "}
          <p className="lpc-k" id="lpn">
            <b>{c.top.s184}
            </b>{" "}{c.top.today}{" "}
            <b>{c.top.s22}
            </b>{" "}{c.top.sentToStaff2}
          </p>{" "}
          <ul className="lpc-l" id="lpl" />{" "}
        </div>{" "}
      </div>{" "}
      <div className="fb">{" "}
        <div className="rv" style={{ "--i": "0" }}>
          <span>{c.top.howLong}
          </span>
          <b>{c.top.weeksToMonths}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "1" }}>
          <span>{c.top.howItsPriced}
          </span>
          <b>{c.top.outcomeDriven}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "2" }}>
          <span>{c.top.whereItStarts}
          </span>
          <b>{c.top.aPilotPlan}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "3" }}>
          <span>{c.top.whatYouOwn}
          </span>
          <b>{c.top.allCodeAndPrompts}
          </b>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
