/* home · single · section "hx". Words live in src/content/pages/home.ts. */
import { content } from '@/content/pages/home';
import SvgHxGlass148c17d0 from '@/components/graphics/SvgHxGlass148c17d0';

const c = content.sections;

export default function Hx() {
  return (
    <section className="hx" id="hx">{" "}
      <div className="hx-bg" />
      <SvgHxGlass148c17d0 />{" "}
      <div className="hx-main">
        <div className="wrap">{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.hx.enterpriseAIThatScales}
            </i>
            <i className="hl">
              <span>{c.hx.startupAIThatShips}
              </span>
            </i>
          </h1>{" "}
          <div className="hx-row">{" "}
            <div className="hx-lead">
              <p>{c.hx.fromTheBusinessCase}{" "}
                <b>{c.hx.engineeredToRunIn}
                </b>
              </p>
              <div className="hx-btn-row">
                <a className="btn" href="#contact">
                  <span className="b-t btn-lb">{c.hx.discussYourProject}
                  </span>
                  <span className="b-ar" aria-hidden="true">
                    <svg viewBox="0 0 16 16">
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>{" "}
            <div className="hx-cta">
              <a className="hx-rating" href="#" aria-label={c.hx.rated48Out}>
                <span className="r1">
                  <b>{c.hx.s48}
                  </b>{" "}{c.hx.s5}{" "}
                  <span className="stars" aria-hidden="true">{"★★★★★"}
                  </span>
                </span>
                <span className="r2">{c.hx.impartialReviewsOn}{" "}
                  <b>{c.hx.clutchCo}
                  </b>
                </span>
              </a>
            </div>{" "}
          </div>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
