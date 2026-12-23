/* ai-strategy · mobile · section "top". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">{" "}
      <span className="blob b1" aria-hidden="true" />
      <span className="blob b2" aria-hidden="true" />
      <span className="blob b3" aria-hidden="true" />{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.aIStrategy}
        </span>{" "}
        <h1>
          <i>{c.top.knowWhereAI}
          </i>
          <i>{c.top.movesYourPL}
          </i>
        </h1>{" "}
        <p className="ld">{c.top.findWhereAIPays}
        </p>{" "}
        <div className="cta">
          <a className="btn" href="/contact">
            <span className="btn-lb">{c.top.discussYourAIInitiative}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
          <a className="tl" href="#start">
            <span>{c.top.findYourStartingPoint}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>{" "}
        <div className="pnl" aria-label={c.top.whereAIMovesThe2}>
          <div className="pnl-h">
            <span>{c.top.whereAIMovesThe3}
            </span>
            <em>{c.top.illustrative}
            </em>
          </div>{" "}
          <div className="br hot">
            <span>{c.top.finance}
            </span>
            <i>
              <b style={{ "--w": "92%" }} />
            </i>
            <em>{c.top.highest}
            </em>
          </div>{" "}
          <div className="br">
            <span>{c.top.operations}
            </span>
            <i>
              <b style={{ "--w": "70%" }} />
            </i>
            <em>{c.top.high}
            </em>
          </div>{" "}
          <div className="br">
            <span>{c.top.sales}
            </span>
            <i>
              <b style={{ "--w": "54%" }} />
            </i>
            <em>{c.top.medium}
            </em>
          </div>
        </div>{" "}
      </div>{" "}
      <div className="fb">{" "}
        <div className="rv" style={{ "--i": "0" }}>
          <span>{c.top.howLong}
          </span>
          <b>{c.top.s46Weeks}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "1" }}>
          <span>{c.top.howItsPriced}
          </span>
          <b>{c.top.fixedFee}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "2" }}>
          <span>{c.top.whereItStarts}
          </span>
          <b>{c.top.s30MinCall}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "3" }}>
          <span>{c.top.whatYouOwn}
          </span>
          <b>{c.top.allOfIt}
          </b>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
