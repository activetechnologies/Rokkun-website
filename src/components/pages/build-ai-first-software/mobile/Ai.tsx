/* build-ai-first-software · mobile · section "ai". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';
import { CompareSwitch } from '@/components/shared/Compare';

const c = content.sections;

/** Who is there when it fails: our answer always stands there, the switcher chooses who stands under it. */
const questions = [
  { name: c.ai.whoResponds, us: c.ai.seniorEngineersWhoKnow, others: [c.ai.onlyThemWhenTheyre, c.ai.theOnePersonWho, c.ai.aSupportDeskThen] },
  { name: c.ai.ifAKeyPerson, us: c.ai.aTeamOf100, others: [c.ai.theKnowledgeLeavesWith, c.ai.workStopsUntilYou, c.ai.replacedAtEnterpriseRates] },
  { name: c.ai.recoveryPlan, us: c.ai.backupsAndRollbackTested, others: [c.ai.rarelyWritten, c.ai.writtenAfterTheFirst, c.ai.formalSizedForLarge] },
  { name: c.ai.support, us: c.ai.sLAsAgreedPerSystem, others: [c.ai.bestEffort, c.ai.officeHours, c.ai.contractedPricedForThe] },
];
const others = [c.ai.freelancer, c.ai.ownTeam, c.ai.consultancy];

export default function Ai() {
  return (
    <section className="s gy" id="ai" data-ch="Lower risk">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.ai.lowerRisk}
          </span>
          <h2 className="h2 kt">{c.ai.writingCodeIsEasy}
          </h2>
          <p className="ld rv st-lead">{c.ai.theRiskIsWhat}
          </p>
        </div>{" "}
        <CompareSwitch rows={questions} us={c.ai.rokkun} others={others} label={c.ai.compareRokkunWith} />{" "}
      </div>{" "}
    </section>
  );
}
