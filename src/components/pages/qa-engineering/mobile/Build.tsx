/* qa-engineering · mobile · section "build". Words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';

const c = content.sections;

export default function Build() {
  return (
    <section className="s gy" id="build" data-ch="What we build">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.build.whatWeBuild}
          </span>
          <h2 className="h2 kt">{c.build.theTestingWorkStartups}
          </h2>
          <p className="ld rv st-lead">{c.build.fromTheFirstAutomated}
          </p>
        </div>{" "}
        <div id="rk-bento" data-pre="build" className="rv" />{" "}
      </div>{" "}
    </section>
  );
}
