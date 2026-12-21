/* data-and-systems · mobile · section "run". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Run() {
  return (
    <section className="s wh" id="run" data-ch="How it runs">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.run.howItRuns}
          </span>
          <h2 className="h2 kt">{c.run.fourStepsFromMap}
          </h2>
          <p className="ld rv">{c.run.eachStepLeavesYou}
          </p>
        </div>{" "}
        <div className="rn" id="rn">{" "}
          <div className="hk" id="hk">
            <div className="hk-h">
              <span>{c.run.yoursToKeep}
              </span>
              <b id="hkn">{c.run.s0Of4}
              </b>
            </div>
            <div className="hk-s">
              <i>{c.run.map}
              </i>
              <i>{c.run.fix}
              </i>
              <i>{c.run.test}
              </i>
              <i>{c.run.handover}
              </i>
            </div>
          </div>{" "}
          <ol className="sp" id="sp">
            <span className="sp-r" aria-hidden="true">
              <b />
            </span>{" "}
            <li>
              <span className="sp-d" aria-hidden="true">{"1"}
              </span>
              <div className="sp-t">
                <small className="n">{"01"}
                </small>
                <em className="tag">{c.run.startHereFixedScope}
                </em>
              </div>
              <h3>{c.run.map}
              </h3>
              <p>{c.run.weMapTheData}
              </p>
              <p className="yo">
                <span>{c.run.youOwn}
                </span>{c.run.aSourceMapAnd}
              </p>
            </li>{" "}
            <li>
              <span className="sp-d" aria-hidden="true">{"2"}
              </span>
              <div className="sp-t">
                <small className="n">{"02"}
                </small>
              </div>
              <h3>{c.run.fix}
              </h3>
              <p>{c.run.weBuildOrRepair}
              </p>
              <p className="yo">
                <span>{c.run.youOwn}
                </span>{c.run.pipelinesAndCodeMetric}
              </p>
            </li>{" "}
            <li>
              <span className="sp-d" aria-hidden="true">{"3"}
              </span>
              <div className="sp-t">
                <small className="n">{"03"}
                </small>
              </div>
              <h3>{c.run.connectAndTest}
              </h3>
              <p>{c.run.weConnectTheSystems}
              </p>
              <p className="yo">
                <span>{c.run.youOwn}
                </span>{c.run.integrationTestsAndInterface}
              </p>
            </li>{" "}
            <li>
              <span className="sp-d" aria-hidden="true">{"4"}
              </span>
              <div className="sp-t">
                <small className="n">{"04"}
                </small>
              </div>
              <h3>{c.run.confirmAndHandOver}
              </h3>
              <p>{c.run.weRecordTheBaseline}
              </p>
              <p className="yo">
                <span>{c.run.youOwn}
                </span>{c.run.aBaselineReportAnd}
              </p>
            </li>{" "}
          </ol>{" "}
        </div>{" "}
        <div className="rn-f rv">
          <a className="tl" href="#contact">
            <span>{c.run.askAboutAData}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="note">{c.run.supportAfterwardsIsOptional}
          </p>
        </div>{" "}
        <div className="xp rv">
          <button type="button" aria-expanded="false">{c.run.whatWeNeedFrom}
            <i className="pm" aria-hidden="true" />
          </button>
          <div className="cl">
            <div>
              <p className="xp-p">{c.run.accessToTheSystems2}{" "}
                <a className="rk-il" href="/ai-transformation/ai-strategy">{c.faq.aIStrategy}
                </a>{"."}
              </p>
            </div>
          </div>
        </div>{" "}
        <div className="xp rv">
          <button type="button" aria-expanded="false">{c.run.coveredInOtherStages}
            <i className="pm" aria-hidden="true" />
          </button>
          <div className="cl">
            <div>
              <p className="xp-p">{c.run.strategyAndGovernancePolicy2}{" "}
                <a className="rk-il" href="/ai-transformation/ai-strategy">{c.faq.aIStrategy}
                </a>{c.run.peopleTrainingAndAdoption}{" "}
                <a className="rk-il" href="/ai-transformation/run-and-scale">{c.run.runAndScale}
                </a>{"."}
              </p>
            </div>
          </div>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
