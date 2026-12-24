/* data-and-systems · What we do: one sample for each tab. They play while they are open and in view (assets/js/pages/data-and-systems/studio.js)
   and stand finished without script. */
import type { CSSProperties } from 'react';
import { content, logLines } from '@/content/pages/data-and-systems';

const c = content.sections.offer;
const { top } = content.sections;
const Tick = () => <i className="of-k" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></i>;

/** Four sources run into one governed platform. */
export function Platform() {
  const sources = [top.cRM, top.eRP, c.files, top.documents];
  const wires = [21, 63, 105, 147].map((y) => `M0 ${y} C 60 ${y} 60 84 120 84`);
  return (
    <figure className="of of-p">
      <ul>{sources.map((s) => <li key={s}>{s}</li>)}</ul>
      <svg viewBox="0 0 120 168" preserveAspectRatio="none" aria-hidden="true">
        {wires.map((d) => <path key={d} d={d} />)}
        {wires.map((d) => <path key={d} className="fl" d={d} />)}
      </svg>
      <div>
        <p>{c.governedPlatform}</p>
        <p className="of-n"><b data-to="864120">864,120</b> <span>{c.recordsLoaded}</span></p>
        <ul>
          <li><Tick />{top.duplicatesMerged}<b data-to="1406">1,406</b></li>
          <li><Tick />{c.freshness}<b>{top.s2Min}</b></li>
          <li><Tick />{c.lineageTraced}</li>
        </ul>
      </div>
      <figcaption>{c.sampleRunIllustrative}</figcaption>
    </figure>
  );
}

/** Three versions of one number become one definition with an owner. */
export function OneNumber() {
  const versions = [[c.salesReport, c.s431M], [c.financeReport, c.s418M], [c.opsDashboard, c.s396M]];
  const owners = [[c.revenue, c.ownerFinance], [c.costPerCompletedCase, c.ownerOperations], [c.handlingTime, c.ownerOperations]];
  return (
    <figure className="of of-o one">
      <p className="of-h">{c.revenueThisQuarter} <em>{c.s3Versions}</em></p>
      <div>
        <ul>{versions.map(([name, value], i) => <li key={name} style={{ '--y': i } as CSSProperties}>{name}<b>{value}</b></li>)}</ul>
        <p><b>{c.s418M}</b><span>{c.oneDefinition}</span><span>{c.ownerFinance}</span></p>
      </div>
      <ul className="of-d">{owners.map(([name, owner]) => <li key={name}><Tick />{name}<span>{owner}</span></li>)}</ul>
      <div className="of-b" aria-hidden="true">
        {[48, 56, 52, 63, 60, 71, 68, 78].map((h, i) => <i key={h} style={{ '--h': `${h}%`, '--d': `${i * 70}ms` } as CSSProperties} />)}
        <span>{c.baseline}</span>
      </div>
      <figcaption>{c.revenueThisQuarterSample}</figcaption>
    </figure>
  );
}

/** An integration log: a write is checked, a retry never makes a duplicate. */
export function Log() {
  return (
    <figure className="of of-l">
      <div>
        <p>{c.integrationLog}<span>{c.listeningForEvents}</span></p>
        <ol>{logLines.map(([kind, text]) => <li key={text} className={kind || undefined}>{kind === 'ok' ? <Tick /> : <i aria-hidden="true">→</i>}{text}</li>)}</ol>
      </div>
      <figcaption>{c.integrationLogSample}</figcaption>
    </figure>
  );
}
