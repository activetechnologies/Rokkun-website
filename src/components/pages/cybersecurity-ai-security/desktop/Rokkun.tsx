/* cybersecurity-ai-security · desktop · section "rokkun". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';

const c = content.sections;

export default function Rokkun() {
  return (
    <section className="sec rkw" id="rokkun">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="rkw-head st-head">
          <p className="eb">{c.rokkun.whyRokkun}
          </p>
          <h2 className="h2">{c.rokkun.securityEngineersWhoFix}
          </h2>
        </div>{" "}
        <ol className="rkw-cols">
          <li>
            <span className="rkw-n">{"01"}
            </span>
            <h3>{c.rokkun.fixesNotJustA}
            </h3>
            <p>{c.rokkun.mostSecurityWorkEnds}
            </p>
          </li>
          <li>
            <span className="rkw-n">{"02"}
            </span>
            <h3>{c.rokkun.aISpeedsUsUp}
            </h3>
            <p>{c.rokkun.aIScansDraftsFixes}
            </p>
          </li>
          <li>
            <span className="rkw-n">{"03"}
            </span>
            <h3>{c.rokkun.weHoldOurselvesTo}
            </h3>
            <p>{c.rokkun.rokkunIsISO27001}
            </p>
          </li>
          <li>
            <span className="rkw-n">{"04"}
            </span>
            <h3>{c.rokkun.yoursFromDayOne}
            </h3>
            <p>{c.rokkun.codePoliciesEvidenceAnd}
            </p>
          </li>
        </ol>{" "}
        <div className="rkw-proof">
          <div className="rkw-c">
            <b>
              <i data-to="19" style={{ "fontStyle": "normal" }}>{c.rokkun.s19}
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
      </div>{" "}
    </section>
  );
}
