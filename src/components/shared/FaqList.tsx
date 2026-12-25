/* The site FAQ: questions and answers stand in the page, so search engines and AI readers get them without scripts. RK.faq (assets/ds/rokkun-ds.js) opens and closes them. */
import type { Question } from '@/content/types';
import { href } from '@/lib/href';

const to = (t: string) => (/^(#|\/|https:)/.test(t) ? t : href(t));

export default function FaqList({ items }: { items: readonly Question[] }) {
  return (
    <div className="fq-list" id="faqList">
      {items.map((f, i) => (
        <div className="fq-i" id={`faq-${i + 1}`} key={f.q}>
          <button className="fq-b" aria-expanded="false" aria-controls={`fqa${i}`} id={`fqb${i}`}><span className="fq-q">{f.q}</span><span className="fq-c" aria-hidden="true" /></button>
          <div className="fq-a" id={`fqa${i}`} role="region" aria-labelledby={`fqb${i}`}>
            <div><p>{f.a}</p>{f.link ? <a className="lk" href={to(f.link.to)}><span>{f.link.label}</span> <b aria-hidden="true">→</b></a> : <span className="fq-sp" />}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
