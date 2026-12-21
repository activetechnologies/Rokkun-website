/* digital-twin-physical-assets · mobile · section "rokkun". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Rokkun() {
  return (
    <section className="s wh" id="rokkun" data-ch="Why Rokkun">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.rokkun.whyRokkun}
          </span>
          <h2 className="h2 kt">{c.rokkun.engineersWhoBuildThe}
          </h2>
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
                    <b>{c.rokkun.weBuildTheAI}
                    </b>
                    <span>{c.rokkun.s40AIAndML}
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
                    <b>{c.rokkun.weKnowTheShop}
                    </b>
                    <span>{c.rokkun.weBringTheProcess}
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
                    <b>{c.rokkun.checkedOnYourOwn}
                    </b>
                    <span>{c.rokkun.everyTwinIsChecked}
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
                    <b>{c.rokkun.builtOnOurOwn}
                    </b>
                    <span>{c.rokkun.eachTwinIsSet}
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
                <span>{c.rokkun.checkedAgainst}
                </span>
                <b>{c.rokkun.yourOwnFailures}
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
