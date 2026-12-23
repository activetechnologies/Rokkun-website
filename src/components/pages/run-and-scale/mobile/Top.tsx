/* run-and-scale · mobile · section "top". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.runAndScale}
        </span>{" "}
        <h1>
          <i>{c.top.moreTeamsMoreAI}
          </i>
          <i>{c.top.rOIThatKeepsRising}
          </i>
        </h1>{" "}
        <p className="ld">{c.top.weRollAIOut}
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
        <div className="lpc" id="lpc" data-unique="" aria-label={c.top.aIInProductionIllustrative}>{" "}
          <div className="lpc-h">
            <div>
              <span>{c.top.aIInProductionIllustration}
              </span>
              <b>{c.top.aISystemsAcross4}
              </b>
            </div>
            <em>
              <i />
              <span>{c.top.live}
              </span>
            </em>
          </div>{" "}
          <p className="lpc-k" id="lpn">
            <b>{c.top.s14}
            </b>{" "}{c.top.systemsLive2}{" "}
            <b>{c.top.s9412}
            </b>{" "}{c.top.runsTracedToday2}
          </p>{" "}
          <ul className="lpc-l" id="lpl" />{" "}
        </div>{" "}
      </div>{" "}
      <div className="fb">{" "}
        <div className="rv" style={{ "--i": "0" }}>
          <span>{c.top.howLong}
          </span>
          <b>{c.top.ongoing2}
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
          <b>{c.top.aProvenPilot}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "3" }}>
          <span>{c.top.whatYouOwn}
          </span>
          <b>{c.top.codeDataAndTests}
          </b>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
