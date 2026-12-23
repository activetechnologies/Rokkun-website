/* devops-cloud-engineering · desktop · section "feature". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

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
            <h2 className="h2" data-rv="">{c.feature.fourStepsFromA}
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
              <h3>{c.feature.reviewAndPlan}
              </h3>
              <p>{c.feature.weMapWhatRuns}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="1">
              <small>{"02"}
              </small>
              <h3>{c.feature.buildInCode}
              </h3>
              <p>{c.feature.twoWeekSprintsEach}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="2">
              <small>{"03"}
              </small>
              <h3>{c.feature.moveAndHarden}
              </h3>
              <p>{c.feature.servicesMoveAcrossOne}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="3">
              <small>{"04"}
              </small>
              <h3>{c.feature.runAndImprove}
              </h3>
              <p>{c.feature.weWatchUptimeReleases}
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
            <div className="swl-c swl-ai" role="cell" data-k="0">{c.feature.mapsResourcesFindsIdle}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="1">{c.feature.draftsTerraformAndPipeline}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="2">{c.feature.writesTestsChecksSecurity}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="3">{c.feature.groupsAlertsDraftsWrite}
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
            <div className="swl-c swl-en" role="cell" data-k="0">{c.feature.setsThePlanAnd}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="1">{c.feature.reviewsEveryChange}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="2">{c.feature.decidesWhenTrafficMoves}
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
            <div className="swl-c swl-own" role="cell" data-k="0">{c.feature.infrastructureMapAndPlan}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="1">{c.feature.infrastructureInYourRepository}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="2">{c.feature.testedBackupsAndRollbacks}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="3">{c.feature.runbooksDashboardsAndDocs}
            </div>
          </div>
        </div>{" "}
        <div className="qfoot" data-rv="">
          <a href="/contact" className="lk">
            <span>{c.feature.askAboutAnInfrastructure}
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
