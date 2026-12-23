/* put-ai-to-work · desktop · section "gap". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Gap() {
  return (
    <section className="sec grey" id="gap">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div style={{ "maxWidth": "700px" }}>
            <p className="eb" data-rv="">{c.gap.whyPilotsStall}
            </p>
            <h2 className="h2" data-rv="">{c.gap.mostAIThatWorks}
            </h2>
          </div>{" "}
          <p data-rv="">{c.gap.inDayToDay}
          </p>
        </div>{" "}
        <div className="dv pb-body" id="dv">{" "}
          <div className="dv-demo">{" "}
            <p className="dv-t">
              <span>{c.gap.inTheDemo}
              </span>
              <em>{c.gap.s12SampleInvoices}
              </em>
            </p>{" "}
            <ul>
              <li>
                <span>{c.gap.invoice1001}
                </span>
                <b>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.gap.correct}
                </b>
              </li>
              <li>
                <span>{c.gap.invoice1002}
                </span>
                <b>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.gap.correct}
                </b>
              </li>
              <li>
                <span>{c.gap.invoice1003}
                </span>
                <b>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.gap.correct}
                </b>
              </li>
              <li>
                <span>{c.gap.invoice1004}
                </span>
                <b>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.gap.correct}
                </b>
              </li>
            </ul>{" "}
            <p className="dv-s">
              <b>{c.gap.s12Of12}
              </b>{" "}{c.gap.rightNobodyActedOn}
            </p>{" "}
          </div>{" "}
          <span className="dv-ar" aria-hidden="true">
            <svg viewBox="0 0 40 16">
              <path d="M1 8h36M31 3l6 5-6 5" />
            </svg>
          </span>{" "}
          <div className="dv-live">{" "}
            <p className="dv-t">
              <span>{c.gap.yourFirstWeekLive}
              </span>
              <em>{c.gap.everyInvoiceEveryDay}
              </em>
            </p>{" "}
            <div className="dv-body">{" "}
              <div className="dv-scan" aria-hidden="true">
                <i style={{ "--w": "70%" }} />
                <i style={{ "--w": "52%" }} />
                <i style={{ "--w": "84%" }} />
                <i style={{ "--w": "40%" }} />
                <i style={{ "--w": "66%" }} />
                <span className="dv-q">{c.gap.field}
                </span>
              </div>{" "}
              <ol>
                <li style={{ "--d": "0ms" }}>
                  <span className="dv-k">{c.gap.volume}
                  </span>{c.gap.s2000InvoicesNot}
                </li>
                <li style={{ "--d": "380ms" }}>
                  <span className="dv-k">{c.gap.messyInputs}
                  </span>{c.gap.blurryScansPhotos}
                </li>
                <li style={{ "--d": "760ms" }}>
                  <span className="dv-k">{c.gap.exceptions}
                  </span>{c.gap.noPOOrA}
                </li>
                <li style={{ "--d": "1140ms" }}>
                  <span className="dv-k">{c.gap.yourSystems}
                  </span>{c.gap.mustPostToYour}
                </li>
                <li style={{ "--d": "1520ms" }}>
                  <span className="dv-k">{c.gap.yourPeople}
                  </span>{c.gap.checkedUntilTrusted}
                </li>
              </ol>{" "}
            </div>{" "}
            <p className="dv-s">{c.gap.fiveThingsADemo}
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <div className="gstats pb-ev n2" style={{ "--n": "2" }}>{" "}
          <div className="stat" data-rv="" data-in="">
            <b>
              <span data-count="46">{c.gap.s46}
              </span>{"%"}
            </b>
            <p>{c.gap.ofAIProofsOf}{" "}
              <a className="ul" href="https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results" style={{ "color": "var(--acc)" }}>{c.gap.sPGlobal2025}
              </a>
            </p>
          </div>{" "}
          <div className="stat" data-rv="" data-in="">
            <b>
              <span data-count="40">{c.gap.s40}
              </span>{"%+"}
            </b>
            <p>{c.gap.ofAgenticAIProjects}{" "}
              <a className="ul" href="https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027" style={{ "color": "var(--acc)" }}>{c.gap.gartner2025}
              </a>
            </p>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
