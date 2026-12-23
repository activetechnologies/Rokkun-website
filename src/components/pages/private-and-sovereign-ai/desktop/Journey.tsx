/* private-and-sovereign-ai · desktop · section "journey". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Journey() {
  return (
    <section className="sec grey" id="journey">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.journey.partOfYourAI}
            </p>
            <h2 className="h2" data-rv="">{c.journey.securityPlannedFromDay}
            </h2>
          </div>{" "}
          <p data-rv="">{c.journey.privateAndSovereignAI}
          </p>
        </div>{" "}
        <ol className="qsteps dt-steps jr" data-stagger="" data-in="">
          <li>
            <small>{c.journey.s01Strategy}
            </small>
            <h3>{c.journey.decideWhatEachUse}
            </h3>
            <p>{c.journey.whenWeChooseWhere}
            </p>
            <p className="qown">
              <span>{c.journey.youOwn}
              </span>{c.journey.aRecommendedSetupPer}
            </p>
            <p className="jr-k">
              <a href="/ai-transformation/ai-strategy" className="lk">
                <span>{c.journey.aIStrategy}
                </span>{" "}
                <b aria-hidden="true">{"→"}
                </b>
              </a>
            </p>
          </li>
          <li>
            <small>{c.journey.s02Readiness}
            </small>
            <h3>{c.journey.prepareYourDataSafely}
            </h3>
            <p>{c.journey.beforeAnyAISees}
            </p>
            <p className="qown">
              <span>{c.journey.youOwn}
              </span>{c.journey.labelledDataAccessRules}
            </p>
            <p className="jr-k">
              <a href="/ai-transformation/prepare-your-data-and-systems" className="lk">
                <span>{c.journey.prepareYourData}
                </span>{" "}
                <b aria-hidden="true">{"→"}
                </b>
              </a>
            </p>
          </li>
          <li>
            <small>{c.journey.s03PutAITo}
            </small>
            <h3>{c.journey.buildItWhereIt}
            </h3>
            <p>{c.journey.weBuildTheAI}
            </p>
            <p className="qown">
              <span>{c.journey.youOwn}
              </span>{c.journey.theWorkingSystemAnd}
            </p>
            <p className="jr-k">
              <a href="/ai-transformation/put-ai-to-work" className="lk">
                <span>{c.journey.putAIToWork}
                </span>{" "}
                <b aria-hidden="true">{"→"}
                </b>
              </a>
            </p>
          </li>
          <li>
            <small>{c.journey.s04RunAndScale}
            </small>
            <h3>{c.journey.proveItAndKeep}
            </h3>
            <p>{c.journey.weTestForAttacks}
            </p>
            <p className="qown">
              <span>{c.journey.youOwn}
              </span>{c.journey.testReportsAuditEvidence}
            </p>
            <p className="jr-k">
              <a href="/ai-transformation/run-and-scale" className="lk">
                <span>{c.journey.runAndScale}
                </span>{" "}
                <b aria-hidden="true">{"→"}
                </b>
              </a>
            </p>
          </li>
        </ol>{" "}
        <div className="qfoot" data-rv="">
          <p>{c.journey.alreadyPartWayThrough}
          </p>
        </div>
      </div>{" "}
    </section>
  );
}
