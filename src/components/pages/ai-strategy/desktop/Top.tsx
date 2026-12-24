/* ai-strategy · desktop · section "top". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero" id="top">
      <div className="st-drift" aria-hidden="true"><i /></div>{" "}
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
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
