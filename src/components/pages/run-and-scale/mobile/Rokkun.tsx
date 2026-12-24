/* run-and-scale · mobile · section "rokkun". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Rokkun() {
  return (
    <section className="s wh" id="rokkun" data-ch="Why Rokkun">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.rokkun.whyRokkun}
          </span>
          <h2 className="h2 kt">{c.rokkun.weStayAccountableAfter}
          </h2>
          <p className="ld rv st-lead">{c.rokkun.runningAIIsWhere}
          </p>
        </div>{" "}
        <div className="rcp" id="rcp">{" "}
          <div className="rcp-clip">
            <div className="rcp-p">{" "}
              <div className="rcp-h">
                <span>{c.rokkun.whyLeadersChooseUs}
                </span>
                <span>{c.rokkun.itemised}
                </span>
              </div>{" "}
              <ul className="rcp-i">{" "}
                <li>
                  <i className="ck">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>
                  <div>
                    <b>{c.rokkun.onePartnerTracedTo}
                    </b>
                    <span>{c.rokkun.whenSomethingBreaksWe}
                    </span>
                  </div>
                </li>
                <li>
                  <i className="ck">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>
                  <div>
                    <b>{c.rokkun.engineeringUnderTheHood}
                    </b>
                    <span>{c.rokkun.fineTuningDistillationAnd}
                    </span>
                  </div>
                </li>
                <li>
                  <i className="ck">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>
                  <div>
                    <b>{c.rokkun.secureByDefault}
                    </b>
                    <span>{c.rokkun.iSO27001CertifiedWith}
                    </span>
                  </div>
                </li>
                <li>
                  <i className="ck">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>
                  <div>
                    <b>{c.rokkun.inItForThe}
                    </b>
                    <span>{c.rokkun.a37MonthAverage}
                    </span>
                  </div>
                </li>{" "}
              </ul>{" "}
              <div className="trk" id="trk">{" "}
                <p className="trk-h">
                  <span>{c.rokkun.trackRecord}
                  </span>
                  <b>{c.rokkun.theRecordBehindIt}
                  </b>
                </p>{" "}
                <div className="trk-g">{" "}
                  <div>
                    <b>
                      <span data-od="">{c.rokkun.s19}
                      </span>
                      <em>{c.rokkun.yrs}
                      </em>
                    </b>
                    <span>{c.rokkun.softwareAndDataEngineering}
                    </span>
                  </div>{" "}
                  <div>
                    <b>
                      <span data-od="">{c.rokkun.s100}
                      </span>
                      <em>{"+"}
                      </em>
                    </b>
                    <span>{c.rokkun.engineers40InAI}
                    </span>
                  </div>{" "}
                  <div>
                    <b>
                      <span data-od="">{c.rokkun.s37}
                      </span>
                      <em>{c.rokkun.mo}
                      </em>
                    </b>
                    <span>{c.rokkun.averageEngagement}
                    </span>
                  </div>{" "}
                  <div>
                    <b>
                      <span data-od="">{c.rokkun.s92}
                      </span>
                      <em>{c.rokkun.s10}
                      </em>
                    </b>
                    <span>{c.rokkun.ratedByOurClients}
                    </span>
                  </div>{" "}
                </div>{" "}
                <div className="trk-iso">
                  <b>{c.rokkun.iSO900127001}
                  </b>
                  <span>{c.rokkun.certifiedForQualityAnd}
                  </span>
                </div>{" "}
              </div>{" "}
              <div className="rcp-t">
                <span>{c.rokkun.judgedOn}
                </span>
                <b>{c.top.costPerCorrectOutcome}
                </b>
              </div>{" "}
            </div>
            <i className="rcp-z" aria-hidden="true" />
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
