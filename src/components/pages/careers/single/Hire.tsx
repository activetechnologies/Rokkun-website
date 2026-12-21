/* careers · single · section "hire". Words live in src/content/pages/careers.ts. */
import { content } from '@/content/pages/careers';

const c = content.sections;

export default function Hire() {
  return (
    <section className="ab-band" id="hire">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head" data-rv="">
          <div>
            <span className="ab-k">{c.hire.howWeHire}
            </span>
            <h2 className="ab-h2">{c.hire.fiveStepsRealProblems}
            </h2>
          </div>{" "}
          <p className="ab-intro">{c.hire.youMeetTheEngineers}
          </p>
        </div>{" "}
        <div className="cr-hp" id="crHp" data-rv="">{" "}
          <div className="cr-hp-map" id="crHpMap" role="tablist" aria-label={c.hire.hiringSteps}>{" "}
            <svg className="cr-hp-ln" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="crHpG" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0">
                  <stop offset="0" stopColor="#F2C894" />
                  <stop offset=".5" stopColor="#7FD0D8" />
                  <stop offset="1" stopColor="#386AF8" />
                </linearGradient>
              </defs>
              <path className="bg" />
              <path className="fg" pathLength="4" />
            </svg>{" "}
            <span className="cr-hp-you" id="crHpYou" aria-hidden="true">{c.hire.you}
            </span>{" "}
          </div>{" "}
          <div className="cr-hp-card" id="crHpCard" />{" "}
        </div>{" "}
        <div className="cr-hp-foot" data-rv="">
          <span>{c.hire.ourPromise}
          </span>
          <span className="ab-tag">{c.hire.weAimToFinish}
          </span>
          <span className="ab-tag">{c.hire.youHearWhereYou}
          </span>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
