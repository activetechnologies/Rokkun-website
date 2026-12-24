/* trust-and-security · single · section "certs". Words live in src/content/pages/trust-and-security.ts. */
import { content } from '@/content/pages/trust-and-security';

const c = content.sections;

export default function Certs() {
  return (
    <section className="ab-band ts-grey st-core" id="certs">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{c.certs.certificationsAndCompliance}
            </span>
            <h2 className="ab-h2 h2">{c.certs.whatWeHoldWhat}
            </h2>
          </div>{" "}
          <p className="ab-intro st-lead">{c.certs.threeDifferentPromisesKept}
          </p>
        </div>{" "}
        <div className="ts-rg" data-rv="">
          <p className="ts-lbl" id="tsRgL">{c.certs.whereAreYourUsers}
          </p>
          <div className="ts-rg-b" role="radiogroup" aria-labelledby="tsRgL" id="tsRg">
            <button type="button" role="radio" aria-checked="true" tabIndex={0} className="on" data-r="all">{c.certs.everywhere}
            </button>
            <button type="button" role="radio" aria-checked="false" tabIndex={-1} className="" data-r="in">{c.certs.india}
            </button>
            <button type="button" role="radio" aria-checked="false" tabIndex={-1} className="" data-r="eu">{c.certs.eUAndUK}
            </button>
            <button type="button" role="radio" aria-checked="false" tabIndex={-1} className="" data-r="us">{c.certs.unitedStates}
            </button>
            <button type="button" role="radio" aria-checked="false" tabIndex={-1} className="" data-r="ae">{c.certs.uAE}
            </button>
          </div>
          <p className="ts-rg-o" id="tsRgO" aria-live="polite" />
        </div>{" "}
        <div className="ts-board" id="tsBoard" data-st="">
          <div className="ts-col ts-cert">
            <div className="ts-col-h">
              <h3>{c.certs.certified}
              </h3>
              <span className="ts-cnt" data-n="2">{"2"}
              </span>
            </div>
            <p className="ts-col-m">{c.certs.auditedByAnAccredited}
            </p>
            <ul className="ts-col-l">
              <li className="ts-it big" data-r="all" style={{ "--sf": "var(--ab-peach)" }}>
                <div className="ts-it-hd">
                  <span className="ts-seal" aria-hidden="true">{c.certs.iSO}
                  </span>
                  <span className="ab-tag">{c.certs.worldwide}
                  </span>
                </div>
                <h4>{c.certs.iSOIEC270012022}
                </h4>
                <p className="ts-it-s">{c.certs.informationSecurityManagement}
                </p>
                <p className="ts-it-c">{c.certs.howWeFindTreat}
                </p>
              </li>
              <li className="ts-it big" data-r="all" style={{ "--sf": "var(--ab-sky)" }}>
                <div className="ts-it-hd">
                  <span className="ts-seal" aria-hidden="true">{c.certs.iSO}
                  </span>
                  <span className="ab-tag">{c.certs.worldwide}
                  </span>
                </div>
                <h4>{c.certs.iSO90012015}
                </h4>
                <p className="ts-it-s">{c.certs.qualityManagement}
                </p>
                <p className="ts-it-c">{c.certs.howWePlanDeliver}
                </p>
              </li>
            </ul>
          </div>
          <div className="ts-col ts-comp">
            <div className="ts-col-h">
              <h3>{c.certs.compliant}
              </h3>
              <span className="ts-cnt" data-n="6">{"6"}
              </span>
            </div>
            <p className="ts-col-m">{c.certs.ourPoliciesContractsAnd}
            </p>
            <ul className="ts-col-l">
              <li className="ts-it" data-r="eu">
                <div>
                  <h4>{c.certs.gDPR}
                  </h4>
                  <p className="ts-it-s">{c.certs.eUAndUKData}
                  </p>
                </div>
                <span className="ts-where">{c.certs.eUAndUK}
                </span>
              </li>
              <li className="ts-it" data-r="us">
                <div>
                  <h4>{c.certs.hIPAA}
                  </h4>
                  <p className="ts-it-s">{c.certs.uSHealthInformation}
                  </p>
                </div>
                <span className="ts-where">{c.certs.unitedStates}
                </span>
              </li>
              <li className="ts-it" data-r="in">
                <div>
                  <h4>{c.certs.dPDPAct2023}
                  </h4>
                  <p className="ts-it-s">{c.certs.indiasDataProtectionLaw}
                  </p>
                </div>
                <span className="ts-where">{c.certs.india}
                </span>
              </li>
              <li className="ts-it" data-r="ae">
                <div>
                  <h4>{c.certs.uAEHealthDataLaw}
                  </h4>
                  <p className="ts-it-s">{c.certs.federalLawNo2}
                  </p>
                </div>
                <span className="ts-where">{c.certs.unitedArabEmirates}
                </span>
              </li>
              <li className="ts-it" data-r="all">
                <div>
                  <h4>{c.certs.pCIDSS}
                  </h4>
                  <p className="ts-it-s">{c.certs.paymentCardData}
                  </p>
                </div>
                <span className="ts-where">{c.certs.worldwide}
                </span>
              </li>
              <li className="ts-it" data-r="all">
                <div>
                  <h4>{c.certs.aML}
                  </h4>
                  <p className="ts-it-s">{c.certs.antiMoneyLaundering}
                  </p>
                </div>
                <span className="ts-where">{c.certs.worldwide}
                </span>
              </li>
            </ul>
          </div>
          <div className="ts-col ts-algn">
            <div className="ts-col-h">
              <h3>{c.certs.aligned}
              </h3>
              <span className="ts-cnt" data-n="7">{"7"}
              </span>
            </div>
            <p className="ts-col-m">{c.certs.selfAssessedWeFollow}
            </p>
            <ul className="ts-col-l">
              <li className="ts-it" data-r="us">
                <div>
                  <h4>{c.certs.sOC2}
                  </h4>
                  <p className="ts-it-s">{c.certs.trustServicesCriteria}
                  </p>
                </div>
                <span className="ts-where">{c.certs.mainlyUSBuyers}
                </span>
              </li>
              <li className="ts-it" data-r="all">
                <div>
                  <h4>{c.certs.iSOIEC200001}
                  </h4>
                  <p className="ts-it-s">{c.certs.iTServiceManagement}
                  </p>
                </div>
                <span className="ts-where">{c.certs.worldwide}
                </span>
              </li>
              <li className="ts-it" data-r="all">
                <div>
                  <h4>{c.certs.iSOIEC27701}
                  </h4>
                  <p className="ts-it-s">{c.certs.privacyInformationManagement}
                  </p>
                </div>
                <span className="ts-where">{c.certs.worldwide}
                </span>
              </li>
              <li className="ts-it" data-r="all">
                <div>
                  <h4>{c.certs.iSOIEC42001}
                  </h4>
                  <p className="ts-it-s">{c.certs.aIManagement}
                  </p>
                </div>
                <span className="ts-where">{c.certs.worldwide}
                </span>
              </li>
              <li className="ts-it" data-r="us">
                <div>
                  <h4>{c.certs.nISTCSF20}
                  </h4>
                  <p className="ts-it-s">{c.certs.cybersecurityFramework}
                  </p>
                </div>
                <span className="ts-where">{c.certs.mainlyUS}
                </span>
              </li>
              <li className="ts-it" data-r="all">
                <div>
                  <h4>{c.certs.oWASPASVS}
                  </h4>
                  <p className="ts-it-s">{c.certs.applicationSecurity}
                  </p>
                </div>
                <span className="ts-where">{c.certs.worldwide}
                </span>
              </li>
              <li className="ts-it" data-r="us">
                <div>
                  <h4>{c.certs.cCPAAndCPRA}
                  </h4>
                  <p className="ts-it-s">{c.certs.californiaPrivacy}
                  </p>
                </div>
                <span className="ts-where">{c.certs.californiaUS}
                </span>
              </li>
            </ul>
          </div>
        </div>{" "}
        <div className="ts-foot" data-rv="">
          <p>{c.certs.certificatesAndTheScope}
          </p>
          <a className="ab-lk" href="#review">
            <span>{c.certs.requestTheCertificates}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
