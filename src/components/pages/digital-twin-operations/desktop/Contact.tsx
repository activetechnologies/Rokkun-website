/* digital-twin-operations · desktop · section "contact". Words live in src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';
import { href } from '@/lib/href';
import { routeById } from '@/config/routes';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">{" "}
      <canvas className="nx-sq" data-twin="" aria-hidden="true" />{" "}
      <div className="wrap card nxc" data-rv="">{" "}
        <div className="nxc-l">
          <p className="eb">{c.contact.yourNextStep}
          </p>
          <h2>{c.contact.startWithOneWorkflow}
          </h2>
          <div className="nx-pilot">
            <p>{c.contact.aPilotNeeds}
            </p>
            <ul className="nx-need">
              <li>
                <span className="ck">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.contact.oneProcessOwner}
              </li>
              <li>
                <span className="ck">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.contact.oneDecisionToInvestigate}
              </li>
              <li>
                <span className="ck">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.contact.theSystemRecordsBehind}
              </li>
              <li>
                <span className="ck">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.contact.anAgreedMeasureOf}
              </li>
            </ul>
          </div>
        </div>{" "}
        <div className="nxc-r">{" "}
          <p className="nxc-t st-lead">{c.contact.bringUsTheWork}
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
            <a href="/digital-twins/physical-assets" className="lk">
              <span>{c.contact.digitalTwinForPhysical}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
            <a href={href('data-and-systems')} className="lk">
              <span>{routeById('data-and-systems').title}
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
