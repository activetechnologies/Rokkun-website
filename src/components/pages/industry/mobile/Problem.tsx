/* The problem, phone and tablet: one card per team. Their day on top, our answer below it; the line between them draws in as
   the card comes up. Movement: assets/js/pages/industries/industry-m.js. */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { Head } from '../parts';

export default function Problem({ c }: { c: IndustryContent['problem'] }) {
  return (
    <section className="sec grey" id="gap">
      <div className="wrap">
        <Head eyebrow={shared.problem.eyebrow} heading={c.heading} intro={c.intro} />
        <ul className="hv">
          {c.cards.map((x) => (
            <li key={x.title}>
              <h3>{x.title}</h3>
              <p className="im-l">{shared.phone.today}</p>
              <p>{x.text}</p>
              <div className="hv-b"><p className="im-l">{shared.problem.help}</p><p>{x.help}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
