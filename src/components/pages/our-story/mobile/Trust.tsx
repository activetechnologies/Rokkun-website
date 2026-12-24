/* our-story · mobile · section "trust": the two certificates as seals, then the rules we meet as a short list. Words live in src/content/pages/our-story.ts. */
import { href } from '@/lib/href';
import { content } from '@/content/pages/our-story';

const t = content.sections.trust;

const seals = [[t.iSO27001, t.s2022, t.informationSecurity], [t.iSO9001, t.s2015, t.qualityManagement]];
const rules = [
  [t.gDPR, t.eUAndUK, t.personalData], [t.hIPAA, t.unitedStates, t.healthData], [t.dPDPAct, t.india, t.personalData],
  [t.uAEHealthDataLaw, t.uAE, t.healthData], [t.pCIDSS, t.worldwide, t.cardPaymentData], [t.aML, t.worldwide, t.antiMoneyLaundering],
];

export default function Trust() {
  return (
    <section className="ab-band os-band" id="trust">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{t.certifiedAndCompliant}</span>
            <h2 className="ab-h2 h2">{t.checkedByOthersNot}</h2>
          </div>
          <p className="ab-intro st-lead">{t.independentCertificationForHow}</p>
        </div>
        <div className="sm-ce" data-rv="">
          <ul className="sm-se" id="smSe">
            {seals.map(([name, year, what]) => (
              <li key={name}>
                <span className="s">
                  <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" className="o" /><circle cx="60" cy="60" r="47" className="i" /></svg>
                  <small>{t.certified}</small><b>{name}</b><em>{year}</em>
                </span>
                <span className="w">{what}</span>
              </li>
            ))}
          </ul>
          <p className="sm-cp">{t.compliant}</p>
          <ul className="sm-ru">
            {rules.map(([name, where, what]) => <li key={name}><b>{name}</b><span>{what}</span><em>{where}</em></li>)}
          </ul>
        </div>
        <p className="os-more">
          <a className="ab-lk" href={href('trust-and-security')}><span>{t.seeTrustAndSecurity}</span> <b aria-hidden="true">{'→'}</b></a>
        </p>
      </div>
    </section>
  );
}
