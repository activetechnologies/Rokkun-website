/* ai-strategy · desktop · section "ways". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Ways() {
  return (
    <section className="sec grey" id="ways">{" "}
      <div className="wrap">{" "}
        <div className="head st-third">{" "}
          <div>
            <p className="eb" data-rv="">{c.ways.whereToStart}
            </p>
            <h2 className="h2" data-rv="">{c.ways.threeWaysToStart}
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
