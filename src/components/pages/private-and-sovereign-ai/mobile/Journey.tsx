/* private-and-sovereign-ai · mobile · section "journey". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Journey() {
  return (
    <section className="s gy" id="journey" data-ch="Part of your AI journey">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.journey.partOfYourAI}
          </span>
          <h2 className="h2 kt">{c.journey.securityPlannedFromDay}
          </h2>
          <p className="ld rv">{c.journey.privateAndSovereignAI}
          </p>
        </div>{" "}
        <ol className="stm rv" id="stm">
          <li>
            <small>{c.journey.s01Strategy}
            </small>
            <b>{c.journey.decideWhatEachUse}
            </b>
            <p>{c.journey.whenWeChooseWhere}
            </p>
            <div className="own">
              <span>{c.journey.youOwn}
              </span>
              <p>{c.journey.aRecommendedSetupPer}
              </p>
            </div>
            <a className="tl" href="/ai-transformation/ai-strategy">
              <span>{c.journey.aIStrategy}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </li>
          <li>
            <small>{c.journey.s02Readiness}
            </small>
            <b>{c.journey.prepareYourDataSafely}
            </b>
            <p>{c.journey.beforeAnyAISees}
            </p>
            <div className="own">
              <span>{c.journey.youOwn}
              </span>
              <p>{c.journey.labelledDataAccessRules}
              </p>
            </div>
            <a className="tl" href="/ai-transformation/prepare-your-data-and-systems">
              <span>{c.journey.prepareYourData}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </li>
          <li>
            <small>{c.journey.s03PutAITo}
            </small>
            <b>{c.journey.buildItWhereIt}
            </b>
            <p>{c.journey.weBuildTheAI}
            </p>
            <div className="own">
              <span>{c.journey.youOwn}
              </span>
              <p>{c.journey.theWorkingSystemAnd}
              </p>
            </div>
            <a className="tl" href="/ai-transformation/put-ai-to-work">
              <span>{c.journey.putAIToWork}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </li>
          <li>
            <small>{c.journey.s04RunAndScale}
            </small>
            <b>{c.journey.proveItAndKeep}
            </b>
            <p>{c.journey.weTestForAttacks}
            </p>
            <div className="own">
              <span>{c.journey.youOwn}
              </span>
              <p>{c.journey.testReportsAuditEvidence}
              </p>
            </div>
            <a className="tl" href="/ai-transformation/run-and-scale">
              <span>{c.journey.runAndScale}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </li>
        </ol>{" "}
        <a className="tl" href="/contact">
          <span>{c.journey.askAboutAData}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
        <p className="stm-n rv">{c.journey.alreadyPartWayThrough}
        </p>{" "}
        <div className="nwm rv">
          <p className="nwm-tg">
            <i aria-hidden="true" />{c.journey.buildingNow}
          </p>
          <h3>{c.journey.sovereignAIForA}
          </h3>
          <p className="nwm-p">{c.journey.weAreBuildingSovereign}
          </p>{" "}
          <dl className="nwm-r">
            <div>
              <dt>{c.journey.client}
              </dt>
              <dd>{c.journey.aMumbaiBasedCloud}
              </dd>
            </div>
            <div>
              <dt>{c.top.setup}
              </dt>
              <dd>{c.journey.sovereignOpenModelsOn}
              </dd>
            </div>
            <div>
              <dt>{c.journey.status}
              </dt>
              <dd>{c.journey.inProgressNotYet}
              </dd>
            </div>
            <div>
              <dt>{c.journey.results}
              </dt>
              <dd>{c.journey.sharedOnceLiveWith}
              </dd>
            </div>
          </dl>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
