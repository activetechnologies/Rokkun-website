/* digital-twin-physical-assets · desktop · section "run". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Run() {
  return (
    <section className="sec grey" id="run">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.run.howWeWork}
            </p>
            <h2 className="h2" data-rv="">{c.run.oneMachineOneNumber}
            </h2>
          </div>{" "}
          <p data-rv="">{c.run.weAgreeTheOne}
          </p>
        </div>{" "}
        <div data-rv="">
          <div className="hwd" id="hwd">
            <div className="hwd-c">
              <div className="hwd-p on" id="hwdp0" role="tabpanel" aria-labelledby="hwdt0">
                <div className="hwk-a">
                  <p className="hwk-k">{c.run.step01Of04}
                  </p>
                  <p className="hwk-t">{c.run.choose}
                  </p>
                  <p className="hwk-d">{c.run.wePickTheMachine}
                  </p>
                  <p className="hwk-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.aPlanForThe}
                  </p>
                </div>
                <div className="hwk-w">
                  <p className="hwd-lb">{c.run.whatHappens}
                  </p>
                  <ol className="hwd-fl">
                    <li>
                      <b>{"01"}
                      </b>
                      <span>{c.run.pickTheMachineAnd}
                      </span>
                    </li>
                    <li>
                      <b>{"02"}
                      </b>
                      <span>{c.run.agreeTheOneNumber}
                      </span>
                    </li>
                    <li>
                      <b>{"03"}
                      </b>
                      <span>{c.run.recordThatNumberBefore}
                      </span>
                    </li>
                  </ol>
                </div>
                <div className="hwd-ui" role="img" aria-label={c.run.sampleChoose}>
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
              <div className="hwd-p" id="hwdp1" role="tabpanel" aria-labelledby="hwdt1">
                <div className="hwk-a">
                  <p className="hwk-k">{c.run.step02Of04}
                  </p>
                  <p className="hwk-t">{c.run.connect}
                  </p>
                  <p className="hwk-d">{c.run.weConnectTheReadings}
                  </p>
                  <p className="hwk-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.liveMachineDataAnd}
                  </p>
                </div>
                <div className="hwk-w">
                  <p className="hwd-lb">{c.run.whatHappens}
                  </p>
                  <ol className="hwd-fl">
                    <li>
                      <b>{"01"}
                      </b>
                      <span>{c.run.connectTheReadingsThe}
                      </span>
                    </li>
                    <li>
                      <b>{"02"}
                      </b>
                      <span>{c.run.linkEveryReadingTo}
                      </span>
                    </li>
                    <li>
                      <b>{"03"}
                      </b>
                      <span>{c.run.buildTheModelOf}
                      </span>
                    </li>
                  </ol>
                </div>
                <div className="hwd-ui" role="img" aria-label={c.run.sampleConnect}>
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
              <div className="hwd-p" id="hwdp2" role="tabpanel" aria-labelledby="hwdt2">
                <div className="hwk-a">
                  <p className="hwk-k">{c.run.step03Of04}
                  </p>
                  <p className="hwk-t">{c.run.prove}
                  </p>
                  <p className="hwk-d">{c.run.theTwinReplaysYour}
                  </p>
                  <p className="hwk-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.aReportShowingHow}
                  </p>
                </div>
                <div className="hwk-w">
                  <p className="hwd-lb">{c.run.whatHappens}
                  </p>
                  <ol className="hwd-fl">
                    <li>
                      <b>{"01"}
                      </b>
                      <span>{c.run.replayPastMonthsThrough}
                      </span>
                    </li>
                    <li>
                      <b>{"02"}
                      </b>
                      <span>{c.run.compareItsWarningsWith}
                      </span>
                    </li>
                    <li>
                      <b>{"03"}
                      </b>
                      <span>{c.run.signOffWhenYour}
                      </span>
                    </li>
                  </ol>
                </div>
                <div className="hwd-ui" role="img" aria-label={c.run.sampleProve}>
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
              <div className="hwd-p" id="hwdp3" role="tabpanel" aria-labelledby="hwdt3">
                <div className="hwk-a">
                  <p className="hwk-k">{c.run.step04Of04}
                  </p>
                  <p className="hwk-t">{c.run.putToWork}
                  </p>
                  <p className="hwk-d">{c.run.yourTeamUsesThe}
                  </p>
                  <p className="hwk-o">
                    <span>{c.run.youOwn}
                    </span>{c.run.theTwinInDaily}
                  </p>
                </div>
                <div className="hwk-w">
                  <p className="hwd-lb">{c.run.whatHappens}
                  </p>
                  <ol className="hwd-fl">
                    <li>
                      <b>{"01"}
                      </b>
                      <span>{c.run.yourTeamUsesIt}
                      </span>
                    </li>
                    <li>
                      <b>{"02"}
                      </b>
                      <span>{c.run.aPersonApprovesEvery}
                      </span>
                    </li>
                    <li>
                      <b>{"03"}
                      </b>
                      <span>{c.run.resultsMeasuredAgainstThe}
                      </span>
                    </li>
                  </ol>
                </div>
                <div className="hwd-ui" role="img" aria-label={c.run.samplePutToWork}>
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
            </div>
            <div className="hwk-rw">
              <ol className="hwd-l" role="tablist" aria-label={c.run.fourStepsToA}>
                <li className="hwd-r on">
                  <button type="button" className="hwd-b" role="tab" id="hwdt0" aria-selected="true" aria-controls="hwdp0">
                    <small>{"01"}
                      <em className="hwd-st">{c.run.startHere}
                      </em>
                    </small>
                    <span className="hwd-tt">{c.run.choose}
                    </span>
                    <span className="hwd-sb">{c.run.oneMachineOneNumber2}
                    </span>
                  </button>
                  <i className="hwk-tm" aria-hidden="true" />
                </li>
                <li className="hwd-r">
                  <button type="button" className="hwd-b" role="tab" id="hwdt1" aria-selected="false" aria-controls="hwdp1">
                    <small>{"02"}
                    </small>
                    <span className="hwd-tt">{c.run.connect}
                    </span>
                    <span className="hwd-sb">{c.run.readOnlyAccess}
                    </span>
                  </button>
                  <i className="hwk-tm" aria-hidden="true" />
                </li>
                <li className="hwd-r">
                  <button type="button" className="hwd-b" role="tab" id="hwdt2" aria-selected="false" aria-controls="hwdp2">
                    <small>{"03"}
                    </small>
                    <span className="hwd-tt">{c.run.prove}
                    </span>
                    <span className="hwd-sb">{c.run.onYourOwnPast}
                    </span>
                  </button>
                  <i className="hwk-tm" aria-hidden="true" />
                </li>
                <li className="hwd-r">
                  <button type="button" className="hwd-b" role="tab" id="hwdt3" aria-selected="false" aria-controls="hwdp3">
                    <small>{"04"}
                    </small>
                    <span className="hwd-tt">{c.run.putToWork}
                    </span>
                    <span className="hwd-sb">{c.run.aPersonApprovesActions}
                    </span>
                  </button>
                  <i className="hwk-tm" aria-hidden="true" />
                </li>
              </ol>
            </div>
            <div className="hwk-ft">
              <p className="hwd-nx">
                <b>{c.run.thenMakeMoreAnd}
                </b>{" "}{c.run.addMachinesProductsAnd}
              </p>
              <div className="hwk-pz">
                <span className="hwk-ct">
                  <b>{"1"}
                  </b>{" "}{c.run.of4}
                </span>
                <button type="button" className="hwk-pv" aria-label={c.run.previousStep}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M13 8H3M7 4L3 8l4 4" />
                  </svg>
                </button>
                <button type="button" className="hwk-pp" aria-label={c.run.pause}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path className="pz" d="M6 4v8M10 4v8" />
                    <path className="pl" d="M5 3.5v9l7.5-4.5z" />
                  </svg>
                </button>
                <button type="button" className="hwk-nx" aria-label={c.run.nextStep}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <p className="hwd-pn">{c.run.howLongEachStep}
          </p>
        </div>{" "}
        <div className="qfoot" data-rv="">
          <a href="#contact" className="lk">
            <span>{c.run.askAboutScopingA}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <p>{c.run.ideasOutsideTheScope}
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
