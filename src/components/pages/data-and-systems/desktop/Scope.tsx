/* data-and-systems · desktop · section "scope": what the second use case reuses from the first, then the Rokkun ONICX stack.
   The blocks build up and replay while in view: assets/js/pages/data-and-systems/09-body-script.js. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/data-and-systems';
import Onicx from '../sections/Onicx';
import Icon, { type IconName } from './icons';

const c = content.sections.scope;
type Part = readonly [IconName, string];
const shared: Part[] = [
  ['pipeline', c.pipelines],
  ['metric', c.metricDefinitions],
  ['lock', c.accessRules],
  ['plug', c.eRPIntegration],
  ['shield', c.qualityChecks],
];
const cases = [
  { label: c.useCase1, name: content.sections.top.invoiceProcessing, kind: 'nw', parts: [...shared, ['file', c.documentIndex] as Part], start: 0, step: 90 },
  { label: c.useCase2, name: c.supplierQueries, kind: 'ru', parts: [...shared, ['person', c.cRMIntegration] as Part], start: 1250, step: 110 },
];

function UseCase({ label, name, kind, parts, start, step }: (typeof cases)[number]) {
  return (
    <div className="ig-row">
      <p className="ig-h"><b>{label}</b><span>{name}</span></p>
      <div className="ig-plate">
        {parts.map(([icon, part], i) => {
          const fresh = kind === 'ru' && i === parts.length - 1;
          return <div className={`bk ${fresh ? 'ac' : kind}`} style={{ '--d': `${start + i * step + (fresh ? 200 : 0)}ms` } as CSSProperties} key={part}><i><Icon name={icon} /></i><span>{part}</span></div>;
        })}
      </div>
    </div>
  );
}

export default function Scope() {
  return (
    <section className="sec" id="scope">
      <span className="sep" aria-hidden="true" />
      <div className="wrap">
        <div className="ds-g">
          <div className="ds-w">
            <p className="eb" data-rv="">{c.howWeScopeIt}</p>
            <h2 className="h2" data-rv="">{c.scopedToOneUse}</h2>
            <p className="rk-lead" data-rv="">{c.weBuildWhatYour}</p>
            <p className="st-t" data-rv="">{c.weDontStartWith}</p>
            <p className="st-t" data-rv="">{c.theSecondUseCase}</p>
          </div>
          <div className="ds-stage warm">
            <div className="ig" id="ig" role="group" aria-label={c.illustrationUseCase1}>
              <UseCase {...cases[0]} />
              <div className="ig-links" aria-hidden="true"><i /><i /><i /></div>
              <UseCase {...cases[1]} />
              <p className="ikl">
                <span><i className="s1" />{c.builtNew}</span>
                <span><i className="s2" />{c.reused}</span>
                <span><i className="s3" />{c.newForUseCase}</span>
                <em>{c.illustration}</em>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap oxs-sub">
        <div className="ds-t">
          <div>
            <p className="eb" data-rv="">{c.rokkunONICX}</p>
            <h3 className="oxs-h3" data-rv="">{c.theFoundationEveryAgent}</h3>
          </div>
          <p className="st-t" data-rv="">{c.whatWeBuildHere}</p>
        </div>
        <Onicx v="d" />
      </div>
    </section>
  );
}
