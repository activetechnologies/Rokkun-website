/* modernise-existing-systems · mobile · section "top". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">
      <div className="st-drift" aria-hidden="true" />{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.moderniseExistingSystems}
        </span>{" "}
        <h1>
          <i>{c.top.moderniseYourCore}
          </i>
          <i>{c.top.withoutStoppingIt}
          </i>
        </h1>{" "}
        <p className="ld st-lead">{c.top.weReEngineerOlder}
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
      </div>{" "}
    </section>
  );
}
