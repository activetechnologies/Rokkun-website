/* modernise-existing-systems · desktop · section "ai". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Ai() {
  return (
    <section className="sec" id="ai">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.ai.lowerRisk}
            </p>
            <h2 className="h2" data-rv="">{c.ai.bigEnoughToCarry}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.ai.aFailedCutoverOn}
          </p>
        </div>{" "}
        <div className="qt" role="table" aria-label={c.ai.whosThereWhenIt} data-rv="" data-in="">{" "}
          <div className="qt-r qt-hd" role="row">
            <span role="columnheader">{c.ai.whosThereWhenIt2}
            </span>
            <span role="columnheader">{c.ai.aFreelancer}
            </span>
            <span role="columnheader">{c.ai.yourOwnSmallTeam}
            </span>
            <span role="columnheader">{c.ai.aGlobalConsultancy}
            </span>
            <span role="columnheader" className="qk">{c.ai.rokkun}
            </span>
          </div>{" "}
          <div className="qt-r" role="row">
            <span role="rowheader">{c.ai.reEngineeringExperience}
            </span>
            <span role="cell">{c.ai.oftenTheirFirstSystem}
            </span>
            <span role="cell">{c.ai.builtTheSystemRarely}
            </span>
            <span role="cell">{c.ai.deepPricedForThe}
            </span>
            <span role="cell" className="qk">{c.ai.manyComplexSystemsRe}
            </span>
          </div>{" "}
          <div className="qt-r" role="row">
            <span role="rowheader">{c.ai.knowingTheOldSystem}
            </span>
            <span role="cell">{c.ai.learnedAsTheyGo}
            </span>
            <span role="cell">{c.ai.heldByOneOr}
            </span>
            <span role="cell">{c.ai.aLargeTeamAt}
            </span>
            <span role="cell" className="qk">{c.ai.capturedInTestsAnd}
            </span>
          </div>{" "}
          <div className="qt-r" role="row">
            <span role="rowheader">{c.ai.ifCutoverGoesWrong}
            </span>
            <span role="cell">{c.ai.noTestedPlanOne}
            </span>
            <span role="cell">{c.ai.fixedUnderPressure}
            </span>
            <span role="cell">{c.ai.aFormalPlanSized}
            </span>
            <span role="cell" className="qk">{c.ai.aRollbackRehearsedBefore}
            </span>
          </div>{" "}
          <div className="qt-r" role="row">
            <span role="rowheader">{c.ai.backupsAndRecovery}
            </span>
            <span role="cell">{c.ai.rarelyPlanned}
            </span>
            <span role="cell">{c.ai.testedAfterTheFirst}
            </span>
            <span role="cell">{c.ai.formalAndCostly}
            </span>
            <span role="cell" className="qk">{c.ai.testedBeforeGoLive}
            </span>
          </div>{" "}
          <div className="qt-r" role="row">
            <span role="rowheader">{c.ai.supportAfterGoLive}
            </span>
            <span role="cell">{c.ai.bestEffortIfTheyre}
            </span>
            <span role="cell">{c.ai.officeHours}
            </span>
            <span role="cell">{c.ai.contractedPricedForThe}
            </span>
            <span role="cell" className="qk">{c.ai.sLAsAgreedPerSystem}
            </span>
          </div>{" "}
        </div>{" "}
        <p className="qpull" data-rv="" data-in="">{c.ai.weStayToSupport}{" "}
          <span>{c.ai.whatWeChange}
          </span>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
