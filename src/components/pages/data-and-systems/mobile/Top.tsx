/* data-and-systems · mobile · section "top". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">
      <div className="st-drift" aria-hidden="true" />{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.prepareYourDataAnd} <span className="ds-step">{c.top.stepOfMove}</span>
        </span>{" "}
        <h1>
          <i>{c.top.getYourDataReady}
          </i>{" "}
          <i>{c.top.beforeAIGoesLive}
          </i>
        </h1>{" "}
        <p className="ld">{c.top.weMakeSureAI}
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
        </div>{" "}
      </div>{" "}
    </section>
  );
}
