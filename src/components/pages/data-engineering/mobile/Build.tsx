/* data-engineering · mobile · section "build". Words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';

const c = content.sections;

export default function Build() {
  return (
    <section className="s gy" id="build" data-ch="What we build">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.build.whatWeBuild}
          </span>
          <h2 className="h2 kt">{c.build.theDataWorkStartups}
          </h2>
          <p className="ld rv st-lead">{c.build.fromTheNumbersYour}
          </p>
        </div>{" "}
        <div id="rk-bento" data-pre="build" className="rv" />{" "}
      </div>{" "}
    </section>
  );
}
