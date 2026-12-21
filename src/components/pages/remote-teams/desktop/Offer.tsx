/* remote-teams · desktop · section "offer". Words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec sky" id="offer">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.offer.whatWeDo}
            </p>
            <h2 className="h2" data-rv="">{c.offer.threeWaysToGrow}
            </h2>
          </div>{" "}
          <p data-rv="">{c.offer.addEngineersToYour}
          </p>
        </div>{" "}
        <div className="bento" id="bento">{" "}
          <article className="bt" data-k="0" id="offer-1">{" "}
            <div className="bt-top">
              <span className="num">{"01"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.problem.extendYourTeam}
            </h3>
            <p className="q">{c.offer.roadmapMovingSlowerThan}
            </p>{" "}
            <div className="bt-ui ae1 rvz" role="img" aria-label={c.offer.illustrationASampleSquad}>
              <p className="dv-h">
                <span>{c.offer.paymentsSquadSample}
                </span>
                <b data-a="Day 1" data-b="Day 5">{c.offer.day1}
                </b>
              </p>
              <ul className="ae1-l">
                <li className="rv-y">
                  <i className="rv-av" aria-hidden="true">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="5.6" r="2.6" />
                      <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                    </svg>
                  </i>
                  <span>{c.offer.yourTechLead}
                  </span>
                  <b className="l">{c.offer.inHouse}
                  </b>
                </li>
                <li className="rv-y">
                  <i className="rv-av" aria-hidden="true">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="5.6" r="2.6" />
                      <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                    </svg>
                  </i>
                  <span>{c.offer.yourBackEndEngineer}
                  </span>
                  <b className="l">{c.offer.inHouse}
                  </b>
                </li>
                <li className="rv-r">
                  <i className="rv-av" aria-hidden="true">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="5.6" r="2.6" />
                      <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                    </svg>
                  </i>
                  <span>{c.offer.seniorFullStackEngineer}
                  </span>
                  <b className="s">{c.offer.rokkun}
                  </b>
                </li>
                <li className="rv-r">
                  <i className="rv-av" aria-hidden="true">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="5.6" r="2.6" />
                      <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                    </svg>
                  </i>
                  <span>{c.offer.aIEngineer}
                  </span>
                  <b className="s">{c.offer.rokkun}
                  </b>
                </li>
              </ul>
              <p className="rv-ft">{c.offer.oneStandupOneBacklog}
              </p>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.claudeCodeCursorGitHub}
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"01"}
                  </span>{c.problem.extendYourTeam}
                </p>
                <ul>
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
            </div>{" "}
          </article>
          <article className="bt" data-k="1" id="offer-2">{" "}
            <div className="bt-top">
              <span className="num">{"02"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.problem.aDedicatedProductTeam}
            </h3>
            <p className="q">{c.offer.aProductAreaNeeds}
            </p>{" "}
            <div className="bt-ui ae3 rvz" role="img" aria-label={c.offer.illustrationASampleProduct}>
              <p className="dv-h">
                <span>{c.offer.mobileAppTeamSample}
                </span>
                <b data-a="Sprint 1" data-b="Sprint 6">{c.offer.sprint1}
                </b>
              </p>
              <ul className="ae3-l">
                <li>
                  <span>{c.offer.mobileRoadmap}
                  </span>
                  <b data-a="With you" data-b="Team owns">{c.offer.withYou}
                  </b>
                </li>
                <li>
                  <span>{c.offer.releasesToBothStores}
                  </span>
                  <b data-a="With you" data-b="Team owns">{c.offer.withYou}
                  </b>
                </li>
                <li>
                  <span>{c.offer.testsAndOnCall}
                  </span>
                  <b data-a="With you" data-b="Team owns">{c.offer.withYou}
                  </b>
                </li>
                <li>
                  <span>{c.offer.demoToYourCTO}
                  </span>
                  <b data-a="Weekly" data-b="Weekly">{c.offer.weekly}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.reactNodeJsPython}
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"02"}
                  </span>{c.problem.aDedicatedProductTeam}
                </p>
                <ul>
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
            </div>{" "}
          </article>
          <article className="bt" data-k="2" id="offer-3">{" "}
            <div className="bt-top">
              <span className="num">{"03"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.problem.buildOperateTransfer}
            </h3>
            <p className="q">{c.offer.wantYourOwnTeam}
            </p>{" "}
            <div className="bt-ui ae1 rvz" role="img" aria-label={c.offer.illustrationASampleCentre}>
              <p className="dv-h">
                <span>{c.offer.yourIndiaCentreSample}
                </span>
                <b data-a="Build" data-b="Transfer">{c.offer.build}
                </b>
              </p>
              <ul className="ae1-l rv-bot">
                <li>
                  <span>
                    <em className="rv-st">{c.offer.build}
                    </em>{c.offer.teamHiredIntoA}
                  </span>
                  <b className="n">{c.offer.done}
                  </b>
                </li>
                <li>
                  <span>
                    <em className="rv-st">{c.offer.operate}
                    </em>{c.offer.weRunHiringPayroll}
                  </span>
                  <b className="s">{c.offer.now}
                  </b>
                </li>
                <li>
                  <span>
                    <em className="rv-st">{c.offer.transfer}
                    </em>{c.offer.peopleAndProcessesMove}
                  </span>
                  <b className="l">{c.offer.next}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.bengaluruISO27001Your}
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"03"}
                  </span>{c.problem.buildOperateTransfer}
                </p>
                <ul>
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
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">
          <p className="bs-vn">
            <b>{c.offer.aIFirstEngineerLed}
            </b>{" "}{c.offer.everyEngineerWorksWith}
          </p>
          <p className="bs-l">
            <span>{c.offer.needCustomersDeployedNot}
            </span>
            <a href="/tech-startups/forward-deployment-engineering" className="lk">
              <span>{c.offer.forwardDeploymentEngineering}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
          <p className="bs-l">
            <span>{c.offer.wantUsToOwn}
            </span>
            <a href="/tech-startups/product-and-software-engineering" className="lk">
              <span>{c.offer.productAndSoftwareEngineering}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
