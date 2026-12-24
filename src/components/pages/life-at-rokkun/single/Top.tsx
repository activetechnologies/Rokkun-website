/* life-at-rokkun · single · section "top". Words live in src/content/pages/life-at-rokkun.ts. */
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;

export default function Top() {
  return (
    <section className="ab-hero" id="top">
      <div className="st-drift" aria-hidden="true" />
      <div className="ab-w">{" "}
        <div>{" "}
          <span className="ab-k eb live">{c.top.lifeAtRokkun}
          </span>{" "}
          <h1>{c.top.curiousEngineers}{" "}
            <span>{c.top.shippingRealAI}
            </span>
          </h1>{" "}
          <p className="ab-lead st-lead">{c.top.aBengaluruStudioWhere}
          </p>{" "}
          <div className="ab-hb">
            <a href="/careers" className="btn">
              <span className="btn-lb">{c.top.seeOpenRoles}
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
