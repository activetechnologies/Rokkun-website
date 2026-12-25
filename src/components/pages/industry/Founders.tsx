/* For tech startups and founders: the need on the left, our answer on the right. Text only, on purpose (Akshay, 23 Dec 2026). */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { Head, linkHref, MoreLink, Sep } from './parts';

export default function Founders({ c }: { c: NonNullable<IndustryContent['founders']> }) {
  return (
    <section className="sec grey fd" id="founders">
      <Sep />
      <div className="wrap">
        <Head eyebrow={shared.founders.eyebrow} heading={c.heading} intro={c.intro} />
        <ul className="fn" data-st="">
          {c.needs.map((n) => <li key={n.need} className="st-cell"><h3>{n.need}</h3><div><p>{n.answer}</p><MoreLink to={linkHref(n.link)}>{n.link.label}</MoreLink></div></li>)}
        </ul>
        <p className="fn-f">{c.proof} {shared.founders.yours}</p>
      </div>
    </section>
  );
}
