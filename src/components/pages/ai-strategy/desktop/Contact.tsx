/* ai-strategy · desktop · section "contact". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';
import { href } from '@/lib/href';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">{" "}
      <canvas className="nx-sq" data-squares="" aria-hidden="true" />{" "}
      <div className="wrap card nxc" data-rv="">
        <div>
        <p className="eb">{c.contact.yourNextStep}
        </p>{" "}
        <h2>{c.contact.bringUsTheAI}
        </h2>
        </div>
        <div>
        <p className="nxc-t st-lead">{c.contact.wellShowYouWhere}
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
        </div>
        <p className="nxc-n">{c.contact.a30MinuteConversation}</p>
        <p className="nxc-k">
          <a href={href('industries')} className="lk">
            <span>{c.contact.seeHowThisWorks}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <a href="/ai-transformation/prepare-your-data-and-systems" className="lk">
            <span>{c.offer.nextStage}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </p>
        </div>
      </div>{" "}
    </section>
  );
}
