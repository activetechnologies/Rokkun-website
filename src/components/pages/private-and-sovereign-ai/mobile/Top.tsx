/* private-and-sovereign-ai · mobile · section "top". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.privateAndSovereignAI}
        </span>{" "}
        <h1>
          <i>{c.top.aIForYourMost}
          </i>
          <i>{c.top.sensitiveData}
          </i>
        </h1>{" "}
        <p className="ld">{c.top.weBuildAIThat}
        </p>{" "}
        <div className="cta">
          <a className="btn" href="#contact">
            <span className="btn-lb">{c.top.discussYourProject}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
        </div>{" "}
        <div className="svh svm-hc" id="svh" aria-label={c.top.illustrationTheSameInternal2}>{" "}
          <div className="svh-h">
            <span>{c.top.sample}
            </span>
            <b>{c.top.assistantOverCompanyContracts}
            </b>
          </div>{" "}
          <div className="svh-seg" role="tablist" aria-label={c.top.setup}>
            <button type="button" role="tab" aria-selected="true" data-l="0">{c.top.secureCloud}
            </button>
            <button type="button" role="tab" aria-selected="false" data-l="1">{c.top.privateCloud}
            </button>
            <button type="button" role="tab" aria-selected="false" data-l="2">{c.top.onPremise}
            </button>
          </div>{" "}
          <ul className="svh-rs">
            <li>
              <span>{c.top.aIModelRunsIn}
              </span>
              <b className="svh-v sh" data-v={"[\"Provider's cloud\", \"Your cloud account\", \"Your own servers\"]"} data-s={"[\"sh\", \"ok\", \"ok\"]"}>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <span>{c.top.providersCloud}
                </span>
              </b>
            </li>
            <li>
              <span>{c.top.questionsSeenBy}
              </span>
              <b className="svh-v sh" data-v={"[\"You; provider if flagged\", \"Your team\", \"Your team only\"]"} data-s={"[\"sh\", \"ok\", \"ok\"]"}>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <span>{c.top.youProviderIfFlagged}
                </span>
              </b>
            </li>
            <li>
              <span>{c.top.recordsKeptBy}
              </span>
              <b className="svh-v sh" data-v={"[\"You and the provider\", \"You\", \"You, on your servers\"]"} data-s={"[\"sh\", \"ok\", \"ok\"]"}>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </em>
                <span>{c.top.youAndTheProvider}
                </span>
              </b>
            </li>
            <li>
              <span>{c.top.lawsThatApply}
              </span>
              <b className="svh-v sh" data-v={"[\"Yours and the provider's\", \"Yours and the cloud's\", \"Yours\"]"} data-s={"[\"sh\", \"sh\", \"ok\"]"}>
                <em>
                  <svg viewBox="0 0 12 12">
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
