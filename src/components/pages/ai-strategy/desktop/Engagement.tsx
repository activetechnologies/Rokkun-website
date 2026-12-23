/* ai-strategy · desktop · section "engagement". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Engagement() {
  return (
    <section className="sec grey" id="engagement">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap row" style={{ "gap": "48px" }}>{" "}
        <div style={{ "flex": "1 1 420px" }}>{" "}
          <p className="eb" data-rv="">{c.engagement.theEngagement}
          </p>{" "}
          <h2 className="h2" data-rv="">{c.engagement.aFixedScopeEngagement}
          </h2>{" "}
          <p className="rk-lead" data-rv="" style={{ "margin": "24px 0 0", "lineHeight": "1.65" }}>{c.engagement.aIStrategyTypicallyRuns}
          </p>{" "}
          <p className="lb" data-rv="" style={{ "margin": "32px 0 12px" }}>{c.engagement.whatItIsNot}
          </p>{" "}
          <div id="nots" data-stagger="" />{" "}
        </div>{" "}
        <div className="card" data-rv="" style={{ "flex": "1 1 480px", "padding": "36px 40px", "position": "relative", "overflow": "hidden" }} data-in="">{" "}
          <span className="gl" aria-hidden="true" />{" "}
          <p className="lb" style={{ "margin": "0 0 8px" }}>{c.engagement.togetherWithYourLeadership}
          </p>{" "}
          <div id="qs" />{" "}
          <p style={{ "margin": "22px 0 0", "fontSize": "15px", "lineHeight": "1.55" }}>{c.engagement.theOutputIsNot}{" "}
            <b style={{ "color": "var(--ink)", "fontWeight": "600" }}>{c.engagement.anInvestmentCaseA}
            </b>
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
