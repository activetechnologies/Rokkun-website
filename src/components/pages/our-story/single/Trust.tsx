/* our-story · single · section "trust". Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';

const c = content.sections;

export default function Trust() {
  return (
    <section className="ab-band os-band" id="trust">{" "}
      <div className="ab-w at-g">{" "}
        <div className="at-hd" data-rv="">
          <span className="ab-k eb">{c.trust.certifiedAndCompliant}
          </span>
          <h2 className="ab-h2 h2">{c.trust.checkedByOthersNot}
          </h2>{" "}
          <p className="ab-intro st-lead">{c.trust.independentCertificationForHow}
          </p>{" "}
          <p className="os-more">
            <a className="ab-lk" href="/about/trust-and-security">
              <span>{c.trust.seeTrustAndSecurity}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
        </div>{" "}
        <ul className="at-l" data-st="">
          <li className="zs c">
            <span className="zs-r" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="56" className="o" />
                <circle cx="60" cy="60" r="47" className="i" />
              </svg>
            </span>
            <span className="zs-t">
              <small>{c.trust.certified}
              </small>
              <b>{c.trust.iSO27001}
              </b>
              <em>{c.trust.s2022}
              </em>
            </span>
            <span className="zs-d">{c.trust.informationSecurity}
            </span>
          </li>
          <li className="zs c">
            <span className="zs-r" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="56" className="o" />
                <circle cx="60" cy="60" r="47" className="i" />
              </svg>
            </span>
            <span className="zs-t">
              <small>{c.trust.certified}
              </small>
              <b>{c.trust.iSO9001}
              </b>
              <em>{c.trust.s2015}
              </em>
            </span>
            <span className="zs-d">{c.trust.qualityManagement}
            </span>
          </li>
          <li className="zs p">
            <span className="zs-r" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="56" className="o" />
                <circle cx="60" cy="60" r="47" className="i" />
              </svg>
            </span>
            <span className="zs-t">
              <small>{c.trust.compliant}
              </small>
              <b>{c.trust.gDPR}
              </b>
              <em>{c.trust.eUAndUK}
              </em>
            </span>
            <span className="zs-d">{c.trust.personalData}
            </span>
          </li>
          <li className="zs p">
            <span className="zs-r" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="56" className="o" />
                <circle cx="60" cy="60" r="47" className="i" />
              </svg>
            </span>
            <span className="zs-t">
              <small>{c.trust.compliant}
              </small>
              <b>{c.trust.hIPAA}
              </b>
              <em>{c.trust.unitedStates}
              </em>
            </span>
            <span className="zs-d">{c.trust.healthData}
            </span>
          </li>
          <li className="zs p">
            <span className="zs-r" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="56" className="o" />
                <circle cx="60" cy="60" r="47" className="i" />
              </svg>
            </span>
            <span className="zs-t">
              <small>{c.trust.compliant}
              </small>
              <b>{c.trust.dPDPAct}
              </b>
              <em>{c.trust.india}
              </em>
            </span>
            <span className="zs-d">{c.trust.personalData}
            </span>
          </li>
          <li className="zs p">
            <span className="zs-r" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="56" className="o" />
                <circle cx="60" cy="60" r="47" className="i" />
              </svg>
            </span>
            <span className="zs-t">
              <small>{c.trust.compliant}
              </small>
              <b>{c.trust.uAEHealthDataLaw}
              </b>
              <em>{c.trust.uAE}
              </em>
            </span>
            <span className="zs-d">{c.trust.healthData}
            </span>
          </li>
          <li className="zs p">
            <span className="zs-r" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="56" className="o" />
                <circle cx="60" cy="60" r="47" className="i" />
              </svg>
            </span>
            <span className="zs-t">
              <small>{c.trust.compliant}
              </small>
              <b>{c.trust.pCIDSS}
              </b>
              <em>{c.trust.worldwide}
              </em>
            </span>
            <span className="zs-d">{c.trust.cardPaymentData}
            </span>
          </li>
          <li className="zs p">
            <span className="zs-r" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="56" className="o" />
                <circle cx="60" cy="60" r="47" className="i" />
              </svg>
            </span>
            <span className="zs-t">
              <small>{c.trust.compliant}
              </small>
              <b>{c.trust.aML}
              </b>
              <em>{c.trust.worldwide}
              </em>
            </span>
            <span className="zs-d">{c.trust.antiMoneyLaundering}
            </span>
          </li>
        </ul>{" "}
      </div>{" "}
    </section>
  );
}
