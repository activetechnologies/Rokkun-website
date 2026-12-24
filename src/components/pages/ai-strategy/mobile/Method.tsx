/* ai-strategy · mobile · section "method": Inside Measure. Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';
import MeasurePhases from '../MeasurePhases';

const c = content.sections.method;

export default function Method() {
  return (
    <section className="s" id="method" data-ch="Inside Measure">
      <div className="w">
        <span className="eb rv">{c.ourMethod}</span>
        <h2 className="h2 phz-h">{c.headline}</h2>
        <MeasurePhases id="mpm" lead={<div className="hd"><p className="ld st-lead">{c.mostAIStrategiesStop}</p></div>} />
      </div>
    </section>
  );
}
