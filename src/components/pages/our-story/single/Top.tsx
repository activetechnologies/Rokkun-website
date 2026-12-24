/* our-story · single · section "top". Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';

const c = content.sections;

export default function Top() {
  return (
    <section className="ab-hero" id="top">
      <div className="st-drift" aria-hidden="true" />
      <div className="ab-w">
        <div>{" "}
          <span className="ab-k eb">{c.top.ourStory}
          </span>{" "}
          <h1>{c.top.engineersSince2008Applied}{" "}
            <span>{c.top.today}
            </span>
          </h1>{" "}
          <p className="ab-lead st-lead">{c.top.aBoutiqueEngineeringStudio}
          </p>{" "}
          <div className="ab-hb">
            <a className="btn" href="/contact">
              <span className="btn-lb">{c.top.discussYourProject}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
          </div>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
