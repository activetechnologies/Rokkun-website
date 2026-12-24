/* devops-cloud-engineering · mobile · section "build". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

const c = content.sections;

export default function Build() {
  return (
    <section className="s gy" id="build" data-ch="What we build">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.build.whatWeBuild}
          </span>
          <h2 className="h2 kt">{c.build.theInfrastructureWorkStartups}
          </h2>
          <p className="ld rv st-lead">{c.build.fromTheFirstDeploy}
          </p>
        </div>{" "}
        <div id="rk-bento" data-pre="build" className="rv" />{" "}
      </div>{" "}
    </section>
  );
}
