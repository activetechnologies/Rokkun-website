/* modernise-existing-systems · mobile · section "contact". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';
import { href } from '@/lib/href';
import { routeById } from '@/config/routes';

const c = content.sections;

export default function Contact() {
  return (
    <section className="nx vn-m" id="contact" data-ch="Your next step">{" "}
      <canvas className="vine" id="vine" aria-hidden="true" />{" "}
      <div className="w">
        <div className="nx-c rv">
          <span className="eb">{c.contact.yourNextStep}
          </span>
          <h2 className="h2 kt">{c.contact.bringUsTheSystem}
          </h2>
          <p className="ld st-lead">{c.contact.wellTellYouWhat}
          </p>
          <a className="btn" href="/contact">
            <span className="btn-lb">{c.top.discussYourSystem}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
          <p className="sm">{c.contact.a30MinuteConversation}
          </p>{" "}
          <div className="lr">
            <p className="nx6-k">{c.contact.buildingSomethingNew}
            </p>
            <a className="tl" href="/ai-first-software/build">
              <span>{c.offer.buildAIFirstSoftware}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <p className="nx6-k">{c.contact.relatedLead}
            </p>
            <a className="tl" href={href('data-and-systems')}>
              <span>{routeById('data-and-systems').title}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
      </div>{" "}
    </section>
  );
}
