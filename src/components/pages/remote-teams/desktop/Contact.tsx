/* remote-teams · desktop · section "contact". Words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';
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
          <h2>{c.contact.tellUsWhatsOn}
          </h2>
        </div>{" "}
        <div>{" "}
          <p className="nxc-t st-lead">{c.contact.aSpecialistWillLook}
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
              <span>{c.offer.needCustomersDeployedNot}
              </span>{" "}
              <a href="/tech-startups/forward-deployment-engineering" className="lk">
                <span>{c.offer.forwardDeploymentEngineering}
                </span>{" "}
                <b aria-hidden="true">{"→"}
                </b>
              </a>
            </span>
            <span className="nxc-q">
              <span>{c.contact.relatedLead}
              </span>{" "}
              <a href={href('how-we-work')} className="lk">
                <span>{routeById('how-we-work').title}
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
