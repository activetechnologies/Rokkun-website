/* devops-cloud-engineering · desktop · section "build". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

const c = content.sections;

export default function Build() {
  return (
    <section className="sec grey" id="build">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.build.whatWeBuild}
            </p>
            <h2 className="h2" data-rv="">{c.build.theInfrastructureWorkStartups}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.build.fromTheFirstDeploy}
          </p>
        </div>{" "}
        <div id="rk-bento" data-pre="build" data-rv="" />{" "}
      </div>{" "}
    </section>
  );
}
