/* ai-strategy · mobile · section "move". Words live in src/content/pages/ai-strategy.ts. */
import { movePath as c } from '@/content/pages/ai-strategy';
import MovePath from '../MovePath';

export default function Move() {
  return (
    <section className="s wh" id="move" data-ch={c.chapter}>
      <div className="w">
        <div className="hd">
          <span className="eb rv">{c.eyebrow}</span>
          <h2 className="h2 kt">{c.title}</h2>
          <p className="ld rv st-lead">{c.lead}</p>
        </div>
        <MovePath first="#engagement" />
      </div>
    </section>
  );
}
