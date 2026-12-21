/* data-and-systems · desktop · section "run". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Run() {
  return (
    <section className="sec" id="run">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div style={{ "maxWidth": "680px" }}>
            <p className="eb" data-rv="">{c.run.howItRuns}
            </p>
            <h2 className="h2" data-rv="">{c.run.fourStepsFromMap}
            </h2>
          </div>{" "}
          <p data-rv="">{c.run.eachStepLeavesYou}
          </p>
        </div>{" "}
        <ol className="qs2" id="qs2">
          <li>
            <small>{"01"}
              <em className="mtag">{c.run.startHereFixedScope}
              </em>
            </small>
            <h3>{c.run.map}
            </h3>
            <p>{c.run.weMapTheData}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.aSourceMapAnd}
            </p>
          </li>
          <li>
            <small>{"02"}
            </small>
            <h3>{c.run.fix}
            </h3>
            <p>{c.run.weBuildOrRepair}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.pipelinesAndCodeMetric}
            </p>
          </li>
          <li>
            <small>{"03"}
            </small>
            <h3>{c.run.connectAndTest}
            </h3>
            <p>{c.run.weConnectTheSystems}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.integrationTestsAndInterface}
            </p>
          </li>
          <li>
            <small>{"04"}
            </small>
            <h3>{c.run.confirmAndHandOver}
            </h3>
            <p>{c.run.weRecordTheBaseline}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.aBaselineReportAnd}
            </p>
          </li>
        </ol>{" "}
        <div className="qf2" data-rv="">
          <a href="#contact" className="lk">
            <span>{c.run.askAboutAData}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <p>{c.run.supportAfterwardsIsOptional}
          </p>
        </div>{" "}
        <div className="notes" data-rv="">{" "}
          <div>
            <h4>{c.run.whatWeNeedFrom}
            </h4>
            <p>{c.run.accessToTheSystems}
            </p>
          </div>{" "}
          <div>
            <h4>{c.run.coveredInOtherStages}
            </h4>
            <p>{c.run.strategyAndGovernancePolicy}
            </p>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
