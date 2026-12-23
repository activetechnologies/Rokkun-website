/* The problem, phone and tablet: one team at a time. The sheet with their day holds for a moment (position: sticky)
   while the page brings our answer over its foot. No script: the page itself does the moving. */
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
              <div className="hv-s">
                <div className="hv-a">
                  <svg viewBox="0 0 44 44" aria-hidden="true">{icons[i]}</svg>
                  <h3>{x.title}</h3>
                  <p className="im-l">{shared.phone.today}</p>
                  <p>{x.text}</p>
                </div>
              </div>
              <div className="hv-b"><p className="im-l">{shared.problem.help}</p><p>{x.help}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
