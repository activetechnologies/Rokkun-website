/* private-and-sovereign-ai · desktop · section "contact". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close mos svc" id="contact" data-in="">{" "}
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />{" "}
      <div className="wrap card nxc" data-rv="">{" "}
        <div className="nxc-l">
          <p className="eb">{c.contact.yourNextStep}
          </p>
          <h2>{c.contact.bringUsOneAI}
          </h2>
        </div>{" "}
        <div className="nxc-r">{" "}
          <p className="nxc-t st-lead">{c.contact.wellTellYouWhich}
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
        </div>{" "}
      </div>{" "}
    </section>
  );
}
