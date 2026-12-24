/* ai-strategy · desktop · section "method": Inside Measure. Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';
import MeasurePhases from '../MeasurePhases';

const c = content.sections.method;

export default function Method() {
  return (
    <section className="sec" id="method">
      <span className="sep" aria-hidden="true" />
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eb" data-rv="">{c.ourMethod}</p>
            <h2 className="h2" data-rv="">{c.headline}</h2>
          </div>
          <p className="rk-lead" data-rv="">{c.mostAIStrategiesStop}</p>
        </div>
        <div data-rv=""><MeasurePhases /></div>
      </div>
    </section>
  );
}
