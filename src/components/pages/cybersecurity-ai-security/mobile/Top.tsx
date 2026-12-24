/* cybersecurity-ai-security · mobile · section "top". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">{" "}
      <div className="st-drift" aria-hidden="true" />
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.cybersecurityAndAISecurity}
        </span>{" "}
        <h1>
          <i>{c.top.secureWhatYouShip}
          </i>
          <i>{c.top.andTheAIInside}
          </i>
        </h1>{" "}
        <p className="ld st-lead">{c.top.attackersUseAINow}
        </p>{" "}
        <div className="cta">
          <a className="btn" href="/contact">
            <span className="btn-lb">{c.top.discussYourProject}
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
