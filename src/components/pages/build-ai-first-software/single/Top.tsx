/* build-ai-first-software · single · section "top". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero hx" id="top">{" "}
      <div className="wrap hgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.top.buildAIFirstSoftware}
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.softwareThatFits}
            </i>
            <i className="hl">
              <span>{c.top.howYouWork}
              </span>
            </i>
          </h1>{" "}
          <p className="lead" data-rv="">{c.top.webMobileAndEnterprise}
          </p>{" "}
          <div className="hbtns" data-rv="">
            <a href="#contact" className="btn">
              <span className="btn-lb">{c.top.discussYourAIInitiative}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
            <a href="#offer" className="lk">
              <span>{c.top.seeWhatWeBuild}
              </span>{" "}
              <b aria-hidden="true">{"↓"}
              </b>
            </a>
          </div>{" "}
        </div>{" "}
        <div className="qh" id="qh" aria-label={c.top.illustrationAnOperationsPortal}>{" "}
          <div className="qh-bar">
            <i />
            <i />
            <i />
            <span>{c.top.opsYourcompanyCom}
            </span>
          </div>{" "}
          <div className="qh-body">{" "}
            <div className="qh-side" aria-hidden="true">
              <b />
              <i className="on" />
              <i />
              <i />
              <i />
            </div>{" "}
            <div className="qh-main">{" "}
              <p className="qh-k">{c.top.operationsPortal}
              </p>{" "}
              <p className="qh-t">{c.top.ordersToday}
              </p>{" "}
              <ul className="qh-rows">{" "}
                <li>
                  <span>{c.top.s4818}
                  </span>
                  <em>{c.top.northwind}
                  </em>
                  <s className="ok">{c.top.dispatched}
                  </s>
                </li>{" "}
                <li className="hl">
                  <span>{c.top.s4821}
                  </span>
                  <em>{c.top.harbourFoods}
                  </em>
                  <s className="wt" id="qhSt">{c.top.delayed}
                  </s>
                </li>{" "}
                <li className="ai">
                  <span className="qh-ai">{c.top.aI}
                  </span>
                  <em id="qhMsg">{c.top.move4821ToThursday}
                  </em>
                  <button className="ap" id="qhAp" type="button">{c.top.approve}
                  </button>
                </li>{" "}
                <li>
                  <span>{c.top.s4823}
                  </span>
                  <em>{c.top.kestrelLabs}
                  </em>
                  <s className="ok">{c.top.packed}
                  </s>
                </li>{" "}
                <li>
                  <span>{c.top.s4826}
                  </span>
                  <em>{c.top.avonRetail}
                  </em>
                  <s className="nw">{c.top.new}
                  </s>
                </li>{" "}
              </ul>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className="hband" data-stagger="">
        <div className="hband-in">
          <div className="hb-c">
            <span>{c.top.howLong}
            </span>
            <p>
              <b>{c.top.weeks}
              </b>{" "}{c.top.forAFocusedTool}{" "}
              <span style={{ "whiteSpace": "nowrap" }}>{c.top.s16Months}
              </span>{" "}{c.top.forMostApps}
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
              <b>{c.top.discovery}
              </b>{" "}{c.top.within2WeeksOf}
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whatYouOwn}
            </span>
            <p>
              <b>{c.top.allOfIt}
              </b>{" "}{c.top.codeIPAndDocumentation}
            </p>
          </div>
        </div>
      </div>{" "}
    </section>
  );
}
