/* ai-engineering · desktop · section "capabilities". Words live in src/content/pages/ai-engineering.ts.
   The eight pieces and their samples live in assets/js/pages/ai-engineering/24-bento.js (the shared What we build bento). */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Capabilities() {
  return (
    <section className="sec grey" id="capabilities">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.capabilities.aIAndMLCapabilities}
            </p>
            <h2 className="h2" data-rv="">{c.capabilities.everyKindOfAI}
            </h2>
          </div>{" "}
          <p data-rv="">{c.capabilities.lLMsAndAgentsClassic}
          </p>
        </div>{" "}
        <div id="rk-bento" data-pre="cap" data-rv="" />{" "}
      </div>{" "}
    </section>
  );
}
