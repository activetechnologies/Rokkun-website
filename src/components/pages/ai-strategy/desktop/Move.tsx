/* ai-strategy · desktop · section "move". Words live in src/content/pages/ai-strategy.ts. */
import { movePath as c } from '@/content/pages/ai-strategy';
import MovePath from '../MovePath';

export default function Move() {
  return (
    <section className="sec" id="move">
      <span className="sep" aria-hidden="true" />
      <div className="wrap">
        <div className="head st-half">
          <div>
            <p className="eb" data-rv="">{c.eyebrow}</p>
            <h2 className="h2" data-rv="">{c.title}</h2>
          </div>
          <p className="st-lead" data-rv="">{c.lead}</p>
        </div>
        <MovePath first="#engagement" />
      </div>
    </section>
  );
}
