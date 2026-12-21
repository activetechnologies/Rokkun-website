/* forward-deployment-engineering · desktop · section "feature". Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';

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
            <h2 className="h2" data-rv="">{c.feature.fourStepsFromYour}
            </h2>
          </div>{" "}
          <p data-rv="">{c.feature.weLearnYourProduct}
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
              <h3>{c.feature.learnYourProduct}
              </h3>
              <p>{c.feature.ourEngineersWorkInside}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="1">
              <small>{"02"}
              </small>
              <h3>{c.feature.prepareTheCustomer}
              </h3>
              <p>{c.feature.weMeetTheirIT}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="2">
              <small>{"03"}
              </small>
              <h3>{c.feature.customiseAndDeploy}
              </h3>
              <p>{c.feature.weBuildTheirCustomisations}
              </p>
              <i className="swl-ar" aria-hidden="true" />
            </div>
            <div className="swl-c swl-s" role="columnheader" data-k="3">
              <small>{"04"}
              </small>
              <h3>{c.feature.runAndFeedBack}
              </h3>
              <p>{c.feature.weRunTheCustomer}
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
            <div className="swl-c swl-ai" role="cell" data-k="0">{c.feature.readsYourCodeDocs}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="1">{c.feature.draftsSecurityAnswersFrom}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="2">{c.feature.draftsExtensionsConnectorsInstall}
            </div>
            <div className="swl-c swl-ai" role="cell" data-k="3">{c.feature.groupsTicketsAndRequests}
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
            <div className="swl-c swl-en" role="cell" data-k="0">{c.feature.whatIsStandardWhat}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="1">{c.feature.agreesThePlanWith}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="2">{c.feature.reviewsEveryChangeRuns}
            </div>
            <div className="swl-c swl-en" role="cell" data-k="3">{c.feature.sortsEachRequestWith}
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
            <div className="swl-c swl-own" role="cell" data-k="0">{c.feature.aDeploymentPlaybook}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="1">{c.feature.aGoLivePlan}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="2">{c.feature.deploymentCodeInYour}
            </div>
            <div className="swl-c swl-own" role="cell" data-k="3">{c.feature.liveCustomersASorted}
            </div>
          </div>
        </div>{" "}
        <div className="qfoot" data-rv="">
          <a href="#contact" className="lk">
            <span>{c.feature.bringUsTheCustomer}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <p>{c.feature.dedicatedForwardDeployedEngineers}
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
