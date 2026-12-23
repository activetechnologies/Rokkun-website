/* remote-teams · mobile · section "offer". Words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threeWaysToGrow}
          </h2>
          <p className="ld rv">{c.offer.addEngineersToYour}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01ExtendYour}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.problem.extendYourTeam}
            </span>
            <span className="fs">{c.offer.extend}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.paymentsSquadSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.yourTechLead}
                  </b>
                </div>
                <em className="">{c.offer.inHouse}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.yourBackEndEngineer}
                  </b>
                </div>
                <em className="">{c.offer.inHouse}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.seniorFullStackEngineer}
                  </b>
                </div>
                <em className="s">{c.offer.rokkun}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.aIEngineer}
                  </b>
                </div>
                <em className="s">{c.offer.rokkun}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.roadmapMovingSlowerThan}
            </h3>
            <p>{c.offer.seniorEngineersJoinYour}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.engineersMatchedToYour}
                  </li>
                  <li>{c.offer.inYourSlackJira}
                  </li>
                  <li>{c.offer.aICodingAgentsSet}
                  </li>
                  <li>{c.offer.specialistsForAFew}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.moreShippedEachSprint}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.noHiringDelay}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.yourProcessUnchanged}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.claudeCode}
              </i>
              <i>{c.offer.cursor}
              </i>
              <i>{c.offer.gitHub}
              </i>
              <i>{c.offer.linear}
              </i>
              <i>{c.offer.slack}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutAddingEngineers}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02ADedicated}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.problem.aDedicatedProductTeam}
            </span>
            <span className="fs">{c.offer.team}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.mobileAppTeamSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.mobileRoadmap}
                  </b>
                </div>
                <em className="n">{c.offer.teamOwns}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.releasesToBothStores}
                  </b>
                </div>
                <em className="n">{c.offer.teamOwns}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.testsAndOnCall}
                  </b>
                </div>
                <em className="n">{c.offer.teamOwns}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.demoToYourCTO}
                  </b>
                </div>
                <em className="n">{c.offer.weekly}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.aProductAreaNeeds}
            </h3>
            <p>{c.offer.aSelfManagedTeam}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.techLeadEngineersQA}
                  </li>
                  <li>{c.offer.ownsAProductArea}
                  </li>
                  <li>{c.offer.sprintDemosAndRelease}
                  </li>
                  <li>{c.offer.aIAgentsForTests}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.aStreamThatShips}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.oneAccountableLead}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.yourCoreTeamOn}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.react}
              </i>
              <i>{c.offer.nodeJs}
              </i>
              <i>{c.offer.python}
              </i>
              <i>{c.offer.flutter}
              </i>
              <i>{c.offer.aWS}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutADedicated}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03BuildOperate}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.problem.buildOperateTransfer}
            </span>
            <span className="fs">{c.offer.transfer}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.yourIndiaCentreSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.build}
                  </b>
                </div>
                <em className="n">{c.offer.done}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.operate}
                  </b>
                </div>
                <em className="s">{c.offer.now}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.transfer}
                  </b>
                </div>
                <em className="l">{c.offer.next}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.wantYourOwnTeam}
            </h3>
            <p>{c.offer.weBuildTheTeam}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.aDedicatedBayWith}
                  </li>
                  <li>{c.offer.hiringHRPayrollAnd}
                  </li>
                  <li>{c.offer.engineersAndLeadsTrained}
                  </li>
                  <li>{c.offer.aPlannedTransferOf}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.yourOwnCentreWithout}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.aTeamThatAlready}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.aTransferWithNo}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.bengaluru}
              </i>
              <i>{c.offer.iSO27001}
              </i>
              <i>{c.offer.yourToolsAndProcesses}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutYourOwn}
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
          <button className="cb" type="button" data-d="-1" aria-label={c.offer.previousPart}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 8H3M7 4L3 8l4 4" />
            </svg>
          </button>
          <button className="cb" type="button" data-d="1" aria-label={c.offer.nextPart}>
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
          <b>{c.offer.aIFirstEngineerLed}
          </b>{" "}{c.offer.everyEngineerWorksWith}
        </p>{" "}
        <div className="lr6 rv">
          <p className="nx6-k">{c.offer.needCustomersDeployedNot}
          </p>
          <a className="tl" href="/tech-startups/forward-deployment-engineering">
            <span>{c.offer.forwardDeploymentEngineering}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.offer.wantUsToOwn}
          </p>
          <a className="tl" href="/tech-startups/product-and-software-engineering">
            <span>{c.offer.productAndSoftwareEngineering}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
