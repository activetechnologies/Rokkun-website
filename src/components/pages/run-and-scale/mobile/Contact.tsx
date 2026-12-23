/* run-and-scale · mobile · section "contact". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Contact() {
  return (
    <section className="nx mos-m" id="contact" data-ch="Your next step">{" "}
      <canvas className="mosaic" id="mosaic" aria-hidden="true" />{" "}
      <div className="w">
        <div className="nx-c rv">
          <span className="eb">{c.contact.yourNextStep}
          </span>
          <h2 className="h2 kt">{c.contact.whereWillAIPay}
          </h2>
          <p className="ld">{c.contact.everyScaledUseCase}
          </p>
          <a className="btn" href="mailto:hello@rokkun.io">
            <span className="btn-lb">{c.top.discussYourAIInitiative}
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
            <a className="tl" href="/ai-transformation/put-ai-to-work">
              <span>{c.contact.backToPutAI}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <a className="tl" href="/ai-transformation/ai-strategy">
              <span>{c.contact.startTheNextCycle}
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
