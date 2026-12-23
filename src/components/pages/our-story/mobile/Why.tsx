/* our-story · mobile · section "why": the two lines become a chart you drag across, and the words below follow. Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';
import { aboutPhone as t } from '@/content/site/about-phone';

const w = content.sections.why;

const partners = [
  { name: w.freelancersAndSmallShops, text: w.closeToYourWork },
  { name: w.rokkun, text: w.complexSystemsBuiltAnd },
  { name: w.globalConsultancies, text: w.builtForFortune500 },
];

export default function Why() {
  return (
    <section className="ab-band os-band" id="why">
      <div className="ab-w">
        <div className="ab-head" data-rv="">
          <div>
            <span className="ab-k">{w.whyWeExist}</span>
            <h2 className="ab-h2">{w.bigEnoughToCarry}</h2>
          </div>
          <p className="ab-intro">{w.growingCompaniesAndTech}</p>
        </div>
        <div className="sm-why" id="smWhy" data-rv="">
          <p className="sm-lg">
            <span className="a"><i />{w.canCarryBusinessCritical}</span>
            <span className="b"><i />{w.seniorAttentionOnYour}</span>
          </p>
          <div className="sm-ch">
            <svg viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="smG" x1="0" x2="1">
                  <stop offset="0" stopColor="#F2C894" />
                  <stop offset=".5" stopColor="#7FD0D8" />
                  <stop offset="1" stopColor="#386AF8" />
                </linearGradient>
              </defs>
              <rect className="z" x="105" y="0" width="90" height="150" />
              <path className="a" id="smA" d="M0 134C90 130 120 100 150 75S210 20 300 16" />
              <path className="b" id="smB" d="M0 16C90 20 120 50 150 75S210 130 300 134" />
            </svg>
            <i className="ln" aria-hidden="true" />
            <i className="da" aria-hidden="true" />
            <i className="db" aria-hidden="true" />
          </div>
          <input type="range" id="smR" min="0" max="100" step="1" defaultValue="50" aria-label={t.partnerSize} />
          <p className="sm-ax" aria-hidden="true"><span>{w.smallerPartner}</span><span>{w.largerPartner}</span></p>
          <ul className="sm-ps" aria-live="polite">
            {partners.map((p, i) => (
              <li key={p.name} className={i === 1 ? 'on me' : undefined}>
                <b>{p.name}</b>
                {i === 1 && <em>{w.rokkunSitsWhereBoth}</em>}
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
          <p className="sm-hint">{t.dragToCompare}</p>
        </div>
      </div>
    </section>
  );
}
