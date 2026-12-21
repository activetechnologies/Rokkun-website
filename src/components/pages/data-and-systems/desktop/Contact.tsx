/* data-and-systems · desktop · section "contact". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close mos" id="contact" data-in="">{" "}
      <canvas className="mosaic" id="mosaic" aria-hidden="true" />{" "}
      <div className="wrap card nxc" data-rv="">{" "}
        <div className="nxc-l">
          <p className="eb">{c.contact.yourNextStep}
          </p>
          <h2>{c.contact.bringUsTheAI}
          </h2>
        </div>{" "}
        <div className="nxc-r">{" "}
          <p className="nxc-t">{c.contact.wellMapTheData}
          </p>{" "}
          <div className="nxc-a">
            <a href="mailto:hello@rokkun.io" className="btn">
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
            <a href="/ai-transformation/ai-strategy" className="lk">
              <span>{c.contact.backToAIStrategy}
              </span>
            </a>
            <span aria-hidden="true">{"·"}
            </span>
            <a href="/ai-transformation/put-ai-to-work" className="lk">
              <span>{c.contact.nextPutAITo}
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
