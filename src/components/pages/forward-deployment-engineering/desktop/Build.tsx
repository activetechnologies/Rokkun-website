/* forward-deployment-engineering · desktop · section "build". Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';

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
            <h2 className="h2" data-rv="">{c.build.theDeploymentWorkStartups}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.build.fromTheirCloudAnd}
          </p>
        </div>{" "}
        <div id="rk-bento" data-pre="build" data-rv="" />{" "}
      </div>{" "}
    </section>
  );
}
