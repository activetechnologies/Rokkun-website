/* put-ai-to-work · What we do on phones and tablets: one sample for each offering. They play while their tab is open and in view
   (assets/js/pages/put-ai-to-work/29-m12-js.js). */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections.offer;
const w = (width: number) => ({ '--w': `${width}%` }) as CSSProperties;

/** Document AI: each field lights up on the page, then lands in the list. */
export function Invoice() {
  const fields = [[c.supplier, c.northwindLtd, c.s99], [c.invoiceTotal, c.s482000, c.s98], [c.lineItems, c.s6Of6, c.s97]];
  return (
    <div className="viz vz-doc" aria-hidden="true">
      <span className="vz-t">{c.supplierInvoiceSample}</span>
      <div className="dc">
        <div className="dc-p">
          <i style={w(62)} /><i style={w(40)} className="f f0" /><i style={w(78)} /><i style={w(54)} className="f f1" /><i style={w(70)} /><i style={w(36)} className="f f2" />
        </div>
        <ul className="dc-x">
          {fields.map(([name, value, sure], i) => <li key={name} className={`x${i}`}><span>{name}</span><b>{value}</b><em>{sure}</em></li>)}
        </ul>
      </div>
    </div>
  );
}

/** An agent run: the payment above the limit waits for an approver. */
export function AgentRun() {
  return (
    <div className="viz vz-agt" aria-hidden="true">
      <span className="vz-t">{c.agentRunSample}</span>
      <ol className="ag" id="ag" />
      <span className="vz-n ag-s"><i /><span id="ags">{c.withinSetLimits}</span></span>
    </div>
  );
}

/** A release gate: a version reaches live traffic only after it passes every case. */
export function ReleaseGate() {
  return (
    <div className="viz vz-rel" aria-hidden="true">
      <span className="vz-t">{c.releaseGateSample}</span>
      <div className="rl">
        <div className="rl-r" id="rl">
          <span className="rl-v">{c.version14}</span>
          <span className="rl-c"><b id="rln">0</b> {c.s420Cases}</span>
          <span className="rl-b"><i /></span>
          <span className="rl-s" id="rls">{c.testing}</span>
        </div>
        <div className="rl-o">
          <span>{c.liveTraffic}</span>
          <span className="rl-tr"><i className="o" /><i className="n" id="rlw" /></span>
          <span className="rl-l"><em id="rlo">{c.s100OnV13}</em></span>
        </div>
      </div>
    </div>
  );
}
