/* modernise-existing-systems · desktop · section "signs". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Signs() {
  return (
    <section className="sec" id="signs">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.signs.whyModerniseNow}
            </p>
            <h2 className="h2" data-rv="">{c.signs.oldSystemsDontJust}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.signs.mostStillWorkBut}
          </p>
        </div>{" "}
        <div className="mg4" data-stagger="">{" "}
          <div className="qc">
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
