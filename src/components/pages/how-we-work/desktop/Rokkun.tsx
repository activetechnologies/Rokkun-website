/* how-we-work · desktop · section "rokkun". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Rokkun() {
  return (
    <section className="sec grey hwys" id="rokkun">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="hwy">{" "}
          <div className="hwy-l">
            <p className="eb">{c.rokkun.whyRokkun}
            </p>
            <h2 className="h2">{c.rokkun.accountableForTheOutcome}
            </h2>
            <p className="hwy-s st-lead">{c.rokkun.fourThingsYouCan}
            </p>{" "}
            <div className="hwy-st" aria-label={c.rokkun.rokkunInFigures}>
              <div>
                <b>{c.rokkun.s19Yrs}
                </b>
                <span>{c.rokkun.ofEngineering}
                </span>
              </div>
              <div>
                <b>{c.rokkun.s100}
                </b>
                <span>{c.rokkun.engineers40InAI}
                </span>
              </div>
              <div>
                <b>{c.rokkun.s37Mo}
                </b>
                <span>{c.rokkun.averageEngagement}
                </span>
              </div>
              <div>
                <b>{c.rokkun.s9210}
                </b>
                <span>{c.rokkun.fromOurClients}
                </span>
              </div>
              <div>
                <b>{c.rokkun.iSO}
                </b>
                <span>{c.rokkun.s9001And27001}
                </span>
              </div>
            </div>
          </div>{" "}
          <div className="hwy-c">
            <p className="hwy-ct">{c.rokkun.whatYouCanHold}
            </p>
            <ol className="hwy-p">
              <li>
                <span className="hwy-i" aria-hidden="true">{"01"}
                </span>
                <div>
                  <h3>{c.rokkun.seniorEngineersLeadIt}
                  </h3>
                  <p>{c.rokkun.notHandedDownFrom}
                  </p>
                </div>
              </li>
              <li>
                <span className="hwy-i" aria-hidden="true">{"02"}
                </span>
                <div>
                  <h3>{c.rokkun.measuredAgainstYourBaseline}
                  </h3>
                  <p>{c.rokkun.everyUseCaseHas}
                  </p>
                </div>
              </li>
              <li>
                <span className="hwy-i" aria-hidden="true">{"03"}
                </span>
                <div>
                  <h3>{c.rokkun.onePartnerForThe}
                  </h3>
                  <p>{c.rokkun.whenSomethingGoesWrong}
                  </p>
                </div>
              </li>
              <li>
                <span className="hwy-i" aria-hidden="true">{"04"}
                </span>
                <div>
                  <h3>{c.rokkun.hereForTheLong}
                  </h3>
                  <p>{c.rokkun.weStayLongEnough}
                  </p>
                </div>
              </li>
            </ol>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
