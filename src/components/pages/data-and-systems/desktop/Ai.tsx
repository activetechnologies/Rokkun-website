/* data-and-systems · desktop · section "ai": a platform for reports compared with one for AI. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/data-and-systems';
import Icon from './icons';

const c = content.sections.ai;
const { offer, top } = content.sections;
const rows = [
  [offer.freshness, c.updatedOvernight, c.updatedAsTheWork],
  [c.access, c.checkedWhenADashboard, c.checkedOnEveryRecord],
  [top.documents, c.leftInSharedDrives, c.indexedWithAccessRules],
  [c.definitions, c.writtenIntoEachReport, c.oneLayerThatAI],
  [c.direction, c.readOnly, c.aIWritesBackValidated],
];

export default function Ai() {
  return (
    <section className="sec" id="ai">
      <div className="wrap">
        <div className="ds-g">
          <div className="ds-w">
            <p className="eb" data-rv="">{c.builtForAI}</p>
            <h2 className="h2" data-rv="">{c.reportsCanWaitFor}</h2>
            <p className="rk-lead" data-rv="">{c.aIReadsAndActs}</p>
            <p className="st-t" data-rv="">{c.aPlatformBuilt}</p>
          </div>
          <div className="cmp2" id="cmp2" data-rv="" data-in="" role="table" aria-label={c.dataBuiltForReports}>
            <div className="c2h" role="row">
              <span role="columnheader" />
              <span role="columnheader">{c.builtForReports}</span>
              <span role="columnheader" className="ai">{c.builtForAI}</span>
            </div>
            {rows.map(([name, reports, ai], i) => (
              <div className="c2r" role="row" style={{ '--d': `${i * 120}ms` } as CSSProperties} key={name}>
                <span role="rowheader">{name}</span>
                <span role="cell" className="rp">{reports}</span>
                <span role="cell" className="ai"><i><Icon name="tick" /></i>{ai}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
