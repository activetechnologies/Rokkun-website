/* ai-strategy · desktop · section "situations". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Situations() {
  return (
    <section className="sec" id="situations">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <p className="eb" data-rv="">{c.situations.whereLeadersStart}
        </p>{" "}
        <h2 className="h2" data-rv="" style={{ "maxWidth": "700px" }}>{c.situations.mostEngagementsBeginIn}
        </h2>{" "}
        <div className="cols" id="sits" data-stagger="" style={{ "marginTop": "44px" }} />{" "}
        <div data-rv="" style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 28px", "marginTop": "40px", "paddingTop": "24px", "borderTop": "1px solid rgba(23,44,80,.1)" }}>{" "}
          <p style={{ "margin": "0", "font": "500 18px/1.4 'Space Grotesk',Arial,sans-serif", "color": "var(--ink)" }}>{c.situations.eachStartsTheSame}{" "}
            <span style={{ "color": "var(--acc)" }}>{c.top.aIStrategy}
            </span>{c.situations.scopedToWhereYou}
          </p>{" "}
          <a href="#ways" className="lk">
            <span>{c.situations.seeTheThreeWays}
            </span>{" "}
            <b aria-hidden="true">{"↓"}
            </b>
          </a>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
