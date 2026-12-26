/* how-we-work · desktop · section "move". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Move() {
  return (
    <section className="sec" id="move">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.move.rokkunMOVE}
            </p>
            <h2 className="h2" data-rv="">{c.move.oneMethodFromThe}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.move.ourMethodForEnterprises}
          </p>
        </div>{" "}
        <div className="mvx" id="mvx" data-mv={"[{\"q\": \"Where will AI pay back first?\", \"d\": \"We choose use cases with your leaders, test the options on a sample of your own cases and check how ready you are. Nothing is built yet.\", \"g\": [\"An Outcome Card per use case: metric, baseline and target\", \"A costed roadmap\", \"A pilot-ready brief\"], \"gt\": \"Approved\", \"gl\": \"The investment is approved and the data and systems for the first use case are named.\", \"t\": \"Typically 4 to 6 weeks\", \"w\": \"An AI consultant with a business analyst\", \"s\": \"AI strategy\", \"r\": \"/ai-transformation/ai-strategy\", \"sn\": \"01\"}, {\"q\": \"Is our business ready for AI?\", \"d\": \"We make the data and systems the first use case needs reachable, consistent and governed. Rokkun ONICX™, our AI engineering stack, starts here.\", \"g\": [\"Running pipelines and agreed metric definitions\", \"Integration tests on live data\", \"A baseline report\"], \"gt\": \"Confirmed\", \"gl\": \"Five readiness conditions are confirmed: data reachable, numbers agreed, data protected, systems connected, an owner named.\", \"t\": \"Weeks to a few months\", \"w\": \"A data engineering lead\", \"s\": \"Prepare your data and systems\", \"r\": \"/ai-transformation/prepare-your-data-and-systems\", \"sn\": \"02\"}, {\"q\": \"How do we get AI into real work?\", \"d\": \"We build the agents on Rokkun ONICX™ and put them into live work with a small group, measured against the baseline, with guardrails and approvals from day one.\", \"g\": [\"Working AI inside the tools your teams use\", \"A weekly report against the Outcome Card\", \"Controls ready for sign-off\"], \"gt\": \"ROI proven\", \"gl\": \"Agreed targets are met against the baseline, controls are signed off and the cost per correct outcome is acceptable.\", \"t\": \"A few weeks to a few months\", \"w\": \"An AI engineering lead\", \"s\": \"Put AI to work\", \"r\": \"/ai-transformation/put-ai-to-work\", \"sn\": \"03\"}, {\"q\": \"How do we keep the return growing?\", \"d\": \"We roll out to more teams, govern every agent, watch accuracy and running cost, and keep improving the return. Then the next use case starts.\", \"g\": [\"Rollout, training and runbooks\", \"Every agent on the Outcome layer, against its baseline\", \"Support agreed per system\"], \"gt\": \"Next use case\", \"gl\": \"The return keeps growing, and the next use case starts with data, systems and controls already in place.\", \"t\": \"Ongoing, with regular reviews\", \"w\": \"A delivery lead with your operations team\", \"s\": \"Run and scale\", \"r\": \"/ai-transformation/run-and-scale\", \"sn\": \"04\"}]"} data-st="Stage page" data-rv="">{" "}
          <div className="mvx-tr" role="tablist" aria-label={c.move.theFourStepsOf}>
            <button type="button" role="tab" className="mvx-t on" id="mvt0" aria-selected="true" tabIndex={0} aria-controls="mvp" data-k="0">
              <span className="mvx-l" aria-hidden="true">{c.move.m}
              </span>
              <span className="mvx-n">
                <small>{c.move.stage01AIStrategy}
                </small>
                <b>{c.move.measureTheOutcome}
                </b>
              </span>
            </button>
            <button type="button" role="tab" className="mvx-t" id="mvt1" aria-selected="false" tabIndex={-1} aria-controls="mvp" data-k="1">
              <span className="mvx-l" aria-hidden="true">{c.move.o}
              </span>
              <span className="mvx-n">
                <small>{c.move.stage02Readiness}
                </small>
                <b>{c.move.organiseYourDataAnd}
                </b>
              </span>
            </button>
            <button type="button" role="tab" className="mvx-t" id="mvt2" aria-selected="false" tabIndex={-1} aria-controls="mvp" data-k="2">
              <span className="mvx-l" aria-hidden="true">{c.move.v}
              </span>
              <span className="mvx-n">
                <small>{c.move.stage03PutAI}
                </small>
                <b>{c.move.validateOnRealWork}
                </b>
              </span>
            </button>
            <button type="button" role="tab" className="mvx-t" id="mvt3" aria-selected="false" tabIndex={-1} aria-controls="mvp" data-k="3">
              <span className="mvx-l" aria-hidden="true">{c.move.e}
              </span>
              <span className="mvx-n">
                <small>{c.move.stage04RunAnd}
                </small>
                <b>{c.move.evolveAndScale}
                </b>
              </span>
            </button>
            <span className="mvx-g" style={{ "--g": "1" }} aria-hidden="true">
              <i>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </i>
              <em>{c.move.approved}
              </em>
            </span>
            <span className="mvx-g" style={{ "--g": "2" }} aria-hidden="true">
              <i>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </i>
              <em>{c.move.confirmed}
              </em>
            </span>
            <span className="mvx-g" style={{ "--g": "3" }} aria-hidden="true">
              <i>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </i>
              <em>{c.move.rOIProven}
              </em>
            </span>
          </div>{" "}
          <div className="mvx-p" id="mvp" role="tabpanel" aria-labelledby="mvt0" aria-live="polite">
            <div className="mvx-ph">
              <p className="mvx-q">
                <small>{c.move.theQuestion}
                </small>
                <b id="mvQ">{c.move.whereWillAIPay}
                </b>
              </p>
              <dl className="mvx-m">
                <div>
                  <dt>{c.move.howLong}
                  </dt>
                  <dd id="mvT">{c.move.typically4To6}
                  </dd>
                </div>
                <div>
                  <dt>{c.move.whoLeadsIt}
                  </dt>
                  <dd id="mvW">{c.move.anAIConsultantWith}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="mvx-pb">
              <div className="mvx-c">
                <p className="mvx-k">{c.move.whatHappens}
                </p>
                <p className="mvx-d" id="mvD">{c.move.weChooseUseCases}
                </p>
                <p className="mvx-s">
                  <a className="lk" id="mvS" href="/ai-transformation/ai-strategy">
                    <span>{c.move.stagePageAIStrategy}
                    </span>{" "}
                    <b aria-hidden="true">{"→"}
                    </b>
                  </a>
                </p>
              </div>
              <div className="mvx-c">
                <p className="mvx-k">{c.move.youGet}
                </p>
                <ul className="mvx-gl" id="mvG">
                  <li>
                    <i className="hw-tk" aria-hidden="true">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </i>
                    <span>{c.move.anOutcomeCardPer}
                    </span>
                  </li>
                  <li>
                    <i className="hw-tk" aria-hidden="true">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </i>
                    <span>{c.move.aCostedRoadmap}
                    </span>
                  </li>
                  <li>
                    <i className="hw-tk" aria-hidden="true">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </i>
                    <span>{c.move.aPilotReadyBrief}
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mvx-c mvx-gc">
                <p className="mvx-k">{c.move.theGate}
                </p>
                <p className="mvx-gt">
                  <i>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>
                  <b id="mvGT">{c.move.approved}
                  </b>
                </p>
                <p className="mvx-d" id="mvGL">{c.move.theInvestmentIsApproved}
                </p>
              </div>
            </div>
            <p className="mvx-nt">
              <span className="mvx-ni" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9" />
                  <path d="M2.5 2.8v2.6h2.6" />
                </svg>
              </span>
              <span>{c.move.ifTheMetricIsnt}
              </span>
            </p>
          </div>{" "}
        </div>{" "}
        <div className="qfoot" data-rv="">
          <p className="mvx-fl">{c.move.mOVEDecidesWhatTo}
          </p>
          <a href="#ways" className="lk">
            <span>{c.move.buildingAProductNot}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
