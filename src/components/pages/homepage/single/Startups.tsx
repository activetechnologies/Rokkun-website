/* homepage · single · section "startups". Words live in src/content/pages/homepage.ts. */
import { href } from '@/lib/href';
import { content } from '@/content/pages/homepage';

const c = content.sections;

export default function Startups() {
  return (
    <section className="sta" id="startups" aria-labelledby="sh">
      <div className="rb" aria-hidden="true" />{" "}
      <div className="sx">
        <div>
          <p className="k">{c.startups.forTechStartups}
          </p>
          <h2 id="sh">{c.startups.theEngineeringTeamBehind}
          </h2>
        </div>
        <div className="st-side">
          <p className="lead st-lead">{c.startups.aIFirstEngineering}
          </p>
        </div>
      </div>{" "}
      <div className="tr">
        <div className="trt tr0 on">
          <div className="trn">
            <h3>
              <button type="button" aria-expanded="true" aria-controls="tr0">{c.startups.aIProductEngineering}
              </button>
            </h3>
            <p className="trs">
              <span>{c.startups.youHaveAProduct}
              </span>
            </p>
          </div>
          <div className="trl" id="tr0">
            <p className="trh">{c.startups.fromAnIdeaTo}
            </p>
            <p className="trd">{c.startups.weBuildTheWhole}
            </p>
            <ul>
              <li>{c.startups.oneTeamForAI}
              </li>
              <li>{c.startups.aFirstReleaseYour}
              </li>
              <li>{c.startups.youOwnAllThe}
              </li>
            </ul>
            <a className="lk" href={href('product-engineering')}>
              <span>{c.startups.seeProductEngineering}
              </span>
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </div>
          <span className="tra" aria-hidden="true">{"→"}
          </span>
        </div>
        <div className="trt tr1 a">
          <div className="trn">
            <h3>
              <button type="button" aria-expanded="false" aria-controls="tr1">{c.startups.remoteTeams}
              </button>
            </h3>
            <p className="trs">
              <span>{c.startups.yourRoadmapIsBigger}
              </span>
            </p>
          </div>
          <div className="trl" id="tr1">
            <p className="trh">{c.startups.inYourStandupWithin}
            </p>
            <p className="trd">{c.startups.engineersWhoWorkAs}
            </p>
            <ul>
              <li>{c.startups.youInterviewAndChoose}
              </li>
              <li>{c.startups.theyWorkInYour}
              </li>
              <li>{c.startups.weHandleHiringPayroll}
              </li>
            </ul>
            <a className="lk" href={href('remote-teams')}>
              <span>{c.startups.seeRemoteTeams}
              </span>
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </div>
          <span className="tra" aria-hidden="true">{"→"}
          </span>
        </div>
        <div className="trt tr2 st-on-blue b">
          <div className="trn">
            <h3>
              <button type="button" aria-expanded="false" aria-controls="tr2">{c.startups.forwardDeployment}
              </button>
            </h3>
            <p className="trs">
              <span>{c.startups.theDealIsSigned}
              </span>
            </p>
          </div>
          <div className="trl" id="tr2">
            <p className="trh">{c.startups.yourProductLiveAt}
            </p>
            <p className="trd">{c.startups.ourEngineersDeployIt}
            </p>
            <ul>
              <li>{c.startups.signedDealsGoLive}
              </li>
              <li>{c.startups.everyCustomerOnOne}
              </li>
              <li>{c.startups.youKeepTheCustomer}
              </li>
            </ul>
            <a className="lk" href={href('forward-deployment-engineering')}>
              <span>{c.startups.seeForwardDeployment}
              </span>
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </div>
          <span className="tra" aria-hidden="true">{"→"}
          </span>
        </div>
      </div>
      <p className="lead st-lead st-trust">{c.startups.trustedByBayArea}
      </p>
    </section>
  );
}
