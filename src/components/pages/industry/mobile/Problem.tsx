/* The problem, phone and tablet: one card per team. Their day on top, our answer below it; the line between them draws in as
   the card comes up. Movement: assets/js/pages/industries/industry-m.js. */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import type { IndustryGraphics } from '@/components/graphics/industries/types';
import { Head } from '../parts';

export default function Problem({ c, icons }: { c: IndustryContent['problem']; icons: IndustryGraphics['problem'] }) {
  return (
    <section className="sec grey" id="gap">
      <div className="wrap">
        <Head eyebrow={shared.problem.eyebrow} heading={c.heading} intro={c.intro} />
        <ul className="hv">
          {c.cards.map((x, i) => (
            <li key={x.title}>
              <div className="hv-t"><h3>{x.title}</h3><svg viewBox="0 0 44 44" aria-hidden="true">{icons[i]}</svg></div>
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
