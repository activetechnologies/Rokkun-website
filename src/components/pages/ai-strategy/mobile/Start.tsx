/* ai-strategy · mobile · section "start". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Start() {
  return (
    <section className="s wh" id="start" data-ch="Starting point">{" "}
      <div className="w">{" "}
        <div className="hd rv">
          <span className="eb">{c.situations.whereLeadersStart}
          </span>
          <h2 className="h2 kt">{c.start.whichSoundsMostLike}
          </h2>
          <p className="ld">{c.start.pickOneYoullSee}
          </p>
        </div>{" "}
        <div className="fd rv" id="fd" role="radiogroup" aria-label={c.start.yourSituation}>
          <span className="fd-rail" aria-hidden="true">
            <b />
          </span>{" "}
          <button className="fo on" type="button" role="radio" aria-checked="true" data-r="1">
            <span className="r">
              <span className="n">{"01"}
              </span>
              <span className="t">{c.start.tooManyUseCases}
              </span>
            </span>
            <span className="d">
              <p>{c.start.everyFunctionHasIdeas}
              </p>
            </span>
          </button>{" "}
          <button className="fo" type="button" role="radio" aria-checked="false" data-r="2">
            <span className="r">
              <span className="n">{"02"}
              </span>
              <span className="t">{c.start.pilotsRunningReturnsUnproven}
              </span>
            </span>
            <span className="d">
              <p>{c.start.somethingHasBeenBuilt}
              </p>
            </span>
          </button>{" "}
          <button className="fo" type="button" role="radio" aria-checked="false" data-r="0">
            <span className="r">
              <span className="n">{"03"}
              </span>
              <span className="t">{c.start.ambitionAheadOfReadiness}
              </span>
            </span>
            <span className="d">
              <p>{c.start.leadershipWantsToMove}
              </p>
            </span>
          </button>{" "}
        </div>{" "}
        <div className="tk rv" id="tk" aria-live="polite">{" "}
          <div className="tk-a">{" "}
            <div className="tk-h">
              <span className="lab">{c.start.yourStartingPoint}
              </span>
              <em id="tke">{c.start.manyIdeasNoAgreed}
              </em>
            </div>{" "}
            <div className="tk-sw">
              <h3 id="tkt">{c.start.fullAIStrategy}
              </h3>
              <p className="ds" id="tkd">{c.start.allFourPhasesAll}
              </p>
            </div>{" "}
            <div className="ph4" id="ph4" aria-label={c.start.phasesIncluded}>
              <i>{c.gap.frame}
              </i>
              <i>{c.gap.find}
              </i>
              <i>{c.gap.test}
              </i>
              <i>{c.start.fund}
              </i>
            </div>{" "}
          </div>{" "}
          <div className="tk-cut" aria-hidden="true" />{" "}
          <div className="tk-b">
            <a className="tl" href="#contact" id="tka">
              <span>{c.start.askAboutAFull}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
