/* digital-twin-physical-assets · mobile · section "contact". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';
import { href } from '@/lib/href';
import { routeById } from '@/config/routes';

const c = content.sections;

export default function Contact() {
  return (
    <section className="nx" id="contact" data-ch="Your next step">{" "}
      <canvas className="nx-sq" data-squares="" aria-hidden="true" />{" "}
      <div className="w">
        <div className="nx-c rv">
          <span className="eb">{c.contact.yourNextStep}
          </span>
          <h2 className="h2 kt">{c.contact.whichMachineOrLine}
          </h2>
          <p className="ld st-lead">{c.contact.tellUsWellLook}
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
          </p>{" "}
          <div className="lr">
            <p className="nx6-k">{c.contact.twinForAWhole}
            </p>
            <a className="tl" href="/digital-twins/operations">
              <span>{c.contact.digitalTwinForBusiness}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <p className="nx6-k">{c.contact.relatedLead}
            </p>
            <a className="tl" href={href('private-and-sovereign-ai')}>
              <span>{routeById('private-and-sovereign-ai').title}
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
