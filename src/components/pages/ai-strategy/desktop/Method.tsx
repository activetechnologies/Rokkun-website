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
        <p data-rv="" style={{ "margin": "24px 0 0", "maxWidth": "760px", "fontSize": "18px", "lineHeight": "1.55" }}>
          <b style={{ "color": "var(--ink)", "fontWeight": "600" }}>{c.method.mostAIStrategiesStop}
          </b>{" "}{c.method.eachPhaseEndsIn}
        </p>{" "}
        <p style={{ "margin": "20px 0 0", "fontSize": "13px", "color": "var(--mut2)" }}>{c.method.ideasOutsideScopeGo}
        </p>{" "}
        <div className="mpanel" role="tabpanel" id="mpanel" aria-live="polite" data-rv="" />{" "}
      </div>{" "}
    </section>
  );
}
