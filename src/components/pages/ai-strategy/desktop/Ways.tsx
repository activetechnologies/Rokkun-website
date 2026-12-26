/* ai-strategy · desktop · section "ways". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Ways() {
  return (
    <section className="sec" id="ways">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head st-head" data-short="">{" "}
          <div>
            <p className="eb" data-rv="">{c.situations.whereLeadersStart}
            </p>
            <h2 className="h2" data-rv="">{c.situations.mostEngagementsBeginIn}
            </h2>
          </div>
          <div className="sh1-r">
            <button className="scbtn" data-check="" data-rv="">
              <span>
                <span style={{ "display": "block", "font": "500 15px Inter,Arial,sans-serif", "color": "var(--ink)" }}>{c.ways.notSureWhichApplies}
                </span>
                <span style={{ "fontSize": "13px", "color": "var(--mut2)" }}>{c.ways.takeThe2Minute}
                </span>
              </span>
              <i aria-hidden="true">{"→"}
              </i>
            </button>
          </div>{" "}
        </div>{" "}
        <div className="cols" id="waysList" data-stagger="" style={{ "marginTop": "52px" }} />{" "}
      </div>{" "}
    </section>
  );
}
