/* digital-twin-physical-assets · desktop · section "contact". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';
import { href } from '@/lib/href';
import { routeById } from '@/config/routes';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">{" "}
      <canvas className="nx-sq" data-squares="" aria-hidden="true" />{" "}
      <div className="wrap card nxc" data-rv="">{" "}
        <div className="nxc-l">
          <p className="eb">{c.contact.yourNextStep}
          </p>
          <h2>{c.contact.whichMachineOrLine}
          </h2>
        </div>{" "}
        <div className="nxc-r">{" "}
          <p className="nxc-t st-lead">{c.contact.tellUsWellLook}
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
            <span>{c.contact.twinForAWhole}
            </span>
            <a href="/digital-twins/operations" className="lk">
              <span>{c.contact.digitalTwinForBusiness}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
            <span>{c.contact.relatedLead}
            </span>{" "}
            <a href={href('private-and-sovereign-ai')} className="lk">
              <span>{routeById('private-and-sovereign-ai').title}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
