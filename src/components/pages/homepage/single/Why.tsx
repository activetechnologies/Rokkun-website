/* homepage · single · section "Why". Words live in src/content/pages/homepage.ts. */
import { href } from '@/lib/href';
import { content } from '@/content/pages/homepage';

const c = content.sections;

export default function Why() {
  return (
    <section className="why" aria-labelledby="wh">
      <div className="wy">
        <div className="wyh">
          <div>
            <p className="k">{c.why.whyRokkun}
            </p>
            <h2 id="wh">
              <span>{c.why.boutiqueDepth}
              </span>{" "}
              <span>{c.why.enterpriseDiscipline}
              </span>
            </h2>
          </div>
          <div>
            <p className="lead">{c.why.largeEnoughToCarry}
            </p>
            <a className="lk" href={href('how-we-work')}>
              <span>{c.why.seeHowWeWork}
              </span>
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </div>
        </div>
        <ul className="wyl">
          <li style={{ "--n": "0" }}>
            <h3>
              <span>{c.why.theRightProblemFirst}
              </span>
            </h3>
            <p>{c.why.weAgreeWhatIs}
            </p>
          </li>
          <li style={{ "--n": "1" }}>
            <h3>
              <span>{c.why.secureByDefault}
              </span>{" "}
              <span>{c.why.sovereignByDesign}
              </span>
            </h3>
            <p>{c.why.yourDataNeverTrains}
            </p>
          </li>
          <li style={{ "--n": "2" }}>
            <h3>
              <span>{c.why.engineeringUnderTheHood}
              </span>
            </h3>
            <p>{c.why.theRightModelAnd}
            </p>
          </li>
          <li style={{ "--n": "3" }}>
            <h3>
              <span>{c.why.accountableForTheOutcome}
              </span>
            </h3>
            <p>{c.why.successIsMeasuredBy}
            </p>
          </li>
        </ul>
      </div>{" "}
      <ul className="fx">
        <li>
          <b>
            <small>{c.why.iSO}
            </small>{c.why.s27001}
          </b>
          <em>{c.why.certifiedForSecurity}
          </em>
        </li>
        <li>
          <b>
            <small>{c.why.iSO}
            </small>{c.why.s9001}
          </b>
          <em>{c.why.certifiedForQuality}
          </em>
        </li>
        <li>
          <b>{c.why.s11}
          </b>
          <em>{c.why.ofRevenueIntoR}
          </em>
        </li>
      </ul>
    </section>
  );
}
