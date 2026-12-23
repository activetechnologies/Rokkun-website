/* data-and-systems · desktop · section "signs". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Signs() {
  return (
    <section className="sec grey" id="signs">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap sgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.signs.theReadinessGap}
          </p>{" "}
          <h2 className="h2 xl" data-rv="">{c.signs.aIRarelyFailsBecause}
          </h2>{" "}
          <p className="rk-lead" data-rv="" style={{ "margin": "24px 0 0", "fontSize": "18px", "lineHeight": "1.6" }}>{c.signs.itFailsWhenIt}
          </p>{" "}
          <div className="stat" data-rv="" data-in="">
            <b>
              <span data-count="60">{c.signs.s60}
              </span>{"%"}
            </b>
            <p>{c.signs.ofAIProjectsUnsupported}{" "}
              <a className="ul" href="https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk" style={{ "color": "var(--acc)" }}>{c.signs.gartner2025}
              </a>
            </p>
          </div>{" "}
        </div>{" "}
        <div className="card chk" data-rv="">{" "}
          <div role="group" aria-label={c.signs.signsYourDataIsnt}>
            <button role="checkbox" aria-checked="false">
              <span className="bx">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>{c.signs.twoReportsGiveDifferent}
              </span>
            </button>
            <button role="checkbox" aria-checked="false">
              <span className="bx">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>{c.signs.theSameCustomerAppears}
              </span>
            </button>
            <button role="checkbox" aria-checked="false">
              <span className="bx">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>{c.signs.anAITestWorked}
              </span>
            </button>
            <button role="checkbox" aria-checked="false">
              <span className="bx">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>{c.signs.teamsExportDataTo}
              </span>
            </button>
            <button role="checkbox" aria-checked="false">
              <span className="bx">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>{c.signs.nobodyCanSayWho}
              </span>
            </button>
          </div>{" "}
          <div className="meter">
            <div className="segs" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <p className="mtext" id="mtext" aria-live="polite">{c.signs.tickTheOnesYou}
            </p>
          </div>{" "}
          <a href="/contact" className="lk mcta" id="mcta" style={{ "marginTop": "14px" }}>
            <span>{c.top.discussYourAIInitiative}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
