import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import type { IndustryGraphics } from '@/components/graphics/industries/types';
import { Head } from './parts';

export default function Problem({ c, icons }: { c: IndustryContent['problem']; icons: IndustryGraphics['problem'] }) {
  return (
    <section className="sec grey" id="gap">
      <div className="wrap">
        <Head eyebrow={shared.problem.eyebrow} heading={c.heading} intro={c.intro} />
        <ul className="mg4" data-st="">
          {c.cards.map((x, i) => (
            <li key={x.title} className="qc">
              <span className="qi" aria-hidden="true"><svg viewBox="0 0 44 44">{icons[i]}</svg></span>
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
