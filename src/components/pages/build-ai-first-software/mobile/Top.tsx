/* build-ai-first-software · mobile · section "top". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">
      <div className="st-drift" aria-hidden="true" />{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.buildAIFirstSoftware}
        </span>{" "}
        <h1>
          <i>{c.top.softwareThatFits}
          </i>
          <i>{c.top.howYouWork}
          </i>
        </h1>{" "}
        <p className="ld st-lead">{c.top.webMobileAndEnterprise}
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
