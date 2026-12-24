/* cybersecurity-ai-security · desktop · section "contact". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';
import { href } from '@/lib/href';
import { routeById } from '@/config/routes';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">{" "}
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />{" "}
      <div className="wrap card nxc" data-rv="">{" "}
        <div>
          <p className="eb">{c.contact.yourNextStep}
          </p>
          <h2>{c.contact.bringUsTheQuestionnaire}
          </h2>
        </div>{" "}
        <div>{" "}
          <p className="nxc-t st-lead">{c.contact.aSecuritySpecialistWill}
          </p>{" "}
          <div className="nxc-a">
            <a href="/contact" className="btn">
              <span className="btn-lb">{c.top.discussYourProject}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
          </div>{" "}
          <p className="nxc-n">{c.contact.a30MinuteConversation}
          </p>{" "}
          <p className="nxc-k">
            <span className="nxc-q">
              <span>{c.contact.buildingTheAIFeature}
              </span>{" "}
              <a href="/tech-startups/ai-engineering" className="lk">
                <span>{c.offer.aIEngineering}
                </span>{" "}
                <b aria-hidden="true">{"→"}
                </b>
              </a>
            </span>
            <span className="nxc-q">
              <span>{c.contact.relatedLead}
              </span>{" "}
              <a href={href('trust-and-security')} className="lk">
                <span>{routeById('trust-and-security').title}
                </span>{" "}
                <b aria-hidden="true">{"→"}
                </b>
              </a>
            </span>
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
