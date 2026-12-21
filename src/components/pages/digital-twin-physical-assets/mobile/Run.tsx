/* digital-twin-physical-assets · mobile · section "run". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Run() {
  return (
    <section className="s gy" id="run" data-ch="How we work">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.run.howWeWork}
          </span>
          <h2 className="h2 kt">{c.run.oneMachineOneNumber}
          </h2>
          <p className="ld rv">{c.run.weAgreeTheOne}
          </p>
        </div>{" "}
        <ol className="hw rv" id="hw" aria-label={c.run.fourStepsToA}>
          <li className="hw-r on">
            <button type="button" className="hw-b" aria-expanded="true" aria-controls="hwd0">
              <small>{"01"}
              </small>
              <span>{c.run.choose}
                <em className="hw-st">{c.run.startHere}
                </em>
              </span>
            </button>
            <div className="hw-d" id="hwd0">
              <div>
                <p className="hw-x">{c.run.wePickTheMachine}
                </p>
                <div className="hw-p">
                  <div className="hw-art">
                    <div className="hw-ui" role="img" aria-label={c.run.sampleChoose}>
                      <p className="hw-k">{c.run.twinPlanSample}
                      </p>
                      <ul>
                        <li>{c.run.machine}
                          <em>{c.twin.airCompressor3}
                          </em>
                        </li>
                        <li>{c.run.return}
                          <em>{c.run.runLessPowerPer}
                          </em>
                        </li>
                        <li>{c.run.metric}
                          <em>{c.run.kWhPerUnitMade}
                          </em>
                        </li>
                        <li>{c.run.baseline}
                          <s>{c.run.recorded}
                          </s>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <ol className="hw-fl">
                    <li>
                      <b>{"01"}
                      </b>{c.run.pickTheMachineAnd}
                    </li>
                    <li>
                      <b>{"02"}
                      </b>{c.run.agreeTheOneNumber}
                    </li>
                    <li>
                      <b>{"03"}
                      </b>{c.run.recordThatNumberBefore}
                    </li>
                  </ol>
                  <p className="hw-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.aPlanForThe}
                  </p>
                </div>
              </div>
            </div>
          </li>
          <li className="hw-r">
            <button type="button" className="hw-b" aria-expanded="false" aria-controls="hwd1">
              <small>{"02"}
              </small>
              <span>{c.run.connect}
              </span>
            </button>
            <div className="hw-d" id="hwd1">
              <div>
                <p className="hw-x">{c.run.weConnectTheReadings}
                </p>
                <div className="hw-p">
                  <div className="hw-art">
                    <div className="hw-ui" role="img" aria-label={c.run.sampleConnect}>
                      <p className="hw-k">{c.run.machineFeedsSample}
                      </p>
                      <ul>
                        <li>{c.run.pLCOverOPCUA}
                          <s>{c.run.connected}
                          </s>
                        </li>
                        <li>{c.twin.vibrationSensor}
                          <s>{c.run.connected}
                          </s>
                        </li>
                        <li>{c.offer.energyMeter}
                          <s>{c.run.connected}
                          </s>
                        </li>
                        <li>{c.run.maintenanceHistory}
                          <s>{c.run.imported}
                          </s>
                        </li>
                      </ul>
                      <p className="hw-n">{c.run.readOnlyNothingIs}
                      </p>
                    </div>
                  </div>
                  <ol className="hw-fl">
                    <li>
                      <b>{"01"}
                      </b>{c.run.connectTheReadingsThe}
                    </li>
                    <li>
                      <b>{"02"}
                      </b>{c.run.linkEveryReadingTo}
                    </li>
                    <li>
                      <b>{"03"}
                      </b>{c.run.buildTheModelOf}
                    </li>
                  </ol>
                  <p className="hw-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.liveMachineDataAnd}
                  </p>
                </div>
              </div>
            </div>
          </li>
          <li className="hw-r">
            <button type="button" className="hw-b" aria-expanded="false" aria-controls="hwd2">
              <small>{"03"}
              </small>
              <span>{c.run.prove}
              </span>
            </button>
            <div className="hw-d" id="hwd2">
              <div>
                <p className="hw-x">{c.run.theTwinReplaysYour}
                </p>
                <div className="hw-p">
                  <div className="hw-art">
                    <div className="hw-ui" role="img" aria-label={c.run.sampleProve}>
                      <p className="hw-k">{c.run.accuracyCheckSample}
                      </p>
                      <ul>
                        <li>{c.run.pastMonthsReplayed}
                          <s>{c.hood.done}
                          </s>
                        </li>
                        <li>{c.run.comparedWithRealBreakdowns}
                          <s>{c.hood.done}
                          </s>
                        </li>
                        <li>{c.run.comparedWithOutputAnd}
                          <s>{c.hood.done}
                          </s>
                        </li>
                        <li>{c.run.accurateEnoughToTrust}
                          <s>{c.run.signedOff}
                          </s>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <ol className="hw-fl">
                    <li>
                      <b>{"01"}
                      </b>{c.run.replayPastMonthsThrough}
                    </li>
                    <li>
                      <b>{"02"}
                      </b>{c.run.compareItsWarningsWith}
                    </li>
                    <li>
                      <b>{"03"}
                      </b>{c.run.signOffWhenYour}
                    </li>
                  </ol>
                  <p className="hw-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.aReportShowingHow}
                  </p>
                </div>
              </div>
            </div>
          </li>
          <li className="hw-r">
            <button type="button" className="hw-b" aria-expanded="false" aria-controls="hwd3">
              <small>{"04"}
              </small>
              <span>{c.run.putToWork}
              </span>
            </button>
            <div className="hw-d" id="hwd3">
              <div>
                <p className="hw-x">{c.run.yourTeamUsesThe}
                </p>
                <div className="hw-p">
                  <div className="hw-art">
                    <div className="hw-ui" role="img" aria-label={c.run.samplePutToWork}>
                      <p className="hw-k">{c.run.energyAgentSample}
                      </p>
                      <p className="hw-t">{c.twin.lowerTheAirPressure}
                      </p>
                      <div className="hw-btn">
                        <span className="y">{c.twin.approve}
                        </span>
                        <span>{c.twin.notNow}
                        </span>
                      </div>
                      <p className="hw-n">{c.run.measuredAgainstTheBaseline}
                      </p>
                    </div>
                  </div>
                  <ol className="hw-fl">
                    <li>
                      <b>{"01"}
                      </b>{c.run.yourTeamUsesIt}
                    </li>
                    <li>
                      <b>{"02"}
                      </b>{c.run.aPersonApprovesEvery}
                    </li>
                    <li>
                      <b>{"03"}
                      </b>{c.run.resultsMeasuredAgainstThe}
                    </li>
                  </ol>
                  <p className="hw-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.theTwinInDaily}
                  </p>
                </div>
              </div>
            </div>
          </li>
        </ol>
        <p className="hw-nx rv">
          <b>{c.run.thenMakeMoreAnd}
          </b>{" "}{c.run.addMachinesProductsAnd}
        </p>
        <p className="hw-pn rv">{c.run.howLongEachStep}
        </p>{" "}
        <a className="tl" href="#contact">
          <span>{c.run.askAboutScopingA}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
        <p className="st4-n rv">{c.run.ideasOutsideTheScope}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
