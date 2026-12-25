/* data-and-systems · desktop · section "top". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero hx" id="top">
      <div className="st-drift" aria-hidden="true" />{" "}
      <div className="wrap hgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.top.prepareYourDataAnd} <span className="ds-step">{c.top.stepOfMove}</span>
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.getYourDataReady}
            </i>
            <i className="hl">
              <span>{c.top.beforeAIGoesLive}
              </span>
            </i>
          </h1>{" "}
          <p className="lead st-lead" data-rv="">{c.top.weMakeSureAI}
          </p>{" "}
          <div className="hbtns" data-rv="">
            <a href="/contact" className="btn">
              <span className="btn-lb">{c.top.discussYourAIInitiative}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
