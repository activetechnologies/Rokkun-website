/* digital-twin-operations · desktop · section "run". Words live in src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';

const c = content.sections;

export default function Run() {
  return (
    <section className="sec grey" id="run">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.run.howWeWork}
            </p>
            <h2 className="h2" data-rv="">{c.run.fromFirstRecordsTo}
            </h2>
          </div>{" "}
          <p data-rv="">{c.run.oneWorkflowOneDecision}
          </p>
        </div>{" "}
        <div className="swl" id="swl" role="table" aria-label={c.run.howWeWorkStep} data-rv="">
          <div className="swl-r swl-hr" role="row">
            <div className="swl-lb swl-lb0" role="columnheader">
              <span>{c.run.step}
              </span>
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="0">
              <small>{"01"}
                <em className="mtag">{c.run.startHere}
                </em>
              </small>
              <h3>{c.run.scope}
              </h3>
              <p>{c.run.weAgreeTheWorkflow}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="1">
              <small>{"02"}
              </small>
              <h3>{c.run.map}
              </h3>
              <p>{c.run.weConnectReadOnly}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="2">
              <small>{"03"}
              </small>
              <h3>{c.run.modelAndTest}
              </h3>
              <p>{c.run.weBuildTheModel}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="3">
              <small>{"04"}
              </small>
              <h3>{c.run.decideAndTrack}
              </h3>
              <p>{c.run.yourOwnerDecidesAnd}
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
              <span>{c.run.aISpeedsUp}
              </span>
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="0">{c.run.pullsAFirstSample}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="1">{c.run.matchesRecordsAcrossSystems}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="2">{c.run.replaysLastQuarterHundreds}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="3">{c.run.flagsAnyWeekThat}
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
              <span>{c.run.yourProcessOwner}
              </span>
            </div>
            <div className="swl-c swl-en" role="cell" data-k="0">{c.run.agreesTheDecisionTo}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="1">{c.run.checksTheRoutesAnd}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="2">{c.run.confirmsTheAssumptionBehind}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="3">{c.run.makesTheCallThen}
            </div>
          </div>
          <div className="swl-r" role="row">
            <div className="swl-lb" role="rowheader">
              <span className="swl-ic own">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.2 8.4l3 3 6.6-7" />
                </svg>
              </span>
              <span>{c.run.youOwn}
              </span>
            </div>
            <div className="swl-c swl-own" role="cell" data-k="0">{c.run.aOnePageScope}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="1">{c.run.theEventLogAnd}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="2">{c.run.theModelTheReplay}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="3">{c.run.aDecisionNoteAnd}
            </div>
          </div>
        </div>{" "}
        <div className="qfoot" data-rv="">
          <a href="#contact" className="lk">
            <span>{c.run.askAboutScopingA}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <p>{c.run.indicativePlanForOne}
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
