import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { Head } from './parts';

export default function Problem({ c }: { c: IndustryContent['problem'] }) {
  return (
    <section className="sec grey" id="gap">
      <div className="wrap">
        <Head eyebrow={shared.problem.eyebrow} heading={c.heading} intro={c.intro} />
        <ul className="mg4" data-st="">
          {c.cards.map((x, i) => (
            <li key={x.title} className="qc st-cell">
              <small>0{i + 1}</small>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <p className="mfit"><span>{shared.problem.help}</span>{x.help}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
