/* run-and-scale · mobile · section "portfolio". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Portfolio() {
  return (
    <section className="s wh" id="portfolio" data-ch="Prove">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.portfolio.prove}
          </span>
          <h2 className="h2 kt">{c.portfolio.isTheReturnGrowing}
          </h2>
          <p className="ld rv st-lead">{c.portfolio.eachReviewShowsEvery}
          </p>
        </div>{" "}
        <div className="rm4 rv" id="rm4" data-unique="" data-sc="[[[100, 94, 87, 81, 76, 72], [1, 1, 2, 2, 2, 2]], [[100, 97, 91, 86, 83, 79], [1, 1, 1, 1, 1, 1]], [[100, 95, 92, 98, 91, 87], [1, 1, 1, 0, 0, 1]], [[100, 98, 95, 96, 92, 90], [0, 1, 1, 1, 1, 1]]]">{" "}
          <p className="rm4-h">
            <b>{c.portfolio.returnMap}
            </b>
            <em>{c.gap.illustration}
            </em>
          </p>{" "}
          <div className="rm4-g">{" "}
            <ul className="rm4-y" aria-hidden="true">
              <li>{c.top.actsWithinLimits}
              </li>
              <li>{c.top.actsWithApproval}
              </li>
              <li>{c.top.suggests}
              </li>
            </ul>{" "}
            <div className="rm4-a">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <polyline style={{ "--c": "#143DB2" }} points="" />
                <polyline style={{ "--c": "#386AF8" }} points="" />
                <polyline style={{ "--c": "#172C50" }} points="" />
                <polyline style={{ "--c": "#FFC44D" }} points="" />
              </svg>
              <i className="rm4-d" style={{ "--c": "#143DB2" }} data-k="0">{"1"}
              </i>
              <i className="rm4-d" style={{ "--c": "#386AF8" }} data-k="1">{"2"}
              </i>
              <i className="rm4-d" style={{ "--c": "#172C50" }} data-k="2">{"3"}
              </i>
              <i className="rm4-d" style={{ "--c": "#FFC44D" }} data-k="3">{"4"}
              </i>
            </div>{" "}
            <p className="rm4-x" aria-hidden="true">
              <span>{c.portfolio.baseline}
              </span>
              <span>{c.portfolio.s30Lower}
              </span>
              <span>{c.portfolio.costPerCorrectOutcome2}
              </span>
            </p>{" "}
          </div>{" "}
          <div className="rm4-c">
            <b id="rm4n" aria-live="polite">{c.portfolio.review1Of6}
            </b>
            <span className="rm4-pr" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>{" "}
          <p className="rm4-f" id="rm4f" />{" "}
          <ul className="rm4-l">
            <li>
              <div className="rm4-r" style={{ "--c": "#143DB2" }}>
                <i>{"1"}
                </i>
                <span>
                  <b>{c.top.customerOnboarding}
                  </b>
                  <small>{c.portfolio.fintechOperations}
                  </small>
                </span>
                <span className="rm4-v">
                  <b>{c.portfolio.baseline}
                  </b>
                  <small />
                </span>
              </div>
            </li>
            <li>
              <div className="rm4-r" style={{ "--c": "#386AF8" }}>
                <i>{"2"}
                </i>
                <span>
                  <b>{c.top.qualityInspection}
                  </b>
                  <small>{c.top.manufacturing}
                  </small>
                </span>
                <span className="rm4-v">
                  <b>{c.portfolio.baseline}
                  </b>
                  <small />
                </span>
              </div>
            </li>
            <li>
              <div className="rm4-r" style={{ "--c": "#172C50" }}>
                <i>{"3"}
                </i>
                <span>
                  <b>{c.top.referralIntake}
                  </b>
                  <small>{c.portfolio.healthcare}
                  </small>
                </span>
                <span className="rm4-v">
                  <b>{c.portfolio.baseline}
                  </b>
                  <small />
                </span>
              </div>
            </li>
            <li>
              <div className="rm4-r" style={{ "--c": "#FFC44D" }}>
                <i>{"4"}
                </i>
                <span>
                  <b>{c.top.leaseEnquiries}
                  </b>
                  <small>{c.portfolio.realEstate}
                  </small>
                </span>
                <span className="rm4-v">
                  <b>{c.portfolio.baseline}
                  </b>
                  <small />
                </span>
              </div>
            </li>
          </ul>{" "}
          <p className="rm4-k">{c.portfolio.aSystemMovesUp}
          </p>{" "}
          <p className="rm4-rv">
            <b>{c.portfolio.eachReviewCovers}
            </b>{" "}{c.portfolio.costPerCorrectOutcome3}
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
