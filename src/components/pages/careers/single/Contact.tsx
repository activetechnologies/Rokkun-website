/* careers · single · section "contact". Words live in src/content/pages/careers.ts. */
import { content } from '@/content/pages/careers';

const c = content.sections;

export default function Contact() {
  return (
    <section className="ab-close" id="contact">{" "}
      <canvas id="crCv" aria-hidden="true" />{" "}
      <div className="ab-w" data-rv="">{" "}
        <div>
        <span className="ab-k eb">{c.contact.yourNextStep}
        </span>{" "}
        <h2>{c.contact.noRoleThatFits}
        </h2>
        </div>
        <div>
        <p className="ab-intro st-lead">{c.contact.sendAShortNote}
        </p>{" "}
        <a href="#apply" className="btn" data-apply="">
          <span className="btn-lb">{c.contact.sendYourProfile}
          </span>
          <i aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </i>
        </a>{" "}
        <p className="ab-note">{c.contact.fiveMinutesYourDetails}
        </p>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
