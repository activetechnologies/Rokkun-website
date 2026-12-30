/* modernise-existing-systems · mobile · section "ai". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';
import CompareSwitch from '@/components/shared/Compare';

const c = content.sections;

/** Who you choose: the switcher shows one of the others at a time, our answers stay under it. */
const risks = [
  { name: c.ai.reEngineeringExperience, us: c.ai.manyComplexSystemsRe, others: [c.ai.oftenTheirFirst, c.ai.builtTheSystemRarely, c.ai.deepPricedForThe] },
  { name: c.ai.knowingTheOldSystem, us: c.ai.theOldSystemCaptured, others: [c.ai.learnedAsTheyGo, c.ai.heldByOneOr, c.ai.aLargeTeamAt] },
  { name: c.ai.ifCutoverGoesWrong, us: c.ai.aRollbackRehearsedBefore, others: [c.ai.onePersonNoTested, c.ai.fixedUnderPressure, c.ai.aFormalPlanSized] },
  { name: c.ai.backupsAndRecovery, us: c.ai.backupsTestedBefore, others: [c.ai.rarelyPlanned, c.ai.testedAfterTheFirst, c.ai.formalAndCostly] },
  { name: c.ai.supportAfterGoLive, us: c.ai.sLAsAgreedIn, others: [c.ai.bestEffortIfTheyre, c.ai.officeHours, c.ai.contractedPricedForThe] },
];
const others = [c.ai.freelancer, c.ai.ownTeam, c.ai.consultancy];

export default function Ai() {
  return (
    <section className="s wh" id="ai" data-ch="Lower risk">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.ai.lowerRisk}
          </span>
          <h2 className="h2 kt">{c.ai.bigEnoughToCarry}
          </h2>
          <p className="ld rv st-lead">{c.ai.aFailedCutoverOn2}
          </p>
        </div>{" "}
        <CompareSwitch rows={risks} us={c.ai.rokkun} others={others} label={c.ai.compareRokkunWith} />{" "}
        <p className="wh6-n rv">
          <b>{c.ai.weStayToSupport}
          </b>{" "}{c.ai.whatWeChange}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
