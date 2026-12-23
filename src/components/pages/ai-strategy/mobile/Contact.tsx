/* ai-strategy · mobile · section "contact". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';
import { href } from '@/lib/href';

const c = content.sections;

export default function Contact() {
  return (
    <section className="nx" id="contact" data-ch="Your next step">{" "}
      <div className="nx-bars" aria-hidden="true">
        <i style={{ "--c": "#FFF3E2", "--h": "57%", "--o": "1.00" }} />
        <i style={{ "--c": "#FBEFE0", "--h": "74%", "--o": "0.75" }} />
        <i style={{ "--c": "#CDEFF3", "--h": "88%", "--o": "0.50" }} />
        <i style={{ "--c": "#CCDDFF", "--h": "97%", "--o": "0.25" }} />
        <i style={{ "--c": "#A9C2FC", "--h": "100%", "--o": "0.00" }} />
        <i style={{ "--c": "#CCDDFF", "--h": "97%", "--o": "0.25" }} />
        <i style={{ "--c": "#CDEFF3", "--h": "88%", "--o": "0.50" }} />
        <i style={{ "--c": "#FBEFE0", "--h": "74%", "--o": "0.75" }} />
        <i style={{ "--c": "#FFF3E2", "--h": "57%", "--o": "1.00" }} />
      </div>{" "}
      <div className="w">
        <div className="nx-c rv">
          <span className="eb">{c.contact.yourNextStep}
          </span>
          <h2 className="h2 kt">{c.contact.bringUsTheAI}
          </h2>
          <p className="ld">{c.contact.wellShowYouWhere}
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
          <p className="sm">{c.contact.a30MinuteConversation2}
          </p>{" "}
          <div className="lr">
            <a className="tl" href={href('industries')}>
              <span>{c.contact.seeHowThisWorks}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <a className="tl" href={href('data-and-systems')}>
              <span>{c.path.nextPrepareYourData}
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
