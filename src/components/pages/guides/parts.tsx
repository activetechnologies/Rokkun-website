/* What every section of a guide shares: its heading and the small number that leads to a source. */
import type { ReactNode } from 'react';

/** The number of a source, as a link to it in the list at the end. */
export function Src({ n }: { n: number }) {
  return <sup className="gd-src"><a href={`#source-${n}`} aria-label={`Source ${n}`}>{n}</a></sup>;
}

export function Head({ c, children }: { c: { eyebrow: string; title: string; lead?: string; leadSource?: number }; children?: ReactNode }) {
  return (
    <div className="gd-h st-head">
      <p className="eb">{c.eyebrow}</p>
      <h2 className="h2">{c.title}</h2>
      {c.lead && <p className="st-lead">{c.lead}{c.leadSource && <Src n={c.leadSource} />}</p>}
      {children}
    </div>
  );
}
