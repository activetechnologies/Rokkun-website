/* run-and-scale · mobile · section "trace". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Trace() {
  return (
    <section className="s wh" id="trace" data-ch="Improve">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.build.continuousImprovement}
          </span>
          <h2 className="h2 kt">{c.trace.everyRunRecordedEvery}
          </h2>
          <p className="ld rv st-lead">{c.trace.tracingStartsInThe2}
          </p>
        </div>{" "}
        <ul className="ci4 rv" id="ci4">
          <li>
            <button type="button" data-k="tr4" data-t="Example trace">
              <i className="ci4-i" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M2 4h5M4 8h7M6 12h8" />
                </svg>
              </i>
              <span>
                <b>{c.trace.exampleTrace}
                </b>
                <small>{c.trace.invoiceProcessingWith1}
                </small>
              </span>
              <span className="ci4-pk ci4-pk-t" aria-hidden="true">
                <i style={{ "--a": "0", "--b": "6" }} />
                <i style={{ "--a": "6", "--b": "30" }} />
                <i style={{ "--a": "30", "--b": "34" }} />
                <i style={{ "--a": "36", "--b": "56" }} />
                <i className="h" style={{ "--a": "56", "--b": "86" }} />
                <i style={{ "--a": "86", "--b": "97" }} />
              </span>
            </button>
          </li>
          <li>
            <button type="button" data-k="rn4" data-t="The improvement loop">
              <i className="ci4-i" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M13 8a5 5 0 1 1-1.5-3.6" />
                  <path d="M13.2 2.5v2.6h-2.6" />
                </svg>
              </i>
              <span>
                <b>{c.trace.theImprovementLoop}
                </b>
                <small>{c.trace.howThatCorrectionShips}
                </small>
              </span>
              <span className="ci4-pk ci4-pk-v" aria-hidden="true">
                <s>{c.trace.v13}
                </s>
                <b>{c.trace.v14}
                </b>
              </span>
            </button>
          </li>
        </ul>{" "}
        <div className="ci4-hold" hidden>{" "}
          <div className="tr4" id="tr4" data-unique="">{" "}
            <div className="tr4-h">
              <div>
                <small>{c.gap.illustration}
                </small>
                <b>{c.trace.invoiceProcessingFinance}
                </b>
              </div>
              <em>{c.top.rUN30418}
              </em>
            </div>{" "}
            <ul className="tr4-l">
              <li>
                <div className="tr4-i " style={{ "--i": "0", "--a": "0%", "--b": "2%" }}>
                  <span className="nm">{c.trace.invoiceReceived}
                    <span className="ty">{c.trace.input}
                    </span>
                  </span>
                  <span className="tm">{c.trace.s02s}
                  </span>
                  <span className="bar">
                    <i />
                  </span>
                </div>
              </li>
              <li>
                <div className="tr4-i " style={{ "--i": "1", "--a": "2%", "--b": "34%" }}>
                  <span className="nm">{c.trace.invoiceRead}
                    <span className="ty">{c.trace.documentAI}
                    </span>
                  </span>
                  <span className="tm">{c.trace.s26s}
                  </span>
                  <span className="bar">
                    <i />
                  </span>
                </div>
              </li>
              <li>
                <div className="tr4-i " style={{ "--i": "2", "--a": "34%", "--b": "37%" }}>
                  <span className="nm">{c.trace.matchedToThePO}
                    <span className="ty">{c.trace.rules}
                    </span>
                  </span>
                  <span className="tm">{c.trace.s01s}
                  </span>
                  <span className="bar">
                    <i />
                  </span>
                </div>
              </li>
              <li>
                <div className="tr4-i flag" style={{ "--i": "3", "--a": "37%", "--b": "54%" }}>
                  <span className="nm">{c.trace.accountCoded}
                    <span className="ty">{c.trace.model}
                    </span>
                  </span>
                  <span className="tm">{c.trace.s13s}
                  </span>
                  <span className="bar">
                    <i />
                  </span>
                </div>
              </li>
              <li>
                <div className="tr4-i hum" style={{ "--i": "4", "--a": "54%", "--b": "86%" }}>
                  <span className="nm">{c.trace.accountsPayableReview}
                    <span className="ty">{c.trace.person}
                    </span>
                  </span>
                  <span className="tm">{c.portfolio.review}
                  </span>
                  <span className="bar">
                    <i />
                  </span>
                </div>
              </li>
              <li>
                <div className="tr4-i " style={{ "--i": "5", "--a": "86%", "--b": "95%" }}>
                  <span className="nm">{c.trace.postedToTheERP}
                    <span className="ty">{c.trace.toolERP}
                    </span>
                  </span>
                  <span className="tm">{c.trace.s06s}
                  </span>
                  <span className="bar">
                    <i />
                  </span>
                </div>
              </li>
            </ul>{" "}
            <div className="tr4-d" id="tr4d" aria-live="polite" />{" "}
            <p className="tr4-f">
              <span>{c.trace.s6Steps48s}
              </span>
              <b>{c.trace.s1Correction}
              </b>
            </p>{" "}
          </div>{" "}
          <div className="rn4" id="rn4" data-unique="">{" "}
            <div className="rn4-h">
              <div>
                <small>{c.gap.illustration}
                </small>
                <b>{c.trace.invoiceProcessing}
                </b>
              </div>
              <span className="rn4-v" aria-live="polite">
                <s id="rn4a">{c.trace.v13}
                </s>
                <i aria-hidden="true">{"→"}
                </i>
                <b id="rn4b">{c.trace.v14}
                </b>
              </span>
            </div>{" "}
            <ol className="rn4-p" aria-hidden="true">
              <li>
                <i />
              </li>
              <li>
                <i />
              </li>
              <li>
                <i />
              </li>
              <li>
                <i />
              </li>
              <li>
                <i />
              </li>
            </ol>{" "}
            <ul className="rn4-l">
              <li>
                <small>{c.trace.s01TraceTheRun}
                </small>
                <p>
                  <span>{c.trace.rUN30418IsFlagged}
                  </span>
                </p>
              </li>
              <li>
                <small>{c.trace.s02FindTheCause}
                </small>
                <p>
                  <span>{c.trace.theModelCodedLaptop}
                  </span>
                </p>
              </li>
              <li>
                <small>{c.trace.s03TurnItInto}
                </small>
                <p>
                  <span>{c.trace.theInvoiceJoinsThe}
                  </span>
                </p>
              </li>
              <li>
                <small>{c.trace.s04PickTheFix}
                </small>
                <p>
                  <span>{c.trace.aPromptChangeIt}
                  </span>
                </p>
              </li>
              <li>
                <small>{c.trace.s05Release}
                </small>
                <p>
                  <span>{c.trace.aFinanceLeadSigns2}
                  </span>
                </p>
              </li>
            </ul>{" "}
            <p className="rn4-f">{c.trace.runsForEverySystem}
            </p>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
