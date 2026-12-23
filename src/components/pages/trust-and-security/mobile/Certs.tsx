/* trust-and-security · mobile · section "certs": the two certificates first, then where your users are, which lights the standards that apply there.
   A tap on a standard opens what it covers in a drawer. Words live in src/content/pages/trust-and-security.ts. */
import { Drawer } from '@/components/shared/AboutDock';
import { content } from '@/content/pages/trust-and-security';
import { aboutPhone as t } from '@/content/site/about-phone';

const c = content.sections.certs;

type Item = { name: string; what: string; where: string; region: 'all' | 'in' | 'eu' | 'us' | 'ae'; text?: string };

const tiers: { name: string; text: string; items: Item[] }[] = [
  { name: c.certified, text: c.auditedByAnAccredited, items: [
    { name: c.iSOIEC270012022, what: c.informationSecurityManagement, where: c.worldwide, region: 'all', text: c.howWeFindTreat },
    { name: c.iSO90012015, what: c.qualityManagement, where: c.worldwide, region: 'all', text: c.howWePlanDeliver },
  ] },
  { name: c.compliant, text: c.ourPoliciesContractsAnd, items: [
    { name: c.gDPR, what: c.eUAndUKData, where: c.eUAndUK, region: 'eu' },
    { name: c.hIPAA, what: c.uSHealthInformation, where: c.unitedStates, region: 'us' },
    { name: c.dPDPAct2023, what: c.indiasDataProtectionLaw, where: c.india, region: 'in' },
    { name: c.uAEHealthDataLaw, what: c.federalLawNo2, where: c.unitedArabEmirates, region: 'ae' },
    { name: c.pCIDSS, what: c.paymentCardData, where: c.worldwide, region: 'all' },
    { name: c.aML, what: c.antiMoneyLaundering, where: c.worldwide, region: 'all' },
  ] },
  { name: c.aligned, text: c.selfAssessedWeFollow, items: [
    { name: c.sOC2, what: c.trustServicesCriteria, where: c.mainlyUSBuyers, region: 'us' },
    { name: c.iSOIEC200001, what: c.iTServiceManagement, where: c.worldwide, region: 'all' },
    { name: c.iSOIEC27701, what: c.privacyInformationManagement, where: c.worldwide, region: 'all' },
    { name: c.iSOIEC42001, what: c.aIManagement, where: c.worldwide, region: 'all' },
    { name: c.nISTCSF20, what: c.cybersecurityFramework, where: c.mainlyUS, region: 'us' },
    { name: c.oWASPASVS, what: c.applicationSecurity, where: c.worldwide, region: 'all' },
    { name: c.cCPAAndCPRA, what: c.californiaPrivacy, where: c.californiaUS, region: 'us' },
  ] },
];

const regions = [['all', c.everywhere], ['in', c.india], ['eu', c.eUAndUK], ['us', c.unitedStates], ['ae', c.uAE]];
const [certified, ...others] = tiers;

const TICK = <i className="abm-tk" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></i>;

export default function Certs() {
  return (
    <section className="ab-band ts-grey" id="certs">
      <div className="ab-w">
        <div className="ab-head" data-rv="">
          <div>
            <span className="ab-k">{c.certificationsAndCompliance}</span>
            <h2 className="ab-h2">{c.whatWeHoldWhat}</h2>
          </div>
          <p className="ab-intro">{c.threeDifferentPromisesKept}</p>
        </div>
        <div className="tm-tr">
          <h3>{certified.name}</h3>
          <p>{certified.text}</p>
        </div>
        <ul className="tm-ce" data-st="">
          {certified.items.map((it) => (
            <li key={it.name}>
              <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26" /><circle className="r" cx="28" cy="28" r="26" pathLength="1" /><path d="M19.5 28.5l6 6 11.5-12.5" /></svg>
              <h4>{it.name}</h4>
              <p className="w">{it.what}, {it.where.toLowerCase()}</p>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>
        <div className="tm-rg">
          <h3 id="tmRgT">{c.whereAreYourUsers}</h3>
          <div role="radiogroup" aria-labelledby="tmRgT" id="tmRo">
            {regions.map(([id, name], i) => (
              <button key={id} type="button" role="radio" aria-checked={i === 0} tabIndex={i === 0 ? 0 : -1} data-r={id}>{name}</button>
            ))}
          </div>
          <p id="tmCo" aria-live="polite" />
        </div>
        {others.map((x) => (
          <div key={x.name} className="tm-tr g">
            <h3>{x.name}</h3>
            <p>{x.text}</p>
            <ul className="tm-sd">
              {x.items.map((it) => (
                <li key={it.name}><button type="button" data-r={it.region} aria-haspopup="dialog">{TICK}{it.name}</button></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="ts-foot">
          <p>{c.certificatesAndTheScope}</p>
          <a className="ab-lk" href="#review"><span>{c.requestTheCertificates}</span> <b aria-hidden="true">{'→'}</b></a>
        </div>
      </div>
    </section>
  );
}

/** What each standard covers; the script shows the one that was tapped. */
export function StandardDrawer() {
  return (
    <Drawer id="tmSd" title={c.certificationsAndCompliance}>
      {others.flatMap((x) => x.items.map((it) => (
        <div key={it.name} className="tm-si" hidden>
          <h3>{it.name}</h3>
          <p className="w">{it.what}</p>
          <p className="r"><span>{t.appliesTo}</span><b>{it.where}</b></p>
          <p className="r"><span>{x.name}</span><b>{x.text}</b></p>
        </div>
      )))}
    </Drawer>
  );
}
