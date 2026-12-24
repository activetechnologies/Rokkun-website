/* homepage · single · section "hx". Words live in src/content/pages/homepage.ts. */
import { href } from '@/lib/href';
import { content } from '@/content/pages/homepage';

const c = content.sections;

export default function Hx() {
  return (
    <section className="hero fld f-deep" id="hx" data-field="deep" data-rib="84">
      <div className="w">{" "}
        <h1>
          <span>{c.hx.enterpriseAIThatScales}
          </span>{" "}
          <span>{c.hx.startupAIThatShips}
          </span>
        </h1>{" "}
        <div className="hrow">
          <div>
            <p className="hx-lead">{c.hx.fromTheBusinessCase}{" "}
              <b>{c.hx.engineeredToRunIn}
              </b>
            </p>
            <a className="btn lt" href={href('contact')}>
              <span className="btn-lb">{c.hx.discussYourProject}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </i>
            </a>
          </div>{" "}
          <p className="rate">
            <span className="r1">
              <b>{c.hx.s48}
              </b>{" "}{c.hx.s5}{" "}
              <span className="st" aria-hidden="true">{"★★★★★"}
              </span>
            </span>
            <span className="r2">{c.hx.impartialReviewsOn}{" "}
              <b>{c.hx.clutchCo}
              </b>
            </span>
          </p>
        </div>{" "}
      </div>
    </section>
  );
}
