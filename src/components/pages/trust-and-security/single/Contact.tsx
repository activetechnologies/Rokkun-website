/* trust-and-security · single · section "contact". Words live in src/content/pages/trust-and-security.ts. */
import { content } from '@/content/pages/trust-and-security';

const c = content.sections;

export default function Contact() {
  return (
    <section className="ab-close" id="contact">{" "}
      <canvas id="tsC" aria-hidden="true" />{" "}
      <div className="ab-w" data-rv="">{" "}
        <div>
        <span className="ab-k eb">{c.contact.yourNextStep}
        </span>{" "}
        <h2>{c.contact.sendUsYourSecurity}
        </h2>
        </div>
        <div>
        <p className="ab-intro st-lead">{c.contact.ourSecurityLeadWill}
        </p>{" "}
        <a href="/contact" className="btn">
          <span className="btn-lb">{c.contact.discussYourProject}
          </span>
          <i aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </i>
        </a>{" "}
        <p className="ab-note">{c.contact.securingYourOwnProduct}{" "}
          <a className="rk-il" href="/tech-startups/cybersecurity-and-ai-security">{c.review.seeCybersecurityAndAI}
          </a>
        </p>{" "}
        <p className="ab-note">{c.contact.dataCantLeave}{" "}
          <a className="rk-il" href="/ai-transformation/private-and-sovereign-ai">{c.contact.seePrivateAI}
          </a>
        </p>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
