/* home · single · section "insights". Words live in src/content/pages/home.ts. */
import { content } from '@/content/pages/home';

const c = content.sections;

export default function Insights() {
  return (
    <section id="insights" className="ix">
      <div className="wrap">{" "}
        <div className="ix-head">{" "}
          <div>
            <div className="eyebrow">{c.insights.researchAndInsights}
            </div>
            <h2 className="ix-h2">{c.insights.whereEngineeringIsHeading}
            </h2>
          </div>{" "}
          <p className="ix-sub">{c.insights.researchEmergingTrendsAnd}
          </p>{" "}
        </div>{" "}
        <div className="ix-body">{" "}
          <a className="ix-feat" id="ixFeat" href="#insights" aria-live="polite" />{" "}
          <div className="ix-col">
            <ol className="ix-list" id="ixList" />
          </div>{" "}
        </div>{" "}
      </div>
    </section>
  );
}
