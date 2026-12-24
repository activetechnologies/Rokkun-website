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
        <h2 className="h2" data-rv="">{c.situations.mostEngagementsBeginIn}
        </h2>{" "}
        <p className="st-lead" data-rv="">{c.situations.eachStartsTheSame}{" "}
          {c.top.aIStrategy}{c.situations.scopedToWhereYou}
        </p>{" "}
        <div className="cols" id="sits" data-stagger="" style={{ "marginTop": "48px" }} />{" "}
        <div data-rv="" style={{ "marginTop": "24px" }}>{" "}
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
