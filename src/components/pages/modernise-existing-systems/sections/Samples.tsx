/* modernise-existing-systems · What we do: the three sample screens, drawn finished. assets/ds/st-software.js plays the one in the
   open tab. */
import { content } from '@/content/pages/modernise-existing-systems';

const { offer: o, top, ready } = content.sections;

/** A map of an older system: every part with its recommended option. */
export function SystemMap() {
  const nodes = [
    [o.orderApp, o.pHP52009, o.modernise, 't-mod core', 50, 50], [o.billing, o.nET4, o.connect, 't-con', 20, 19], [top.reports, o.s38Reports, o.rebuild, 't-mod', 80, 19],
    [o.warehouseDB, o.s12MRows, o.keep, 't-keep', 20, 81], [o.oldCRM, o.duplicate, ready.retire, 't-ret', 80, 81],
  ] as const;
  return (
    <div className="m1" role="img" aria-label={o.illustrationAMapOf}>
      <div className="m1-map">
        <svg className="m1-wires" viewBox="0 0 400 230" preserveAspectRatio="none" aria-hidden="true">
          <path d="M200 115 L80 45M200 115 L320 45M200 115 L80 185M200 115 L320 185M80 45 L80 185" />
        </svg>
        {nodes.map(([name, what, option, kind, x, y]) => (
          <div key={name} className={kind.includes('core') ? 'm1-n core' : 'm1-n'} style={{ left: `${x}%`, top: `${y}%` }}>
            <b>{name}</b><span>{what}</span><em className={`${kind.split(' ')[0]} on`}>{option}</em>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The same order on the old screen and the new one. */
export function OldAndNew() {
  const rows = [[top.s4821, top.hARBOURFDS, o.s124000, top.d], [o.s4822, top.kESTRELLB, top.s86050, top.p], [top.s4823, top.aVONRTL, top.s31200, top.n]];
  return (
    <div className="m2" role="img" aria-label={o.illustrationTheSameOrder}>
      <div className="m2-g">
        <div className="m2-old">
          <p className="m2-h">{o.oldScreen}</p>
          <table>
            <tbody>
              <tr>{[o.ord, o.cust, o.amt, o.st].map((x) => <th key={x}>{x}</th>)}</tr>
              {rows.map((row, i) => <tr key={row[0]} className={i === 0 ? 'hl' : undefined}>{row.map((x) => <td key={x}>{x}</td>)}</tr>)}
            </tbody>
          </table>
          <div className="m2-btns"><span>{top.f2Save}</span><span>{top.f5Refresh}</span><span>{top.f9Post}</span></div>
        </div>
        <div className="m2-new">
          <p className="m2-h">{o.newScreen}</p>
          <div className="m2-card">
            <p className="k">{o.order4821}</p>
            <p className="t">{top.harbourFoods}</p>
            <div className="row"><span>{o.amount}</span><b>{o.s1240002}</b></div>
            <div className="row"><span>{o.status}</span><s>{top.delayed}</s></div>
            <div className="m2-ai"><i>{top.aI}</i>{o.suggestANewDelivery}</div>
          </div>
        </div>
      </div>
      <p className="m2-f">
        <span className="okc"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></span>
        <span><b>{o.s412}</b> {o.testsMatchTheOld}</span>
      </p>
    </div>
  );
}

/** A migration rehearsal: every table checked against the old system. The third row starts with one record flagged. */
export function Rehearsal() {
  const rows = [[o.customers, o.s48210, o.s48210], [o.orders, o.s1204882, o.s1204882], [o.invoices, o.s382115, o.s382115], [o.revenueTotal, o.s482M, o.s482M]];
  return (
    <div className="m3" role="img" aria-label={o.illustrationAReconciliationCheck}>
      <div className="m3-h"><p>{o.migrationRehearsal3}</p><span>{o.passThreshold100}</span></div>
      <table className="m3-t">
        <thead><tr><th>{o.table}</th><th>{o.old}</th><th>{top.new}</th><th /></tr></thead>
        <tbody>
          {rows.map(([name, before, after]) => (
            <tr key={name} {...(name === o.invoices && { 'data-flag': o.s382114, 'data-states': `${o.s1Flagged}|${o.fixing}|${o.match}` })}>
              <td>{name}</td><td>{before}</td><td>{after}</td><td><s className="ok">{o.match}</s></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="m3-f">{o.reportsCompared} <b>{o.s38Of38}</b> {o.giveTheSameNumbers}</p>
    </div>
  );
}
