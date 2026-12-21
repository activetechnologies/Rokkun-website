/* ai-strategy · mobile · section "offer". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threeOfferingsTogetherA}
          </h2>
          <p className="ld rv">{c.offer.mostClientsTakeAll2}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0" data-v="rank">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show11Strategy}>
            <b>{c.offer.s11}
            </b>
            <span>{c.path.strategy}
            </span>
          </button>
          <div className="viz vz-rank" aria-hidden="true">
            <span className="vz-t">{c.offer.whereAIPaysBack}
            </span>
            <div className="rk2">
              <div className="rr" data-v="92">
                <span>{c.top.finance}
                </span>
                <i>
                  <b style={{ "--w": "92%" }} />
                </i>
                <em>{c.offer.fundFirst}
                </em>
              </div>
              <div className="rr" data-v="70">
                <span>{c.top.operations}
                </span>
                <i>
                  <b style={{ "--w": "70%" }} />
                </i>
                <em />
              </div>
              <div className="rr" data-v="54">
                <span>{c.top.sales}
                </span>
                <i>
                  <b style={{ "--w": "54%" }} />
                </i>
                <em />
              </div>
              <div className="rr" data-v="38">
                <span>{c.offer.service}
                </span>
                <i>
                  <b style={{ "--w": "38%" }} />
                </i>
                <em />
              </div>
            </div>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.whereWillAIPay}
            </h3>
            <p>{c.offer.weMapOpportunitiesBy}
            </p>
            <div className="yg">
              <span>{c.offer.youGet}
              </span>
              <p>{c.offer.everyUseCaseCosted}
              </p>
            </div>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutStrategy}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1" data-v="flow">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show12Workflow}>
            <b>{c.offer.s12}
            </b>
            <span>{c.offer.workflow}
            </span>
          </button>
          <div className="viz vz-flow" aria-hidden="true">
            <span className="vz-t">{c.offer.howTheWorkRuns}
            </span>
            <div className="fl">
              <span className="fnd n1">{c.offer.request}
              </span>
              <span className="fnd n2">{c.offer.aIHandles}
              </span>
              <span className="fnd n3">{c.offer.done}
              </span>
              <span className="fnd n4">{c.offer.personReviews}
              </span>
              <svg className="fl-l">
                <path className="p1" />
                <path className="p2" />
                <path className="p3" />
                <path className="p4" />
              </svg>
              <i className="dot" />
            </div>
            <span className="vz-k">
              <i />{c.offer.routine}{" "}
              <i className="am" />{c.offer.exception}
            </span>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.howWillWorkChange}
            </h3>
            <p>{c.offer.weRedesignTheWorkflow}
            </p>
            <div className="yg">
              <span>{c.offer.youGet}
              </span>
              <p>{c.offer.workflowsDesignedForThe}
              </p>
            </div>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutWorkflowDesign}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2" data-v="hub">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show13Architecture}>
            <b>{c.offer.s13}
            </b>
            <span>{c.offer.architecture}
            </span>
          </button>
          <div className="viz vz-hub" aria-hidden="true">
            <span className="vz-t">{c.offer.oneFoundationManyAgents}
            </span>
            <div className="hb">
              <svg className="hb-l" />
              <span className="hb-c">{c.offer.sharedFoundation}
                <small>{c.offer.governanceRouting}
                </small>
              </span>
            </div>
            <span className="vz-n">{c.offer.agentsPluggedIn}{" "}
              <b>{"0"}
              </b>
            </span>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.howDoWeScale}
            </h3>
            <p>{c.offer.theFiftiethAgentIs}
            </p>
            <div className="yg">
              <span>{c.offer.youGet}
              </span>
              <p>{c.offer.aSharedFoundationSo}
              </p>
            </div>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutArchitecture}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
      </div>{" "}
      <div className="w">{" "}
        <div className="ctl tc" data-t="otr">
          <button className="cb" type="button" data-d="-1" aria-label={c.offer.previousOffering}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 8H3M7 4L3 8l4 4" />
            </svg>
          </button>
          <button className="cb" type="button" data-d="1" aria-label={c.offer.nextOffering}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
          <span className="of">{c.offer.s1Of3}
          </span>
          <span className="dsh" aria-hidden="true">
            <i className="on" />
            <i />
            <i />
          </span>
        </div>{" "}
        <p className="wl-n rv">
          <b>{c.offer.furtherAlong}
          </b>{" "}{c.offer.youMayNeedOne}{" "}
          <a className="tl" href="#start">
            <span>{c.top.findYourStartingPoint}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
