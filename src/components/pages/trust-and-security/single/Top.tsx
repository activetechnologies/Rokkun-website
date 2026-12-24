/* trust-and-security · single · section "top". Words live in src/content/pages/trust-and-security.ts. */
import { content } from '@/content/pages/trust-and-security';

const c = content.sections;

export default function Top() {
  return (
    <section className="ab-hero" id="top">
      <div className="st-drift" aria-hidden="true" />
      <div className="ab-w">
        <div>{" "}
          <span className="ab-k eb">{c.top.trustAndSecurity}
          </span>{" "}
          <h1>{c.top.yourDataIsSafe}{" "}
            <span>{c.top.andWeCanProve}
            </span>
          </h1>{" "}
          <p className="ab-lead st-lead">{c.top.iSO27001AndISO}
          </p>{" "}
          <div className="ab-hb">
            <a href="#review" className="btn">
              <span className="btn-lb">{c.top.requestTheSecurityPack}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
          </div>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
