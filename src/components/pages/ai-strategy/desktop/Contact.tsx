/* ai-strategy · desktop · section "contact". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">{" "}
      <div className="bars" id="bars" aria-hidden="true" />{" "}
      <div className="wrap card" data-rv="" style={{ "padding": "clamp(28px,5vw,56px)", "maxWidth": "880px", "marginBottom": "104px" }}>{" "}
        <p className="eb">{c.contact.yourNextStep}
        </p>{" "}
        <h2 className="h2" style={{ "fontSize": "clamp(30px,3.6vw,40px)" }}>{c.contact.bringUsTheAI}
        </h2>{" "}
        <p style={{ "fontSize": "17px", "lineHeight": "1.6", "margin": "20px 0 32px", "maxWidth": "620px" }}>{c.contact.wellShowYouWhere}
        </p>{" "}
        <div style={{ "display": "flex", "gap": "24px", "flexWrap": "wrap", "alignItems": "center" }}>
          <a href="mailto:hello@rokkun.io" className="btn">
            <span className="btn-lb">{c.top.discussYourAIInitiative}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
          <span style={{ "fontSize": "14px", "color": "var(--mut2)" }}>{c.contact.a30MinuteConversation}
          </span>
        </div>{" "}
        <div style={{ "display": "flex", "gap": "28px", "flexWrap": "wrap", "marginTop": "28px", "paddingTop": "24px", "borderTop": "1px solid rgba(23,44,80,.1)" }}>
          <a href="/#industries-we-know" className="lk">
            <span>{c.contact.seeHowThisWorks}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <a href="/ai-transformation/prepare-your-data-and-systems" className="lk">
            <span>{c.path.nextPrepareYourData}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
