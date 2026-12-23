/* build-ai-first-software · desktop · section "contact". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';
import { href } from '@/lib/href';
import { routeById } from '@/config/routes';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close mos" id="contact" data-in="">{" "}
      <canvas className="mosaic" id="mosaic" aria-hidden="true" />{" "}
      <div className="wrap card nxc" data-rv="">{" "}
        <div className="nxc-l">
          <p className="eb">{c.contact.yourNextStep}
          </p>
          <h2>{c.contact.bringUsTheTool}
          </h2>
        </div>{" "}
        <div className="nxc-r">{" "}
          <p className="nxc-t">{c.contact.wellTellYouWhat}
          </p>{" "}
          <div className="nxc-a">
            <a href="/contact" className="btn">
              <span className="btn-lb">{c.top.discussYourAIInitiative}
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
            <a href="/ai-first-software/modernise" className="lk">
              <span>{c.offer.moderniseExistingSystems}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
            <span>{c.contact.relatedLead}
            </span>{" "}
            <a href={href('put-ai-to-work')} className="lk">
              <span>{routeById('put-ai-to-work').title}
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
