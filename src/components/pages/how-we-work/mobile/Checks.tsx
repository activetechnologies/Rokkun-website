/* how-we-work · mobile · section "checks": one change runs through the seven checks by itself; a test fails once and sends it back.
   Tapping a check stops the run and opens it. Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';
import { aboutPhone as t } from '@/content/site/about-phone';
import { href } from '@/lib/href';
import { Head, Onward } from './Kit';

const k = content.sections.checks;
const r = content.sections.rhythm;

const checks = [
  [k.ticket, k.yourProductOwner, k.writtenWithTheAcceptance],
  [k.aIDraft, k.aISetUpBy, k.aIDraftsTheCode],
  [k.engineerReview, k.ourEngineers, k.aSeniorEngineerReads],
  [k.automatedTests, k.thePipeline, k.unitIntegrationAndRegression],
  [k.securityChecks, k.thePipeline, k.dependenciesSecretsAndCode],
  [k.demoAndSignOff2, k.you, k.youSeeItWorking],
  [r.release, k.ourEngineers, k.shippedWithMonitoringAnd],
];

export default function Checks() {
  return (
    <section className="ab-band ab-paper soft" id="checks">
      <div className="ab-w">
        <Head label={k.qualityAndSecurity} title={k.everyChangePassesThe} intro={k.aIWritesFasterThan} />
        <div className="hm-ck" id="hmC" data-rv="" data-run={t.checking} data-pass={k.passed} data-live={t.live}>
          <div className="hd">
            <p>{k.oneChangeChecked}<span>{r.sample}</span></p>
            <h3>{k.addInvoiceMatchingTo}</h3>
          </div>
          <ol>
            {checks.map(([name, who, text], i) => (
              <li key={name} className={i === 0 ? 'ok on' : 'ok'}>
                <button type="button" aria-expanded={i === 0} aria-controls={`hmC${i}`}>
                  <i aria-hidden="true"><svg viewBox="0 0 12 12"><path className="v" d="M2.6 6.2l2.2 2.2 4.6-4.9" /><path className="x" d="M3.5 3.5l5 5M8.5 3.5l-5 5" /></svg></i>
                  <b>{name}</b>
                  <em aria-hidden="true">{i === 6 ? t.live : k.passed}</em>
                </button>
                <div className="b" id={`hmC${i}`}><div><p>{text}</p><small>{k.who}: {who}</small></div></div>
              </li>
            ))}
          </ol>
          <div className="ft">
            <p id="hmCf" data-t={k.aTestFailedSo} />
            <button type="button" className="ab-lk" id="hmCr"><span>{t.runAgain}</span></button>
          </div>
        </div>
        <dl className="hm-is" data-rv="">
          <div><dt>{k.iSO90012015}</dt><dd>{k.qualityManagementIndependentlyAudited}</dd></div>
          <div><dt>{k.iSO270012022}</dt><dd>{k.informationSecurityIndependentlyAudited}</dd></div>
        </dl>
        <Onward lead={k.howWeProtectYour} href={href('trust-and-security')}>{k.trustAndSecurity}</Onward>
      </div>
    </section>
  );
}
