/* our-story · single · section "believe". Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';

const c = content.sections;

export default function Believe() {
  return (
    <section className="ab-band os-band st-core" id="believe">{" "}
      <div className="ab-w">{" "}
        <span className="ab-k eb" data-rv="">{c.believe.whatWeBelieve}
        </span>{" "}
        <h2 className="os-st h2">{c.believe.weTakeResponsibilityFor}{" "}
          <span>{c.believe.yourAIOutcome}
          </span>
        </h2>{" "}
        <p className="ab-intro st-lead os-sti" data-rv="">{c.believe.notForHoursBilled}
        </p>{" "}
        <ol className="os-pr" data-st="">
          <li>
            <span className="pr-n" aria-hidden="true">{"01"}
            </span>
            <div>
              <h3>{c.believe.aIFirstFromDay}
              </h3>
              <p>{c.believe.weDesignEveryProduct}
              </p>
            </div>
          </li>
          <li>
            <span className="pr-n" aria-hidden="true">{"02"}
            </span>
            <div>
              <h3>{c.believe.theProblemBeforeThe}
              </h3>
              <p>{c.believe.weAgreeOnThe}
              </p>
            </div>
          </li>
          <li>
            <span className="pr-n" aria-hidden="true">{"03"}
            </span>
            <div>
              <h3>{c.believe.readyDataFirst}
              </h3>
              <p>{c.believe.mostAIProjectsFail}
              </p>
            </div>
          </li>
          <li>
            <span className="pr-n" aria-hidden="true">{"04"}
            </span>
            <div>
              <h3>{c.believe.runningCostByDesign}
              </h3>
              <p>{c.believe.weDesignForAccuracy}
              </p>
            </div>
          </li>
          <li>
            <span className="pr-n" aria-hidden="true">{"05"}
            </span>
            <div>
              <h3>{c.believe.controlsFromTheFirst}
              </h3>
              <p>{c.believe.guardrailsApprovalsAuditTrails}
              </p>
            </div>
          </li>
          <li>
            <span className="pr-n" aria-hidden="true">{"06"}
            </span>
            <div>
              <h3>{c.believe.honestAdviceAlways}
              </h3>
              <p>{c.believe.wellTellYouWhat}
              </p>
            </div>
          </li>
        </ol>{" "}
      </div>{" "}
    </section>
  );
}
