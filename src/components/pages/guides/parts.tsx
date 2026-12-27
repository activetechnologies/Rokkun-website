/* What every section of a guide shares: its heading and the small number that leads to a source. */
import type { ReactNode } from 'react';
import { href } from '@/lib/href';

/** The number of a source, as a link to it in the list at the end. */
export function Src({ n }: { n: number }) {
  return <sup className="gd-src"><a href={`#source-${n}`} aria-label={`Source ${n}`}>{n}</a></sup>;
}

/** A sentence with links to other pages of this site, written as [words](route id) in the content files. */
export function Words({ t }: { t: string }) {
  return <>{t.split(/(\[[^\]]+\]\([a-z0-9-]+\))/).map((s, i) => { const m = s.match(/^\[(.+)\]\((.+)\)$/); return m ? <a key={i} className="gd-in" href={href(m[2])}>{m[1]}</a> : s; })}</>;
}

export function Head({ c, children }: { c: { eyebrow: string; title: string; lead?: string; leadSource?: number }; children?: ReactNode }) {
  return (
    <div className="gd-h st-head">
      <p className="eb">{c.eyebrow}</p>
      <h2 className="h2">{c.title}</h2>
      {c.lead && <p className="st-lead"><Words t={c.lead} />{c.leadSource && <Src n={c.leadSource} />}</p>}
      {children}
    </div>
  );
}
