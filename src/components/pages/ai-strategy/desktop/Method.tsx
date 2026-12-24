/* ai-strategy · desktop · section "method". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Method() {
  return (
    <section className="sec" id="method">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <p className="eb" data-rv="">{c.method.ourMethod}
        </p>{" "}
        <div className="phs" role="tablist" aria-label={c.method.methodPhases} id="phs" data-stagger="" />{" "}
        <div className="ptrack" aria-hidden="true">
          <i id="pfill" />
          <b id="ptimer" />
        </div>{" "}
        <p className="rk-lead" data-rv="">{c.method.mostAIStrategiesStop}
        </p>{" "}
        <p className="st-t" data-rv="">{c.method.eachPhaseEndsIn}{" "}{c.method.ideasOutsideScopeGo}
        </p>{" "}
        <div className="mpanel" role="tabpanel" id="mpanel" aria-live="polite" data-rv="" />{" "}
      </div>{" "}
    </section>
  );
}
