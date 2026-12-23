/* modernise-existing-systems · desktop · section "signs". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Signs() {
  return (
    <section className="sec grey" id="signs">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.signs.whyModerniseNow}
            </p>
            <h2 className="h2" data-rv="">{c.signs.oldSystemsDontJust}
            </h2>
          </div>{" "}
          <p data-rv="">{c.signs.mostOlderSystemsStill}
          </p>
        </div>{" "}
        <div className="mg4" data-stagger="">{" "}
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <circle cx="22" cy="23" r="14" className="f" />
                <circle cx="22" cy="23" r="10" className="k" />
                <path d="M22 16v7l5 3M19 6h6M22 6v3" />
              </svg>
            </span>
            <small>{"01"}
            </small>
            <h3>{c.signs.everyChangeIsSlow}
            </h3>
            <p className="mt">{c.signs.smallChangesTakeMonths}
            </p>
            <a className="mfit" href="#ready" data-opt="1">
              <span>{c.signs.usuallyFits}
              </span>
              <b>{c.signs.moderniseInStages}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>{" "}
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="5" y="14" width="14" height="16" rx="3" className="k" />
                <rect x="25" y="14" width="14" height="16" rx="3" className="f" />
                <path d="M19 22h2.5M23.5 22H25" />
                <path d="m20 18 4 8" />
              </svg>
            </span>
            <small>{"02"}
            </small>
            <h3>{c.signs.aICantConnect}
            </h3>
            <p className="mt">{c.signs.anAIUseCase}
            </p>
            <a className="mfit" href="#ready" data-opt="0">
              <span>{c.signs.usuallyFits}
              </span>
              <b>{c.signs.keepAndConnect}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>{" "}
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <path d="M22 6 35 11v9c0 8-5.6 14.2-13 17-7.4-2.8-13-9-13-17v-9Z" className="k" />
                <path d="M22 15v9M22 29v.5" />
              </svg>
            </span>
            <small>{"03"}
            </small>
            <h3>{c.signs.outOfSupport}
            </h3>
            <p className="mt">{c.signs.theFrameworkOrPlatform}
            </p>
            <a className="mfit" href="#ready" data-opt="1">
              <span>{c.signs.usuallyFits}
              </span>
              <b>{c.signs.moderniseOrReplace}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>{" "}
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="7" y="10" width="30" height="24" rx="4" className="f" />
                <path d="M7 17h30" />
                <path d="M14 27l5-5 4 3 7-7" className="kk" />
                <path d="M27 18h3v3" />
              </svg>
            </span>
            <small>{"04"}
            </small>
            <h3>{c.signs.payingForAPoor}
            </h3>
            <p className="mt">{c.signs.aSaaSProductCosts}
            </p>
            <a className="mfit" href="#ready" data-opt="2">
              <span>{c.signs.usuallyFits}
              </span>
              <b>{c.signs.replaceOrRetire}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>{" "}
        </div>{" "}
        <div className="qproof" data-rv="">{" "}
          <div className="qproof-s">
            <b>{c.signs.s4050}
            </b>
            <p>{c.signs.fasterModernisationTimelinesWith}{" "}
              <a className="ul" href="https://www.mckinsey.com/featured-insights/highlights/ai-for-it-modernization-faster-cheaper-and-better">{c.signs.mcKinsey}
              </a>
            </p>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
