/* data-and-systems · mobile · section "ai". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Ai() {
  return (
    <section className="s wh" id="ai" data-ch="Built for AI">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.ai.builtForAI}
          </span>
          <h2 className="h2 kt">{c.ai.reportsCanWaitFor}
          </h2>
          <p className="ld rv">{c.ai.aIReadsAndActs}
          </p>
        </div>{" "}
        <div className="bfa rv" id="bfa" data-m="0">{" "}
          <div className="bfa-t" role="group" aria-label={c.ai.showAPlatform}>
            <span className="bfa-th" aria-hidden="true" />
            <button type="button" aria-pressed="true">{c.ai.builtForReports}
            </button>
            <button type="button" aria-pressed="false">{c.ai.builtForAI}
            </button>
          </div>{" "}
          <div className="bfa-c">
            <span className="bfa-ck">
              <i />
            </span>
            <div>
              <span>{c.top.dataAge}
              </span>
              <b id="bfaa">{c.ai.updatedOvernight}
              </b>
            </div>
          </div>{" "}
          <ul className="bfa-l">{" "}
            <li>
              <span>{c.offer.freshness}
              </span>
              <p>
                <i className="ck">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <em>{c.ai.updatedOvernight}
                </em>
                <em>{c.ai.updatedAsTheWork}
                </em>
              </p>
            </li>{" "}
            <li>
              <span>{c.ai.access}
              </span>
              <p>
                <i className="ck">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <em>{c.ai.checkedWhenADashboard}
                </em>
                <em>{c.ai.checkedOnEveryRecord}
                </em>
              </p>
            </li>{" "}
            <li>
              <span>{c.top.documents}
              </span>
              <p>
                <i className="ck">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <em>{c.ai.leftInSharedDrives}
                </em>
                <em>{c.ai.indexedWithAccessRules}
                </em>
              </p>
            </li>{" "}
            <li>
              <span>{c.ai.definitions}
              </span>
              <p>
                <i className="ck">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <em>{c.ai.writtenIntoEachReport}
                </em>
                <em>{c.ai.oneLayerThatAI}
                </em>
              </p>
            </li>{" "}
            <li>
              <span>{c.ai.direction}
              </span>
              <p>
                <i className="ck">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <em>{c.ai.readOnly}
                </em>
                <em>{c.ai.aIWritesBackValidated}
                </em>
              </p>
            </li>{" "}
          </ul>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
