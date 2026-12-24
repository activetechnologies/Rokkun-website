/* ai-engineering · mobile · section "capabilities". Words live in src/content/pages/ai-engineering.ts.
   The eight pieces and their samples live in assets/js/pages/ai-engineering/bento.js; the shared part is assets/ds/st-bento.js. */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Capabilities() {
  return (
    <section className="s gy" id="capabilities" data-ch="AI and ML">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.capabilities.aIAndMLCapabilities}
          </span>
          <h2 className="h2 kt">{c.capabilities.everyKindOfAI}
          </h2>
          <p className="ld rv st-lead">{c.capabilities.lLMsAndAgentsClassic}
          </p>
        </div>{" "}
        <div id="rk-bento" data-pre="cap" className="rv" />{" "}
      </div>{" "}
    </section>
  );
}
