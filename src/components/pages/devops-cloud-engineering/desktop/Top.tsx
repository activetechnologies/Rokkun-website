/* devops-cloud-engineering · desktop · section "top". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero hx" id="top">{" "}
      <div className="st-drift" aria-hidden="true" />
      <div className="wrap hgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.top.devOpsAndCloudEngineering}
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.shipEveryDay}
            </i>
            <i className="hl">
              <span>{c.top.runAtAnyScale}
              </span>
            </i>
          </h1>{" "}
          <p className="lead st-lead" data-rv="">{c.top.cloudReleasesAndOn}
          </p>{" "}
          <div className="hbtns" data-rv="">
            <a href="/contact" className="btn">
              <span className="btn-lb">{c.top.discussYourProject}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
