/* private-and-sovereign-ai · desktop · section "top". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero hx" id="top">{" "}
      <svg className="glass" id="glass" aria-hidden="true" viewBox="0 0 900 760" preserveAspectRatio="xMaxYMax slice" />{" "}
      <div className="wrap hgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.top.privateAndSovereignAI}
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.aIForYourMost}
            </i>
            <i className="hl">
              <span>{c.top.sensitiveData}
              </span>
            </i>
          </h1>{" "}
          <p className="lead" data-rv="">{c.top.weBuildAIThat}
          </p>{" "}
          <div className="hbtns" data-rv="">
            <a href="/contact" className="btn">
              <span className="btn-lb">{c.top.discussYourProject}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
            <a href="#levels" className="lk">
              <span>{c.top.whichSetupDoYou}
              </span>{" "}
              <b aria-hidden="true">{"↓"}
              </b>
            </a>
          </div>{" "}
        </div>{" "}
        <div className="svh" id="svh" aria-label={c.top.illustrationTheSameInternal}>{" "}
          <div className="svh-h">
            <div>
              <span>{c.top.sample}
              </span>
              <b>{c.top.assistantOverCompanyContracts}
              </b>
            </div>
          </div>{" "}
          <div className="svh-seg" role="tablist" aria-label={c.top.setup}>
            <button type="button" role="tab" aria-selected="true" data-l="0">{c.top.secureCloud}
            </button>
            <button type="button" role="tab" aria-selected="false" data-l="1">{c.top.privateCloud}
            </button>
            <button type="button" role="tab" aria-selected="false" data-l="2">{c.top.onPremise}
            </button>
          </div>{" "}
          <div className="svh-m" aria-hidden="true">
            <span>{c.top.yourControl}
            </span>
            <i>
              <em />
              <em />
              <em />
            </i>
          </div>{" "}
          <ul className="svh-rs">
            <li style={{ "--i": "0" }}>
              <span>{c.top.aIModelRunsIn}
              </span>
              <b className="svh-v sh" data-v={"[\"Provider's cloud\", \"Your cloud account\", \"Your own servers\"]"} data-s={"[\"sh\", \"ok\", \"ok\"]"}>
                <em>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <span>{c.top.providersCloud}
                </span>
              </b>
            </li>
            <li style={{ "--i": "1" }}>
              <span>{c.top.questionsSeenBy}
              </span>
              <b className="svh-v sh" data-v={"[\"You; provider if flagged\", \"Your team\", \"Your team only\"]"} data-s={"[\"sh\", \"ok\", \"ok\"]"}>
                <em>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <span>{c.top.youProviderIfFlagged}
                </span>
              </b>
            </li>
            <li style={{ "--i": "2" }}>
              <span>{c.top.recordsKeptBy}
              </span>
              <b className="svh-v sh" data-v={"[\"You and the provider\", \"You\", \"You, on your servers\"]"} data-s={"[\"sh\", \"ok\", \"ok\"]"}>
                <em>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <span>{c.top.youAndTheProvider}
                </span>
              </b>
            </li>
            <li style={{ "--i": "3" }}>
              <span>{c.top.lawsThatApply}
              </span>
              <b className="svh-v sh" data-v={"[\"Yours and the provider's\", \"Yours and the cloud's\", \"Yours\"]"} data-s={"[\"sh\", \"sh\", \"ok\"]"}>
                <em>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <span>{c.top.yoursAndTheProviders}
                </span>
              </b>
            </li>
          </ul>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
