/* digital-twin-operations · desktop · section "what". Words live in src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';

const c = content.sections;

export default function What() {
  return (
    <section className="sec" id="what">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap wt">{" "}
        <div className="wt-l">{" "}
          <p className="eb" data-rv="">{c.what.whatItIs}
          </p>
          <h2 className="h2" data-rv="">{c.what.aLiveCopyOf}
          </h2>{" "}
          <p className="wt-p st-lead" data-rv="">{c.what.yourERPCRMHelpdesk}
          </p>{" "}
          <div data-rv="">
            <div className="wt-an">
              <span>{c.what.likeANavigationApp}
              </span>
              <p>{c.what.itShowsWhereTraffic}
              </p>
            </div>
          </div>{" "}
        </div>{" "}
        <div data-rv="">
          <div className="wt-d">{" "}
            <p className="wt-k">{c.what.recordsYourSystemsAlready}
            </p>
            <ul className="wt-src">
              <li>{c.what.eRP}
              </li>
              <li>{c.what.cRM}
              </li>
              <li>{c.what.helpdesk}
              </li>
              <li>{c.what.warehouse}
              </li>
              <li>{c.what.hRSystem}
              </li>
            </ul>{" "}
            <span className="wt-arr" aria-hidden="true" />{" "}
            <p className="wt-k">{c.what.theTwin}
            </p>
            <ol className="wt-pt">
              <li>
                <span className="wt-ic" aria-hidden="true">
                  <svg viewBox="0 0 44 44">
                    <rect x="7" y="9" width="18" height="24" rx="2" className="f" />
                    <rect x="19" y="13" width="18" height="24" rx="2" className="k" />
                    <path d="M23 21h10M23 26h10M23 31h6" />
                  </svg>
                </span>
                <div>
                  <b>{c.what.mirror}
                  </b>
                  <p>{c.what.itStaysInStep}
                  </p>
                </div>
              </li>
              <li>
                <span className="wt-ic" aria-hidden="true">
                  <svg viewBox="0 0 44 44">
                    <circle cx="12" cy="13" r="4" className="k" />
                    <circle cx="32" cy="13" r="4" className="f" />
                    <circle cx="22" cy="31" r="4" className="f" />
                    <path d="M15.5 15 19.5 28M28.5 15 24.5 28M16 13h12" />
                  </svg>
                </span>
                <div>
                  <b>{c.what.model}
                  </b>
                  <p>{c.what.itKnowsYourRules}
                  </p>
                </div>
              </li>
              <li>
                <span className="wt-ic" aria-hidden="true">
                  <svg viewBox="0 0 44 44">
                    <path d="M8 32c5-12 10-17 14-17s8 5 14 17" className="n" />
                    <path d="M8 32h28" />
                    <path d="M28 7l6 4-6 4Z" className="k" />
                    <path d="M14 11h14" strokeDasharray="2 3" />
                  </svg>
                </span>
                <div>
                  <b>{c.what.simulate}
                  </b>
                  <p>{c.what.itReplaysThePast}
                  </p>
                </div>
              </li>
            </ol>{" "}
            <p className="wt-n">
              <span className="wt-tk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.what.noSensorsOrNew}
            </p>{" "}
          </div>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
