/* how-we-work · mobile · section "top". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';
import { Arrow } from './Kit';

const c = content.sections.top;

export default function Top() {
  return (
    <section className="ab-hero" id="top">
      <div className="st-drift" aria-hidden="true" />
      <div className="ab-w">
        <span className="ab-k eb">{c.howWeWork}</span>
        <h1>{c.weMoveTheNumber} <span>{c.thatMatters}</span></h1>
        <p className="ab-lead st-lead">{c.seniorEngineersWorkingSoftware}</p>
        <div className="ab-hb">
          <a className="btn" href="/contact"><span className="btn-lb">{c.discussYourProject}</span><Arrow /></a>
        </div>
      </div>
    </section>
  );
}
