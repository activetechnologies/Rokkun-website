/* modernise-existing-systems · mobile · section "run". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Run() {
  return (
    <section className="s wh" id="run" data-ch="How we work">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.run.howWeWork}
          </span>
          <h2 className="h2 kt">{c.run.fourStepsTheBusiness}
          </h2>
          <p className="ld rv">{c.run.weUseThe}{" "}
            <a className="rk-il" href="https://martinfowler.com/bliki/StranglerFigApplication.html" target="_blank" rel="noopener">{c.run.stranglerFig}{" "}
              <span className="nwr8">{c.run.pattern}
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 2.5h5.5V8M9.5 2.5 3 9" />
                </svg>
              </span>
            </a>{c.run.theNewSystemGrows}
          </p>
        </div>{" "}
        <ol className="hw rv" id="hw" aria-label={c.run.fourStepsToA}>
          <li className="hw-r on">
            <button type="button" className="hw-b" aria-expanded="true" aria-controls="hwd0">
              <small>{"01"}
              </small>
              <span>{c.run.understand}
                <em className="hw-st">{c.run.startHere}
                </em>
              </span>
            </button>
            <div className="hw-d" id="hwd0">
              <div>
                <p className="hw-x">{c.run.weMapTheSystem}
                </p>
                <div className="hw-p">
                  <div className="hw-art">
                    <div className="hw-ui" role="img" aria-label={c.run.sampleUnderstand}>
                      <p className="hw-k">{c.offer.modernisationMapSample}
                      </p>
                      <ul>
                        <li>{c.run.modulesAndIntegrations}
                          <s>{c.run.mapped}
                          </s>
                        </li>
                        <li>{c.run.whatTheSystemDoes}
                          <s>{c.run.inTests}
                          </s>
                        </li>
                        <li>{c.run.reportsPeopleRelyOn}
                          <s>{c.run.listed}
                          </s>
                        </li>
                        <li>{c.run.whereTeamsLoseTime}
                          <s>{c.run.recorded}
                          </s>
                        </li>
                      </ul>
                      <p className="hw-n">{c.run.readOnlyTheOld}
                      </p>
                    </div>
                  </div>
                  <ol className="hw-fl">
                    <li>
                      <b>{"01"}
                      </b>{c.run.mapEveryModuleIntegration}
                    </li>
                    <li>
                      <b>{"02"}
                      </b>{c.run.captureWhatTheSystem}
                    </li>
                    <li>
                      <b>{"03"}
                      </b>{c.run.watchHowYourTeams}
                    </li>
                  </ol>
                  <p className="hw-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.theModernisationMapAnd}
                  </p>
                </div>
              </div>
            </div>
          </li>
          <li className="hw-r">
            <button type="button" className="hw-b" aria-expanded="false" aria-controls="hwd1">
              <small>{"02"}
              </small>
              <span>{c.run.plan}
              </span>
            </button>
            <div className="hw-d" id="hwd1">
              <div>
                <p className="hw-x">{c.run.weChooseTheOption}
                </p>
                <div className="hw-p">
                  <div className="hw-art">
                    <div className="hw-ui" role="img" aria-label={c.run.samplePlan}>
                      <p className="hw-k">{c.run.stagedPlanSample}
                      </p>
                      <ul>
                        <li>{c.offer.orders}
                          <em>{c.run.refactorSlice1}
                          </em>
                        </li>
                        <li>{c.offer.billing}
                          <em>{c.run.rebuildSlice2}
                          </em>
                        </li>
                        <li>{c.offer.customers}
                          <em>{c.run.retainWrapped}
                          </em>
                        </li>
                        <li>{c.run.oldReports}
                          <em>{c.ready.retire}
                          </em>
                        </li>
                      </ul>
                      <p className="hw-n">{c.run.everySliceHasA}
                      </p>
                    </div>
                  </div>
                  <ol className="hw-fl">
                    <li>
                      <b>{"01"}
                      </b>{c.run.chooseAnOptionFor}
                    </li>
                    <li>
                      <b>{"02"}
                      </b>{c.run.setTheOrderOf}
                    </li>
                    <li>
                      <b>{"03"}
                      </b>{c.run.designTheNewScreens}
                    </li>
                  </ol>
                  <p className="hw-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.aStagedPlanWith}
                  </p>
                </div>
              </div>
            </div>
          </li>
          <li className="hw-r">
            <button type="button" className="hw-b" aria-expanded="false" aria-controls="hwd2">
              <small>{"03"}
              </small>
              <span>{c.run.moderniseSliceBySlice}
              </span>
            </button>
            <div className="hw-d" id="hwd2">
              <div>
                <p className="hw-x">{c.run.oldAndNewRun}
                </p>
                <div className="hw-p">
                  <div className="hw-art">
                    <div className="hw-ui" role="img" aria-label={c.run.sampleModerniseSliceBy}>
                      <p className="hw-k">{c.run.sideBySideRun}
                      </p>
                      <ul>
                        <li>{c.run.ordersOldAgainstNew}
                          <s>{c.offer.match}
                          </s>
                        </li>
                        <li>{c.run.billingOldAgainstNew}
                          <s>{c.offer.match}
                          </s>
                        </li>
                        <li>{c.run.ordersTeam}
                          <s>{c.run.movedAcross}
                          </s>
                        </li>
                        <li>{c.run.everyoneElse}
                          <s>{c.run.onTheOldSystem}
                          </s>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <ol className="hw-fl">
                    <li>
                      <b>{"01"}
                      </b>{c.run.oldAndNewRun2}
                    </li>
                    <li>
                      <b>{"02"}
                      </b>{c.run.eachSliceMustMatch}
                    </li>
                    <li>
                      <b>{"03"}
                      </b>{c.run.thenUsersMoveAcross}
                    </li>
                  </ol>
                  <p className="hw-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.workingReleasesAndThe}
                  </p>
                </div>
              </div>
            </div>
          </li>
          <li className="hw-r">
            <button type="button" className="hw-b" aria-expanded="false" aria-controls="hwd3">
              <small>{"04"}
              </small>
              <span>{c.run.cutOverAndRetire}
              </span>
            </button>
            <div className="hw-d" id="hwd3">
              <div>
                <p className="hw-x">{c.run.usersMoveInGroups}
                </p>
                <div className="hw-p">
                  <div className="hw-art">
                    <div className="hw-ui" role="img" aria-label={c.run.sampleCutOverAnd}>
                      <p className="hw-k">{c.run.cutoverSample}
                      </p>
                      <p className="hw-t">{c.run.moveTheBillingTeam}
                      </p>
                      <div className="hw-btn">
                        <span className="y">{c.top.approve}
                        </span>
                        <span>{c.run.notNow}
                        </span>
                      </div>
                      <p className="hw-n">{c.run.wayBackTestedIn}
                      </p>
                    </div>
                  </div>
                  <ol className="hw-fl">
                    <li>
                      <b>{"01"}
                      </b>{c.run.usersMoveInGroups2}
                    </li>
                    <li>
                      <b>{"02"}
                      </b>{c.run.dataIsReconciledBefore}
                    </li>
                    <li>
                      <b>{"03"}
                      </b>{c.run.theOldSystemIs}
                    </li>
                  </ol>
                  <p className="hw-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.allCodeAndIP}
                  </p>
                </div>
              </div>
            </div>
          </li>
        </ol>{" "}
        <p className="hw-pn rv">{c.run.cutoverIsPlannedTo}
        </p>{" "}
        <a className="tl" href="#contact">
          <span>{c.run.askAboutAModernisation}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
      </div>{" "}
    </section>
  );
}
