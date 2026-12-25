/* ai-strategy · desktop · section "rokkun". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';
import { href } from '@/lib/href';

const c = content.sections;

export default function Rokkun() {
  return (
    <section className="sec rkw" id="rokkun">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="rkw-head st-head">
          <p className="eb">{c.rokkun.whyRokkun}
          </p>
          <h2 className="h2">{c.rokkun.strategyFromThePeople}
          </h2>
          <p className="rk-lead rkw-l st-lead">{c.rokkun.strategyFirmsAdviseAnd}
          </p>
        </div>{" "}
        <ol className="rkw-cols">
          <li>
            <span className="rkw-n">{"01"}
            </span>
            <h3>{c.rokkun.seniorEngineersFromDay}
            </h3>
            <p>{c.rokkun.ledByASenior}
            </p>
          </li>
          <li>
            <span className="rkw-n">{"02"}
            </span>
            <h3>{c.rokkun.provenWhereTheBar}
            </h3>
            <p>{c.rokkun.bayAreaStartupsWhose}
            </p>
          </li>
          <li>
            <span className="rkw-n">{"03"}
            </span>
            <h3>{c.rokkun.evidenceBeforeCommitment}
            </h3>
            <p>{c.rokkun.aIOptionsAreTested}
            </p>
          </li>
          <li>
            <span className="rkw-n">{"04"}
            </span>
            <h3>{c.rokkun.independentAndYours}
            </h3>
            <p>{c.rokkun.notVendorLedEvery}
            </p>
          </li>
        </ol>{" "}
        <div className="rkw-proof">
          <div className="rkw-c">
            <b>
              <i data-to="18" style={{ "fontStyle": "normal" }}>{c.rokkun.s19}
              </i>{" "}{c.rokkun.yrs}
            </b>
            <span>{c.rokkun.softwareAndDataEngineering}
            </span>
          </div>
          <div className="rkw-c">
            <b>
              <i data-to="100" style={{ "fontStyle": "normal" }}>{c.rokkun.s100}
              </i>{"+"}
            </b>
            <span>{c.rokkun.engineers40InAI}
            </span>
          </div>
          <div className="rkw-c">
            <b>
              <i data-to="37" style={{ "fontStyle": "normal" }}>{c.rokkun.s37}
              </i>{" "}{c.rokkun.mo}
            </b>
            <span>{c.rokkun.averageEngagement}
            </span>
          </div>
          <div className="rkw-c">
            <b>{c.rokkun.s9210}
            </b>
            <span>{c.rokkun.ratedByOurClients}
            </span>
          </div>
          <div className="rkw-c">
            <b>{c.rokkun.iSO}
            </b>
            <span>{c.rokkun.s9001And27001}
            </span>
          </div>
        </div>{" "}
        <div id="diffs" hidden />
        <div id="proof" hidden />
        <div data-rv="" style={{ "display": "flex", "flexWrap": "wrap", "gap": "28px", "marginTop": "28px" }}>{" "}
          <button className="lk" id="cmpBtn" aria-expanded="false" aria-controls="cmp">
            <span>{c.rokkun.howWeCompare}
            </span>{" "}
            <b aria-hidden="true">{"↓"}
            </b>
          </button>{" "}
          <a href={href('white-papers', 'built-with-ai')} className="lk">
            <span>{c.rokkun.eightQuestionsToAsk}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>{" "}
        </div>{" "}
        <div className="cmp" id="cmp">
          <div>
            <div className="ctab">
              <table>
                <thead>
                  <tr>
                    <th />
                    <th>{c.rokkun.strategyFirm}
                    </th>
                    <th>{c.rokkun.buildVendor}
                    </th>
                    <th>{c.rokkun.rokkun}
                    </th>
                  </tr>
                </thead>
                <tbody id="rows" />
              </table>
            </div>
          </div>
        </div>{" "}
      </div>
    </section>
  );
}
