/* For founders, phone and tablet. Text only, on purpose: each need is inked in word by word as it is read. */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { Head, linkHref, MoreLink, Sep } from '../parts';

export default function Founders({ c }: { c: IndustryContent['founders'] }) {
  return (
    <section className="sec grey" id="founders">
      <Sep />
      <div className="wrap">
        <Head eyebrow={shared.founders.eyebrow} heading={c.heading} intro={c.intro} />
        <ul className="ik" id="ik">
          {c.needs.map((n) => <li key={n.need}><h3>{n.need}</h3><div><p>{n.answer}</p><MoreLink to={linkHref(n.link)}>{n.link.label}</MoreLink></div></li>)}
        </ul>
        <p className="ik-f">{c.proof} {shared.founders.yours}</p>
      </div>
    </section>
  );
}
