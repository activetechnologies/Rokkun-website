/* devops-cloud-engineering · mobile · section "contact". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

const c = content.sections;

export default function Contact() {
  return (
    <section className="nx" id="contact" data-ch="Your next step">{" "}
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />{" "}
      <div className="w">
        <div className="nx-c rv">
          <span className="eb">{c.contact.yourNextStep}
          </span>
          <h2 className="h2 kt">{c.contact.bringUsYourSetup}
          </h2>
          <p className="ld st-lead">{c.contact.aCloudSpecialistWill}
          </p>
          <a className="btn" href="/contact">
            <span className="btn-lb">{c.top.discussYourProject}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
          <p className="sm">{c.contact.a30MinuteConversation}
          </p>
        </div>
      </div>{" "}
    </section>
  );
}
