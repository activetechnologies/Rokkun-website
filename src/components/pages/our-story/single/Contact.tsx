/* our-story · single · section "contact". Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';

const c = content.sections;

export default function Contact() {
  return (
    <section className="ab-close os-close" id="contact">{" "}
      <canvas id="osC" aria-hidden="true" />{" "}
      <div className="ab-w" data-rv="">{" "}
        <div>
        <span className="ab-k eb">{c.contact.yourNextStep}
        </span>{" "}
        <h2>{c.contact.tellUsWhatYoure}
        </h2>
        </div>
        <div>
        <p className="ab-intro st-lead">{c.contact.aSpecialistWillListen}
        </p>{" "}
        <a className="btn" href="/contact">
          <span className="btn-lb">{c.top.discussYourProject}
          </span>
          <i aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </i>
        </a>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
