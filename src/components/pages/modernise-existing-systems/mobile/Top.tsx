/* modernise-existing-systems · mobile · section "top". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.moderniseExistingSystems}
        </span>{" "}
        <h1>
          <i>{c.top.moderniseYourCore}
          </i>
          <i>{c.top.withoutStoppingIt}
          </i>
        </h1>{" "}
        <p className="ld">{c.top.weReEngineerOlder}
        </p>{" "}
        <div className="cta">
          <a className="btn" href="/contact">
            <span className="btn-lb">{c.top.discussYourSystem}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
        </div>{" "}
        <div className="lpc" id="lpc" data-unique="" aria-label={c.top.aSystemMovingTo}>{" "}
          <div className="lpc-h">
            <div>
              <span>{c.top.ordersYourcompanyComIllustration}
              </span>
              <b>{c.top.orderSystemInStages}
              </b>
            </div>
            <em>
              <i />
              <span>{c.top.live}
              </span>
            </em>
          </div>{" "}
          <p className="lpc-k" id="lpn">
            <b>{c.top.s1248}
            </b>{" "}{c.top.peopleUsingItRight}
          </p>{" "}
          <ul className="lpc-l" id="lpl" />{" "}
          <p className="hx6-f">
            <span className="hx6-b" aria-hidden="true">
              <i id="hx6b" />
            </span>
            <span id="hx6t">{c.top.rollbackReady}
            </span>
          </p>{" "}
        </div>{" "}
      </div>{" "}
      <div className="fb">{" "}
        <div className="rv" style={{ "--i": "0" }}>
          <span>{c.top.howLong}
          </span>
          <b>{c.top.s24WeeksThen}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "1" }}>
          <span>{c.top.howItsPriced}
          </span>
          <b>{c.top.fixedFeePerStage}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "2" }}>
          <span>{c.top.whereItStarts}
          </span>
          <b>{c.top.aModernisationMap}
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
