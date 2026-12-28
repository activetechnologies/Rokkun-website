/* modernise-existing-systems · mobile · section "ai". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

/** Each risk is one small comparison: our answer always stands there, the others open under it. The first is open. */
const risks = [
  { name: c.ai.reEngineeringExperience, us: c.ai.manyComplexSystemsRe, others: [c.ai.oftenTheirFirstSystem, c.ai.builtTheSystemRarely, c.ai.deepPricedForThe] },
  { name: c.ai.knowingTheOldSystem, us: c.ai.capturedInTestsAnd, others: [c.ai.learnedAsTheyGo, c.ai.heldByOneOr, c.ai.aLargeTeamAt] },
  { name: c.ai.ifCutoverGoesWrong, us: c.ai.aRollbackRehearsedBefore, others: [c.ai.noTestedPlanOne, c.ai.fixedUnderPressure, c.ai.aFormalPlanSized] },
  { name: c.ai.backupsAndRecovery, us: c.ai.testedBeforeGoLive, others: [c.ai.rarelyPlanned, c.ai.testedAfterTheFirst, c.ai.formalAndCostly] },
  { name: c.ai.supportAfterGoLive, us: c.ai.sLAsAgreedPerSystem, others: [c.ai.bestEffortIfTheyre, c.ai.officeHours, c.ai.contractedPricedForThe] },
];
const others = [c.ai.freelancer, c.ai.yourOwnTeam, c.ai.consultancy];

/** A word with a hyphen never breaks at the end of a line. */
const whole = (text: string) => text.split(/(\S+-\S+)/).map((t, i) => (i % 2 ? <span className="rg8-w" key={i}>{t}</span> : t));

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
        <div className="rg8 rv" id="rg8" data-unique="">{" "}
          <ol className="rg8-l">
            {risks.map((r, i) => (
              <li className="rg8-r" key={r.name}>
                <h3>
                  <button type="button" className="rg8-tg" aria-expanded={i === 0} aria-controls={`rg8-${i}`}>
                    <span>{r.name}</span>
                    <i className="pm" aria-hidden="true" />
                  </button>
                </h3>
                <dl className="rg8-t us">
                  <div>
                    <dt>{c.ai.rokkun}</dt>
                    <dd>{whole(r.us)}</dd>
                  </div>
                </dl>
                <dl className="rg8-t" id={`rg8-${i}`} hidden={i !== 0}>
                  {others.map((who, n) => (
                    <div key={who}>
                      <dt>{who}</dt>
                      <dd>{whole(r.others[n])}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>{" "}
        </div>{" "}
        <p className="wh6-n rv">
          <b>{c.ai.weStayToSupport}
          </b>{" "}{c.ai.whatWeChange}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
