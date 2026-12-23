/* build-ai-first-software · mobile · section "top". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.buildAIFirstSoftware}
        </span>{" "}
        <h1>
          <i>{c.top.softwareThatFits}
          </i>
          <i>{c.top.howYouWork}
          </i>
        </h1>{" "}
        <p className="ld">{c.top.webMobileAndEnterprise}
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
          <a className="tl hx5-l" href="#offer">
            <span>{c.top.seeWhatWeBuild}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>{" "}
        <div className="lpc" id="lpc" data-unique="" aria-label={c.top.anOperationsPortalWhere}>{" "}
          <div className="lpc-h">
            <div>
              <span>{c.top.opsYourcompanyComIllustration}
              </span>
              <b>{c.top.operationsPortal}
              </b>
            </div>
            <em>
              <i />
              <span>{c.top.live}
              </span>
            </em>
          </div>{" "}
          <p className="lpc-k">{c.top.ordersToday}
          </p>{" "}
          <ul className="lpc-l" id="lpl">
            <li>
              <div className="nm">
                <b>{c.top.s4818}
                </b>
                <small>{c.top.northwind}
                </small>
              </div>
              <span className="tg2 ok">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
                <span>{c.top.dispatched}
                </span>
              </span>
            </li>
            <li id="hx5r">
              <div className="nm">
                <b>{c.top.s4821}
                </b>
                <small>{c.top.harbourFoods}
                </small>
              </div>
              <span className="tg2 hold" id="hx5s">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
                <span>{c.top.delayed}
                </span>
              </span>
            </li>
            <li>
              <div className="nm">
                <b>{c.top.s4823}
                </b>
                <small>{c.top.kestrelLabs}
                </small>
              </div>
              <span className="tg2 ok">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
                <span>{c.top.packed}
                </span>
              </span>
            </li>
            <li>
              <div className="nm">
                <b>{c.top.s4826}
                </b>
                <small>{c.top.avonRetail}
                </small>
              </div>
              <span className="tg2 nw">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
                <span>{c.top.new}
                </span>
              </span>
            </li>
          </ul>{" "}
          <div className="hx5-a" id="hx5a">
            <span className="ai5">{c.top.aI}
            </span>
            <p id="hx5m">{c.top.move4821ToThursday}
            </p>
            <button type="button" className="hx5-b" id="hx5b">{c.top.approve}
            </button>
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className="fb">{" "}
        <div className="rv" style={{ "--i": "0" }}>
          <span>{c.top.howLong}
          </span>
          <b>{c.top.weeks}{" "}
            <small>{c.top.to6Months}
            </small>
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "1" }}>
          <span>{c.top.howItsPriced}
          </span>
          <b>{c.top.fixedFee}{" "}
            <small>{c.top.orTimeAndMaterials}
            </small>
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "2" }}>
          <span>{c.top.whereItStarts}
          </span>
          <b>{c.top.discovery}{" "}
            <small>{c.top.within2Weeks}
            </small>
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "3" }}>
          <span>{c.top.whatYouOwn}
          </span>
          <b>{c.top.allOfIt}{" "}
            <small>{c.top.codeIPAndDocs}
            </small>
          </b>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
