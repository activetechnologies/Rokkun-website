/* build-ai-first-software · mobile · section "contact". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';
import { href } from '@/lib/href';
import { routeById } from '@/config/routes';

const c = content.sections;

export default function Contact() {
  return (
    <section className="nx mos-m" id="contact" data-ch="Your next step">{" "}
      <canvas className="mosaic" id="mosaic" aria-hidden="true" />{" "}
      <div className="w">
        <div className="nx-c rv">
          <span className="eb">{c.contact.yourNextStep}
          </span>
          <h2 className="h2 kt">{c.contact.bringUsTheTool}
          </h2>
          <p className="ld st-lead">{c.contact.wellTellYouWhat}
          </p>
          <a className="btn" href="/contact">
            <span className="btn-lb">{c.top.discussYourAIInitiative}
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
            <p className="nx6-k">{c.contact.replacingAnOlderSystem}
            </p>
            <a className="tl" href="/ai-first-software/modernise">
              <span>{c.offer.moderniseExistingSystems}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <p className="nx6-k">{c.contact.relatedLead}
            </p>
            <a className="tl" href={href('put-ai-to-work')}>
              <span>{routeById('put-ai-to-work').title}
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
