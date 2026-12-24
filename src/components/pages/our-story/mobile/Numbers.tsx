/* our-story · mobile · section "numbers": the 19-year card, then five figures in one compact card. Words live in src/content/pages/our-story.ts. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/our-story';

const n = content.sections.numbers;

const figures = [
  { to: 100, value: n.s100, unit: '+', label: n.engineersAndPMs, note: n.s40OfThemIn },
  { to: 120, value: n.s120, unit: '+', label: n.companiesServed, note: n.fromBootstrappedStartupsTo },
  { to: 8, value: '8', unit: '+', label: n.countries, note: n.clientsAcrossTheUS },
  { to: 37, value: n.s37, unit: ` ${n.mo}`, label: n.averageClientRelationship, note: n.howLongClientsStay },
  { value: n.s92, unit: n.s10, label: n.clientRating, note: n.fromOurLatestClient, wide: true },
];

export default function Numbers() {
  return (
    <section className="ab-band os-band" id="numbers">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{n.inNumbers}</span>
            <h2 className="ab-h2 h2">{n.aRecordBuiltOne}</h2>
          </div>
          <p className="ab-intro st-lead">{n.steadyGrowthLongRelationships}</p>
        </div>
        <div className="sm-num">
          <div className="rc-y" data-rv="">
            <p className="rc-top"><span>{n.since2008}</span><span>{n.bengaluruIndia}</span></p>
            <p className="rc-big"><span data-to="19">{n.s19}</span><em>{n.yearsOf}<br />{n.engineering}</em></p>
            <div className="rc-ru" aria-hidden="true">
              <div className="rc-tk">
                {Array.from({ length: 20 }, (_, i) => <i key={i} style={{ '--k': i } as CSSProperties} />)}
                <b className="rc-dot" />
              </div>
              <div className="rc-ends">
                <span><b>{n.s2008}</b>{n.firstClientProject}</span>
                <span><b>{n.today}</b>{n.appliedAIInProduction}</span>
              </div>
            </div>
            <p className="rc-yl">{n.softwareProductAndData}</p>
          </div>
          <ul className="abm-st" data-rv="">
            {figures.map((f) => (
              <li key={f.label} className={f.wide ? 'w' : undefined}>
                <b><span data-to={f.to}>{f.value}</span><em>{f.unit}</em></b>
                <span>{f.label}<small>{f.note}</small></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
