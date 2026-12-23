/* ai-strategy · desktop · section "top". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero" id="top">{" "}
      <svg className="glass" id="glass" aria-hidden="true" viewBox="0 0 900 760" preserveAspectRatio="xMaxYMax slice" />{" "}
      <div className="wrap" style={{ "display": "flex", "flexWrap": "wrap", "gap": "48px", "alignItems": "flex-start" }}>{" "}
        <div style={{ "flex": "1 1 520px", "paddingBottom": "0" }}>{" "}
          <p className="eb" data-rv="">{c.top.aIStrategy}
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.knowWhereAI}
            </i>
            <i className="hl">
              <span>{c.top.movesYourPL}
              </span>
            </i>
          </h1>{" "}
          <p className="lead" data-rv="">{c.top.findWhereAIPays}
          </p>{" "}
          <div style={{ "display": "flex", "gap": "32px", "flexWrap": "wrap", "alignItems": "center" }} data-rv="">{" "}
            <a href="/contact" className="btn">
              <span className="btn-lb">{c.top.discussYourAIInitiative}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>{" "}
            <button className="lk" data-check="">
              <span>{c.top.takeThe2Minute}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </button>{" "}
          </div>{" "}
        </div>{" "}
        <div className="hcon" aria-label={c.top.sampleAIStrategyOutput}>{" "}
          <div className="hcon-back" aria-hidden="true" />{" "}
          <div className="hcon-main">{" "}
            <div className="hcon-h">
              <div>
                <p className="hcon-k">{c.top.whereAIMovesThe}
                </p>
                <p className="hcon-t">{c.top.financeAndOperationsTypically}
                </p>
              </div>
              <span className="hcon-st">
                <i />
                <span>{c.top.strategyComplete}
                </span>
              </span>
            </div>{" "}
            <div id="hBars" />{" "}
            <div className="hcon-ft">
              <span>{c.top.mappedAcross6Functions}
              </span>
              <span className="hcon-nxt">{c.top.investmentCaseReady}
              </span>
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
              <b>{c.top.s46Weeks}
              </b>
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.howItsPriced}
            </span>
            <p>
              <b>{c.top.fixedFee}
              </b>
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whereItStarts}
            </span>
            <p>
              <b>{c.top.s30MinIntroCall}
              </b>
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whatYouOwn}
            </span>
            <p>
              <b>{c.top.allOutputsAndIP}
              </b>
            </p>
          </div>
        </div>
      </div>{" "}
    </section>
  );
}
