/* build-ai-first-software · desktop · section "ai". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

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
            <h2 className="h2" data-rv="">{c.ai.writingCodeIsEasy}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.ai.theRiskIsWhat}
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
            <span role="rowheader">{c.ai.whoResponds}
            </span>
            <span role="cell">{c.ai.onlyThemWhenTheyre}
            </span>
            <span role="cell">{c.ai.theOnePersonWho}
            </span>
            <span role="cell">{c.ai.aSupportDeskThen}
            </span>
            <span role="cell" className="qk">{c.ai.seniorEngineersWhoKnow}
            </span>
          </div>{" "}
          <div className="qt-r" role="row">
            <span role="rowheader">{c.ai.ifAKeyPerson}
            </span>
            <span role="cell">{c.ai.theKnowledgeLeavesWith}
            </span>
            <span role="cell">{c.ai.workStopsUntilYou}
            </span>
            <span role="cell">{c.ai.replacedAtEnterpriseRates}
            </span>
            <span role="cell" className="qk">{c.ai.aTeamOf100}
            </span>
          </div>{" "}
          <div className="qt-r" role="row">
            <span role="rowheader">{c.ai.recoveryPlan}
            </span>
            <span role="cell">{c.ai.rarelyWritten}
            </span>
            <span role="cell">{c.ai.writtenAfterTheFirst}
            </span>
            <span role="cell">{c.ai.formalSizedForLarge}
            </span>
            <span role="cell" className="qk">{c.ai.backupsAndRollbackTested}
            </span>
          </div>{" "}
          <div className="qt-r" role="row">
            <span role="rowheader">{c.ai.support}
            </span>
            <span role="cell">{c.ai.bestEffort}
            </span>
            <span role="cell">{c.ai.officeHours}
            </span>
            <span role="cell">{c.ai.contractedPricedForThe}
            </span>
            <span role="cell" className="qk">{c.ai.sLAsAgreedPerSystem}
            </span>
          </div>{" "}
        </div>{" "}
        <p className="qpull" data-rv="" data-in="">{c.ai.yourBusinessIsntBuilding}{" "}
          <span>{c.ai.oursIs}
          </span>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
