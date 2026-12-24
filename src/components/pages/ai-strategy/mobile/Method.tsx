/* ai-strategy · mobile · section "method": Inside Measure. Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';
import MeasurePhases from '../MeasurePhases';

const c = content.sections.method;

export default function Method() {
  return (
    <section className="s" id="method" data-ch="Inside Measure">
      <div className="w">
        <div className="hd">
          <span className="eb rv">{c.ourMethod}</span>
          <h2 className="h2 kt">{c.headline}</h2>
          <p className="ld rv">{c.mostAIStrategiesStop}</p>
        </div>
        <MeasurePhases />
      </div>
    </section>
  );
}
