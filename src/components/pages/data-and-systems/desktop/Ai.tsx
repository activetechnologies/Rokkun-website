/* data-and-systems · desktop · section "ai". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Ai() {
  return (
    <section className="sec" id="ai">{" "}
      <div className="wrap aigrid">{" "}
        <div className="aitext">{" "}
          <p className="eb" data-rv="">{c.ai.builtForAI}
          </p>
          <h2 className="h2" data-rv="">{c.ai.reportsCanWaitFor}
          </h2>{" "}
          <p className="rk-lead" data-rv="">{c.ai.aIReadsAndActs}
          </p>{" "}
        </div>{" "}
        <div className="cmp2 card" id="cmp2" data-rv="" data-in="" role="table" aria-label={c.ai.dataBuiltForReports}>{" "}
          <div className="c2h" role="row">
            <span role="columnheader" />
            <span role="columnheader">{c.ai.builtForReports}
            </span>
            <span role="columnheader" className="ai">{c.ai.builtForAI}
            </span>
          </div>{" "}
          <div className="c2r" role="row" style={{ "--d": "0ms" }}>
            <span role="rowheader">{c.offer.freshness}
            </span>
            <span role="cell" className="rp">{c.ai.updatedOvernight}
            </span>
            <span role="cell" className="ai">
              <i>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </i>{c.ai.updatedAsTheWork}
            </span>
          </div>
          <div className="c2r" role="row" style={{ "--d": "120ms" }}>
            <span role="rowheader">{c.ai.access}
            </span>
            <span role="cell" className="rp">{c.ai.checkedWhenADashboard}
            </span>
            <span role="cell" className="ai">
              <i>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </i>{c.ai.checkedOnEveryRecord}
            </span>
          </div>
          <div className="c2r" role="row" style={{ "--d": "240ms" }}>
            <span role="rowheader">{c.top.documents}
            </span>
            <span role="cell" className="rp">{c.ai.leftInSharedDrives}
            </span>
            <span role="cell" className="ai">
              <i>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </i>{c.ai.indexedWithAccessRules}
            </span>
          </div>
          <div className="c2r" role="row" style={{ "--d": "360ms" }}>
            <span role="rowheader">{c.ai.definitions}
            </span>
            <span role="cell" className="rp">{c.ai.writtenIntoEachReport}
            </span>
            <span role="cell" className="ai">
              <i>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </i>{c.ai.oneLayerThatAI}
            </span>
          </div>
          <div className="c2r" role="row" style={{ "--d": "480ms" }}>
            <span role="rowheader">{c.ai.direction}
            </span>
            <span role="cell" className="rp">{c.ai.readOnly}
            </span>
            <span role="cell" className="ai">
              <i>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </i>{c.ai.aIWritesBackValidated}
            </span>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
