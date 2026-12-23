/* data-engineering · desktop · section "feature". Words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';

const c = content.sections;

export default function Feature() {
  return (
    <section className="sec" id="feature">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.feature.howWeWork}
            </p>
            <h2 className="h2" data-rv="">{c.feature.fourStepsFromScattered}
            </h2>
          </div>{" "}
          <p data-rv="">{c.feature.aIToolsSpeedUp}
          </p>
        </div>{" "}
        <div className="swl" id="swl" role="table" aria-label={c.feature.howWeWorkStep} data-rv="">
          <div className="swl-r swl-hr" role="row">
            <div className="swl-lb swl-lb0" role="columnheader">
              <span>{c.feature.step}
              </span>
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="0">
              <small>{"01"}
                <em className="mtag">{c.feature.startHere}
                </em>
              </small>
              <h3>{c.feature.auditAndAgree}
              </h3>
              <p>{c.feature.weMapYourSources}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="1">
              <small>{"02"}
              </small>
              <h3>{c.feature.buildThePipelines}
              </h3>
              <p>{c.feature.twoWeekSprintsEach}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="2">
              <small>{"03"}
              </small>
              <h3>{c.feature.testTheData}
              </h3>
              <p>{c.feature.everyLoadIsChecked}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="3">
              <small>{"04"}
              </small>
              <h3>{c.feature.runAndGrow}
              </h3>
              <p>{c.feature.weWatchFreshnessFailures}
              </p>
            </div>
          </div>
          <div className="swl-r" role="row">
            <div className="swl-lb" role="rowheader">
              <span className="swl-ic ai">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 2.5l1.3 3.2 3.2 1.3-3.2 1.3L8 11.5 6.7 8.3 3.5 7l3.2-1.3z" />
                  <path d="M12.5 11.5l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" />
                </svg>
              </span>
              <span>{c.feature.aISpeedsUp}
              </span>
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="0">{c.feature.profilesEveryTableFinds}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="1">{c.feature.draftsConnectorsModelsAnd}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="2">{c.feature.writesDataTestsFlags}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="3">{c.feature.groupsFailuresFindsCostly}
            </div>
          </div>
          <div className="swl-r" role="row">
            <div className="swl-lb" role="rowheader">
              <span className="swl-ic en">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <circle cx="8" cy="5.5" r="2.6" />
                  <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                </svg>
              </span>
              <span>{c.feature.ourEngineerDecides}
              </span>
            </div>
            <div className="swl-c swl-en" role="cell" data-k="0">{c.feature.setsTheModelAnd}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="1">{c.feature.reviewsEveryChange}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="2">{c.feature.decidesWhatBlocksA}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="3">{c.feature.setsPrioritiesWithYou}
            </div>
          </div>
          <div className="swl-r" role="row">
            <div className="swl-lb" role="rowheader">
              <span className="swl-ic own">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.2 8.4l3 3 6.6-7" />
                </svg>
              </span>
              <span>{c.feature.youOwn}
              </span>
            </div>
            <div className="swl-c swl-own" role="cell" data-k="0">{c.feature.dataMapAndMetric}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="1">{c.feature.pipelinesInYourRepository}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="2">{c.feature.testsAndDataContracts}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="3">{c.feature.runbooksLineageAndDocs}
            </div>
          </div>
        </div>{" "}
        <div className="qfoot" data-rv="">
          <a href="/contact" className="lk">
            <span>{c.feature.askAboutAData}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <p>{c.feature.fixedFeeForA}
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
