/* trust-and-security · mobile · section "certs": three promises as tabs over one card; the region is picked in a drawer. Words live in src/content/pages/trust-and-security.ts. */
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
        <button type="button" className="tm-rg" id="tmRg" aria-haspopup="dialog">
          <span><small>{c.whereAreYourUsers}</small><b id="tmRgN">{c.everywhere}</b></span>
          <em>{t.change}</em>
        </button>
        <div className="rk-jt tm-jt" role="tablist" aria-label={c.certificationsAndCompliance} id="tmCt">
          {tiers.map((x, i) => (
            <button key={x.name} type="button" role="tab" id={`tmCt${i}`} aria-controls={`tmCp${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>{x.name}<small>{x.items.length}</small></button>
          ))}
        </div>
        <div className="tm-cp">
          {tiers.map((x, i) => (
            <div key={x.name} id={`tmCp${i}`} role="tabpanel" aria-labelledby={`tmCt${i}`} className={i === 0 ? 'on' : undefined}>
              <p className="d">{x.text}</p>
              <ul>
                {x.items.map((it) => (
                  <li key={it.name} data-r={it.region}>
                    <b>{it.name}</b><em>{it.where}</em><span>{it.what}</span>{it.text && <p>{it.text}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="tm-ct" id="tmCo" aria-live="polite" />
        <div className="ts-foot">
          <p>{c.certificatesAndTheScope}</p>
          <a className="ab-lk" href="#review"><span>{c.requestTheCertificates}</span> <b aria-hidden="true">{'→'}</b></a>
        </div>
      </div>
    </section>
  );
}

export function RegionDrawer() {
  return (
    <Drawer id="tmRd" title={c.whereAreYourUsers}>
      <div className="abm-op" role="radiogroup" aria-label={c.whereAreYourUsers} id="tmRo">
        {regions.map(([id, name], i) => (
          <button key={id} type="button" role="radio" aria-checked={i === 0} data-r={id}><i aria-hidden="true" />{name}</button>
        ))}
      </div>
    </Drawer>
  );
}
