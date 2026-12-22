/* home · single · section "capabilities". Words live in src/content/pages/home.ts. */
import { content } from '@/content/pages/home';
import { asset } from '@/lib/assets';

const c = content.sections;

export default function Capabilities() {
  return (
    <section id="capabilities" className="sk">
      <div className="wrap">{" "}
        <div className="sk-head">{" "}
          <div className="eyebrow">{c.capabilities.aITransformationForEnterprises}
          </div>{" "}
          <h2 className="sk-h2">{c.capabilities.fromFirstAIUse}{" "}
            <span style={{ "whiteSpace": "nowrap" }}>{c.capabilities.aIFirst}
            </span>{" "}{c.capabilities.enterprise}
          </h2>{" "}
          <p className="sk-sub">{c.capabilities.mostAIEffortsStop}
          </p>{" "}
        </div>{" "}
        <div className="ac" id="acList" />{" "}
        <link rel="stylesheet" href={asset("css/pages/home/92-inline-single-6.css")} />{" "}
        <div className="ey-ind" id="industries-we-know">
          <span>{c.capabilities.industriesWeKnowWell}
          </span>
          <a href="#">{c.capabilities.manufacturing}
            <i>{"→"}
            </i>
          </a>
          <a href="#">{c.capabilities.healthcare}
            <i>{"→"}
            </i>
          </a>
          <a href="#">{c.capabilities.fintech}
            <i>{"→"}
            </i>
          </a>
          <a href="#">{c.capabilities.realEstate}
            <i>{"→"}
            </i>
          </a>
          <a href="#">{c.capabilities.legal}
            <i>{"→"}
            </i>
          </a>
          <a href="#">{c.capabilities.recruitment}
            <i>{"→"}
            </i>
          </a>
        </div>{" "}
        <div className="ey-foot">
          <span>{c.capabilities.trustedByGrowingBusinesses}{" "}
            <b>{c.capabilities.includingITCPG}
            </b>
          </span>
        </div>{" "}
        <script src={asset("js/pages/home/93-inline-single-7.js")} />{" "}
        <script src={asset("js/pages/home/94-inline-single-8.js")} />{" "}
      </div>
    </section>
  );
}
