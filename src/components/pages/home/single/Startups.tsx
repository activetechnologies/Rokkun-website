/* home · single · section "startups". Words live in src/content/pages/home.ts. */
import LinkedText from '@/components/shared/LinkedText';
import { href } from '@/lib/href';
import { content } from '@/content/pages/home';
import { asset } from '@/lib/assets';

const c = content.sections;

export default function Startups() {
  return (
    <section id="startups" className="sz" aria-labelledby="sz-h">{" "}
      <link rel="stylesheet" href={asset("css/pages/home/99-inline-single-13.css")} />{" "}
      <div className="sz-w">{" "}
        <div className="sz-hd">{" "}
          <div>
            <div className="sz-eb">{c.startups.forTechStartups}
            </div>{" "}
            <h2 className="sz-h" id="sz-h" aria-label={c.startups.buildingAnAIProduct}>{c.startups.buildingAnAIProduct}
            </h2>
          </div>{" "}
          <div>
            <p className="rk-lead sz-lead"><LinkedText text={c.startups.fintechHealthcareRealEstate} />
            </p>
          </div>{" "}
        </div>{" "}
        <div className="sz-tabs" role="tablist" aria-label={c.startups.waysWeWorkWith}>{" "}
          <button className="sz-tab on" role="tab" aria-selected="true" data-m="0">
            <small>{"01"}
            </small>
            <b>{c.startups.aIAndProductEngineering}
            </b>
            <span>{c.startups.weBuildTheProduct}
            </span>
          </button>{" "}
          <button className="sz-tab" role="tab" aria-selected="false" data-m="1">
            <small>{"02"}
            </small>
            <b>{c.startups.remoteTeams}
            </b>
            <span>{c.startups.seniorEngineersWhoJoin}
            </span>
          </button>{" "}
          <button className="sz-tab" role="tab" aria-selected="false" data-m="2">
            <small>{"03"}
            </small>
            <b>{c.startups.forwardDeploymentEngineering}
            </b>
            <span>{c.startups.weSetYourProduct}
            </span>
          </button>{" "}
        </div>{" "}
        <div className="sz-st" role="tabpanel">{" "}
          <div className="sz-l">{" "}
            <div className="sz-bars" id="szBars" />{" "}
            <div className="sz-meta">
              <span>{c.startups.whatFoundersAsk}
              </span>
              <span id="szCount" />
            </div>{" "}
            <div className="sz-bub" aria-live="polite">
              <span id="szTyped" />
              <span className="sz-car" aria-hidden="true" />
            </div>{" "}
            <div className="sz-ans">
              <small>{c.startups.howWedHelp}
              </small>
              <p id="szAns" />
            </div>{" "}
            <div className="sz-lf">
              <span className="sz-nv">
                <button className="sz-pp" id="szPrev" type="button" aria-label={c.startups.previous}>{"←"}
                </button>
                <button className="sz-pp" id="szPP" aria-label={c.startups.pause}>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path id="szPPi" d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" />
                  </svg>
                </button>
                <button className="sz-pp" id="szNext" type="button" aria-label={c.startups.next}>{"→"}
                </button>
              </span>
              <a className="sz-tl" href="/contact">
                <span>{c.startups.tellUsYours}
                </span>
                <i>{"→"}
                </i>
              </a>
            </div>{" "}
          </div>{" "}
          <div className="sz-r" id="szR">
            <span className="cap">{c.startups.whatWedBring}
            </span>
          </div>{" "}
          <div className="sz-caps" id="szCaps">{" "}
            <button className="sz-cb" aria-expanded="false" aria-controls="szCx">
              <span className="sz-ct">{c.startups.ourEngineeringCapabilities}
              </span>
              <span className="sz-cp" aria-hidden="true">
                <i>{"+"}
                </i>
              </span>
            </button>{" "}
            <div className="sz-cx" id="szCx">
              <div className="sz-ci">
                <div className="sz-cg">{" "}
                  <div className="sz-col">
                    <a className="sz-cl" href={href('ai-engineering')}>
                      <span>{c.startups.aIEngineering}
                      </span>
                      <i>{"→"}
                      </i>
                    </a>
                    <p>{c.startups.buildingAIIntoYour}
                    </p>
                    <div className="sz-cc">
                      <em>{c.startups.agenticAI}
                      </em>
                      <em>{c.startups.lLMAppsAndRAG}
                      </em>
                      <em>{c.startups.fineTuning}
                      </em>
                      <em>{c.startups.machineLearning}
                      </em>
                      <em>{c.startups.computerVision}
                      </em>
                      <em>{c.startups.voiceAI}
                      </em>
                      <em>{c.startups.lLMOps}
                      </em>
                    </div>
                  </div>{" "}
                  <div className="sz-col">
                    <a className="sz-cl" href={href('product-engineering')}>
                      <span>{c.startups.productEngineering}
                      </span>
                      <i>{"→"}
                      </i>
                    </a>
                    <p>{c.startups.needTheProductBuilt}
                    </p>
                    <div className="sz-cc">
                      <em>{c.startups.webApps}
                      </em>
                      <em>{c.startups.mobileApps}
                      </em>
                      <em>{c.startups.saaSPlatforms}
                      </em>
                      <em>{c.startups.fullStack}
                      </em>
                      <em>{c.startups.uIUX}
                      </em>
                      <em>{c.startups.modernisation}
                      </em>
                    </div>
                  </div>{" "}
                  <div className="sz-col">
                    <a className="sz-cl" href={href('data-engineering')}>
                      <span>{c.startups.dataEngineering}
                      </span>
                      <i>{"→"}
                      </i>
                    </a>
                    <p>{c.startups.needDataYourProduct}
                    </p>
                    <div className="sz-cc">
                      <em>{c.startups.dataPipelines}
                      </em>
                      <em>{c.startups.dataWarehousing}
                      </em>
                      <em>{c.startups.analyticsAndBI}
                      </em>
                      <em>{c.startups.streaming}
                      </em>
                      <em>{c.startups.dataReadyForAI}
                      </em>
                    </div>
                  </div>{" "}
                </div>
              </div>
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className="hm-m szm-pf">
          <div>
            <b>{c.startups.s5Days}
            </b>
            <span>{c.startups.fromSignedContractTo}
            </span>
          </div>
          <div>
            <b>{c.startups.seriesD}
            </b>
            <span>{c.startups.bayAreaFoundersFrom}
            </span>
          </div>
        </div>{" "}
        <div className="sz-foot">
          <span>{c.startups.trustedByBayArea}{" "}
            <b>{c.startups.fromBootstrappedBuildersTo}
            </b>
          </span>
          <span>{c.startups.signedContractToFirst}{" "}
            <b>{c.startups.fiveBusinessDays}
            </b>
          </span>
        </div>{" "}
      </div>{" "}
      <script src={asset("js/pages/home/100-inline-single-14.js")} />{" "}
    </section>
  );
}
