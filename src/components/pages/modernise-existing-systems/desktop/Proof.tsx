/* modernise-existing-systems · desktop · section "proof". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Proof() {
  return (
    <section className="sec grey" id="proof">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.proof.inPractice}
            </p>
            <h2 className="h2" data-rv="">{c.proof.aFirmsOwnCRM}
            </h2>
          </div>{" "}
          <p data-rv="">{c.proof.aUKDebtManagement}
          </p>
        </div>{" "}
        <div className="pcase" data-rv="" data-in="">{" "}
          <div className="pcase-res">
            <p className="pcase-k">{c.proof.theResult}
            </p>
            <p className="pcase-n">
              <span data-cnt="40">{c.proof.s40}
              </span>{"%"}
            </p>
            <p className="pcase-t">{c.proof.lowerCostWithCustom}
            </p>
            <p className="pcase-m">{c.proof.debtManagementFirmUK}
            </p>
          </div>{" "}
          <div className="qba">
            <p className="qba-k">{c.top.before}
            </p>
            <ul>
              <li>{c.proof.perSeatLicenceRising}
              </li>
              <li>{c.proof.workflowsBentToFit}
              </li>
              <li>{c.proof.payingForFeaturesNobody}
              </li>
            </ul>
          </div>{" "}
          <div className="qba now">
            <p className="qba-k">{c.top.after}
            </p>
            <ul>
              <li>{c.proof.codeAndIPOwned}
              </li>
              <li>{c.proof.builtAroundItsOwn}
              </li>
              <li>{c.proof.newFeaturesAddedWhen}
              </li>
            </ul>
          </div>{" "}
        </div>{" "}
        <div className="pcase-ph" data-rv="">
          <span>{c.proof.nextCaseStudy}
          </span>
          <p>{c.proof.aPHPNETOr}
          </p>
          <em>{c.proof.toConfirm}
          </em>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
