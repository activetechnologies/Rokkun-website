/* digital-twin-physical-assets · desktop · section "uses". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Uses() {
  return (
    <section className="sec" id="uses">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.uses.whereItPaysBack}
            </p>
            <h2 className="h2" data-rv="">{c.uses.startWhereYourPlant}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.uses.pickWhatYouWant}
          </p>
        </div>{" "}
        <div className="pbd" id="pbd" data-rv="">{" "}
          <div className="pbd-lc">
            <p className="pbd-l">{c.uses.whatDoYouWant}
            </p>
            <ol className="pbd-gs" aria-label={c.uses.whatDoYouWant}>
              <li>
                <button type="button" className="pbd-gb on" data-g="0" aria-pressed="true" aria-controls="pbd-gp-0">
                  <small>{"01"}
                  </small>
                  <b>{c.uses.toCutScrapAnd}
                  </b>
                  <span className="pbd-gl">{c.uses.catchDriftWhileThe}
                  </span>
                  <span className="pbd-gm">{c.uses.weldingCellsFurnacesEnd}
                  </span>
                </button>
              </li>
              <li>
                <button type="button" className="pbd-gb" data-g="1" aria-pressed="false" aria-controls="pbd-gp-1">
                  <small>{"02"}
                  </small>
                  <b>{c.uses.toWinBackLost}
                  </b>
                  <span className="pbd-gl">{c.uses.findTheMinutesLost}
                  </span>
                  <span className="pbd-gm">{c.uses.pressesCNCMachinesInjection}
                  </span>
                </button>
              </li>
              <li>
                <button type="button" className="pbd-gb" data-g="2" aria-pressed="false" aria-controls="pbd-gp-2">
                  <small>{"03"}
                  </small>
                  <b>{c.uses.toCutPowerAnd}
                  </b>
                  <span className="pbd-gl">{c.uses.seeWherePowerAnd}
                  </span>
                  <span className="pbd-gm">{c.uses.airCompressorsBoilersAnd}
                  </span>
                </button>
              </li>
            </ol>
          </div>{" "}
          <div className="pbd-pn">
            <div className="pbd-gp" id="pbd-gp-0">
              <div className="pbd-st">
                <div className="pbd-tb" role="tablist" aria-label={c.uses.exampleMachinesToCut} style={{ "--n": "4" }}>
                  <button type="button" role="tab" className="pbd-t" id="pbd-t-weld" aria-controls="pbd-p-weld" aria-selected="true" tabIndex={0}>
                    <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                      <path d="M8 36h14M15 36V26l10-8 8 6" />
                      <circle cx="15" cy="26" r="3" className="k" />
                      <circle cx="25" cy="18" r="3" />
                      <path d="M33 24l3 5M36 31l-2 1M4 38h38" />
                    </svg>
                    <span>{c.uses.weldingCells}
                    </span>
                  </button>
                  <button type="button" role="tab" className="pbd-t" id="pbd-t-furn" aria-controls="pbd-p-furn" aria-selected="false" tabIndex={-1}>
                    <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                      <rect x="14" y="6" width="18" height="30" rx="9" className="k" />
                      <path d="M23 30c-3-3-2-6 0-8 2 2 3 5 0 8z" />
                      <path d="M32 12h6v6M4 38h38" />
                    </svg>
                    <span>{c.uses.furnaces}
                    </span>
                  </button>
                  <button type="button" role="tab" className="pbd-t" id="pbd-t-test" aria-controls="pbd-p-test" aria-selected="false" tabIndex={-1}>
                    <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                      <rect x="8" y="12" width="30" height="22" rx="2" />
                      <circle cx="23" cy="23" r="7" className="k" />
                      <path d="M23 23l4-3M4 38h38" />
                    </svg>
                    <span>{c.uses.endOfLineTesting}
                    </span>
                  </button>
                  <button type="button" role="tab" className="pbd-t" id="pbd-t-wire" aria-controls="pbd-p-wire" aria-selected="false" tabIndex={-1}>
                    <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                      <circle cx="12" cy="24" r="8" className="k" />
                      <circle cx="12" cy="24" r="2" />
                      <path d="M20 24h10" />
                      <rect x="30" y="18" width="10" height="12" rx="1" />
                      <path d="M4 38h38" />
                    </svg>
                    <span>{c.uses.wireAndCableLines}
                    </span>
                  </button>
                </div>
                <div className="pbd-ds">
                  <div className="pbd-d" role="tabpanel" id="pbd-p-weld" aria-labelledby="pbd-t-weld">
                    <div className="pbd-dh">
                      <span className="pbd-it">
                        <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                          <path d="M8 36h14M15 36V26l10-8 8 6" />
                          <circle cx="15" cy="26" r="3" className="k" />
                          <circle cx="25" cy="18" r="3" />
                          <path d="M33 24l3 5M36 31l-2 1M4 38h38" />
                        </svg>
                      </span>
                      <div>
                        <p className="pbd-dn">{c.uses.robotWeldingCells}
                        </p>
                        <p className="pbd-q">{c.uses.whichWeldsAreDrifting}
                        </p>
                      </div>
                    </div>
                    <div className="pbd-g">
                      <div>
                        <p className="pbd-l">{c.uses.whatUsuallyGoesWrong}
                        </p>
                        <p className="pbd-p">{c.uses.aWornTipOr}
                        </p>
                      </div>
                      <div>
                        <p className="pbd-l">{c.uses.whatTheTwinWatches}
                        </p>
                        <ul className="pbd-s">
                          <li>{c.uses.current}
                          </li>
                          <li>{c.uses.voltage}
                          </li>
                          <li>{c.uses.wireFeed}
                          </li>
                          <li>{c.twin.gasFlow}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="pbd-l">{c.uses.howItPaysBack}
                    </p>
                    <ul className="pbd-r">
                      <li>
                        <span className="pbd-rn">{"01"}
                        </span>
                        <b>{c.value.run}
                        </b>
                        <small>{c.uses.saveFirst}
                        </small>
                        <p>{c.uses.weldDriftCaughtBefore}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"02"}
                        </span>
                        <b>{c.value.grow}
                        </b>
                        <small>{c.uses.makeMore}
                        </small>
                        <p>{c.uses.settingsForANew}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"03"}
                        </span>
                        <b>{c.value.transform}
                        </b>
                        <small>{c.uses.earnDifferently}
                        </small>
                        <p>{c.uses.weldDataForEvery}
                        </p>
                      </li>
                    </ul>
                    <div className="pbd-f">
                      <p>
                        <span>{c.uses.youMeasure}
                        </span>{c.uses.weldRejectsReworkHours}
                      </p>
                      <a href="/contact" className="lk">
                        <span>{c.uses.discussATwinFor}
                        </span>{" "}
                        <b aria-hidden="true">{"→"}
                        </b>
                      </a>
                    </div>
                  </div>
                  <div className="pbd-d" role="tabpanel" id="pbd-p-furn" aria-labelledby="pbd-t-furn" hidden>
                    <div className="pbd-dh">
                      <span className="pbd-it">
                        <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                          <rect x="14" y="6" width="18" height="30" rx="9" className="k" />
                          <path d="M23 30c-3-3-2-6 0-8 2 2 3 5 0 8z" />
                          <path d="M32 12h6v6M4 38h38" />
                        </svg>
                      </span>
                      <div>
                        <p className="pbd-dn">{c.uses.brazingAndHeatTreatment}
                        </p>
                        <p className="pbd-q">{c.uses.isEveryBatchGetting}
                        </p>
                      </div>
                    </div>
                    <div className="pbd-g">
                      <div>
                        <p className="pbd-l">{c.uses.whatUsuallyGoesWrong}
                        </p>
                        <p className="pbd-p">{c.uses.aZoneDriftsA}
                        </p>
                      </div>
                      <div>
                        <p className="pbd-l">{c.uses.whatTheTwinWatches}
                        </p>
                        <ul className="pbd-s">
                          <li>{c.uses.zoneTemperatures}
                          </li>
                          <li>{c.uses.beltSpeed}
                          </li>
                          <li>{c.uses.gasOrPowerUse}
                          </li>
                          <li>{c.uses.dewPoint}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="pbd-l">{c.uses.howItPaysBack}
                    </p>
                    <ul className="pbd-r">
                      <li>
                        <span className="pbd-rn">{"01"}
                        </span>
                        <b>{c.value.run}
                        </b>
                        <small>{c.uses.saveFirst}
                        </small>
                        <p>{c.uses.zoneAndBurnerDrift}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"02"}
                        </span>
                        <b>{c.value.grow}
                        </b>
                        <small>{c.uses.makeMore}
                        </small>
                        <p>{c.uses.heatProfilesTunedFor}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"03"}
                        </span>
                        <b>{c.value.transform}
                        </b>
                        <small>{c.uses.earnDifferently}
                        </small>
                        <p>{c.uses.aHeatRecordFor}
                        </p>
                      </li>
                    </ul>
                    <div className="pbd-f">
                      <p>
                        <span>{c.uses.youMeasure}
                        </span>{c.uses.rejectsEnergyPerUnit}
                      </p>
                      <a href="/contact" className="lk">
                        <span>{c.uses.discussATwinFor}
                        </span>{" "}
                        <b aria-hidden="true">{"→"}
                        </b>
                      </a>
                    </div>
                  </div>
                  <div className="pbd-d" role="tabpanel" id="pbd-p-test" aria-labelledby="pbd-t-test" hidden>
                    <div className="pbd-dh">
                      <span className="pbd-it">
                        <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                          <rect x="8" y="12" width="30" height="22" rx="2" />
                          <circle cx="23" cy="23" r="7" className="k" />
                          <path d="M23 23l4-3M4 38h38" />
                        </svg>
                      </span>
                      <div>
                        <p className="pbd-dn">{c.uses.leakAndEndOf}
                        </p>
                        <p className="pbd-q">{c.uses.whyAreMoreUnits}
                        </p>
                      </div>
                    </div>
                    <div className="pbd-g">
                      <div>
                        <p className="pbd-l">{c.uses.whatUsuallyGoesWrong}
                        </p>
                        <p className="pbd-p">{c.uses.failuresPileUpAt}
                        </p>
                      </div>
                      <div>
                        <p className="pbd-l">{c.uses.whatTheTwinWatches}
                        </p>
                        <ul className="pbd-s">
                          <li>{c.uses.testPressure}
                          </li>
                          <li>{c.uses.leakRate}
                          </li>
                          <li>{c.twin.cycleTime}
                          </li>
                          <li>{c.uses.failureCodes}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="pbd-l">{c.uses.howItPaysBack}
                    </p>
                    <ul className="pbd-r">
                      <li>
                        <span className="pbd-rn">{"01"}
                        </span>
                        <b>{c.value.run}
                        </b>
                        <small>{c.uses.saveFirst}
                        </small>
                        <p>{c.uses.risingFailuresTracedBack}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"02"}
                        </span>
                        <b>{c.value.grow}
                        </b>
                        <small>{c.uses.makeMore}
                        </small>
                        <p>{c.uses.testCyclesShortenedWhere}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"03"}
                        </span>
                        <b>{c.value.transform}
                        </b>
                        <small>{c.uses.earnDifferently}
                        </small>
                        <p>{c.uses.everyUnitsTestResult}
                        </p>
                      </li>
                    </ul>
                    <div className="pbd-f">
                      <p>
                        <span>{c.uses.youMeasure}
                        </span>{c.uses.firstPassYield}
                      </p>
                      <a href="/contact" className="lk">
                        <span>{c.uses.discussATwinFor}
                        </span>{" "}
                        <b aria-hidden="true">{"→"}
                        </b>
                      </a>
                    </div>
                  </div>
                  <div className="pbd-d" role="tabpanel" id="pbd-p-wire" aria-labelledby="pbd-t-wire" hidden>
                    <div className="pbd-dh">
                      <span className="pbd-it">
                        <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                          <circle cx="12" cy="24" r="8" className="k" />
                          <circle cx="12" cy="24" r="2" />
                          <path d="M20 24h10" />
                          <rect x="30" y="18" width="10" height="12" rx="1" />
                          <path d="M4 38h38" />
                        </svg>
                      </span>
                      <div>
                        <p className="pbd-dn">{c.uses.wireDrawingAndCable}
                        </p>
                        <p className="pbd-q">{c.uses.isTheLineHolding}
                        </p>
                      </div>
                    </div>
                    <div className="pbd-g">
                      <div>
                        <p className="pbd-l">{c.uses.whatUsuallyGoesWrong}
                        </p>
                        <p className="pbd-p">{c.uses.sizeDriftsSlowlyAnd}
                        </p>
                      </div>
                      <div>
                        <p className="pbd-l">{c.uses.whatTheTwinWatches}
                        </p>
                        <ul className="pbd-s">
                          <li>{c.twin.lineSpeed}
                          </li>
                          <li>{c.uses.diameter}
                          </li>
                          <li>{c.uses.meltTemperature}
                          </li>
                          <li>{c.uses.motorLoad}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="pbd-l">{c.uses.howItPaysBack}
                    </p>
                    <ul className="pbd-r">
                      <li>
                        <span className="pbd-rn">{"01"}
                        </span>
                        <b>{c.value.run}
                        </b>
                        <small>{c.uses.saveFirst}
                        </small>
                        <p>{c.uses.dieWearAndTemperature}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"02"}
                        </span>
                        <b>{c.value.grow}
                        </b>
                        <small>{c.uses.makeMore}
                        </small>
                        <p>{c.uses.lineSpeedRaisedWhere}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"03"}
                        </span>
                        <b>{c.value.transform}
                        </b>
                        <small>{c.uses.earnDifferently}
                        </small>
                        <p>{c.uses.testDataForEvery}
                        </p>
                      </li>
                    </ul>
                    <div className="pbd-f">
                      <p>
                        <span>{c.uses.youMeasure}
                        </span>{c.uses.scrapMetresLineSpeed}
                      </p>
                      <a href="/contact" className="lk">
                        <span>{c.uses.discussATwinFor}
                        </span>{" "}
                        <b aria-hidden="true">{"→"}
                        </b>
                      </a>
                    </div>
                  </div>
                </div>
                <p className="pbd-more">
                  <span>{c.uses.notOnTheList}
                  </span>
                  <a href="/contact" className="lk">
                    <span>{c.uses.andAnyOtherMachine}
                    </span>{" "}
                    <b aria-hidden="true">{"→"}
                    </b>
                  </a>
                </p>
              </div>
            </div>
            <div className="pbd-gp" id="pbd-gp-1" hidden>
              <div className="pbd-st">
                <div className="pbd-tb" role="tablist" aria-label={c.uses.exampleMachinesToWin} style={{ "--n": "3" }}>
                  <button type="button" role="tab" className="pbd-t" id="pbd-t-press" aria-controls="pbd-p-press" aria-selected="true" tabIndex={0}>
                    <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                      <rect x="10" y="6" width="26" height="6" rx="1" />
                      <path d="M14 12v20M32 12v20" />
                      <rect x="17" y="14" width="12" height="7" rx="1" className="k" />
                      <path d="M12 32h22M4 38h38" />
                    </svg>
                    <span>{c.uses.presses}
                    </span>
                  </button>
                  <button type="button" role="tab" className="pbd-t" id="pbd-t-cnc" aria-controls="pbd-p-cnc" aria-selected="false" tabIndex={-1}>
                    <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                      <rect x="7" y="8" width="32" height="26" rx="2" />
                      <path d="M23 8v10" />
                      <rect x="19" y="18" width="8" height="5" rx="1" className="k" />
                      <path d="M12 30h22M4 38h38" />
                    </svg>
                    <span>{c.uses.cNCMachines}
                    </span>
                  </button>
                  <button type="button" role="tab" className="pbd-t" id="pbd-t-mould" aria-controls="pbd-p-mould" aria-selected="false" tabIndex={-1}>
                    <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                      <path d="M8 6v30M38 6v30M8 10h30M8 32h30" />
                      <rect x="15" y="14" width="16" height="7" rx="1" className="k" />
                      <rect x="15" y="23" width="16" height="6" rx="1" />
                      <path d="M4 38h38" />
                    </svg>
                    <span>{c.uses.injectionMoulding}
                    </span>
                  </button>
                </div>
                <div className="pbd-ds">
                  <div className="pbd-d" role="tabpanel" id="pbd-p-press" aria-labelledby="pbd-t-press">
                    <div className="pbd-dh">
                      <span className="pbd-it">
                        <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                          <rect x="10" y="6" width="26" height="6" rx="1" />
                          <path d="M14 12v20M32 12v20" />
                          <rect x="17" y="14" width="12" height="7" rx="1" className="k" />
                          <path d="M12 32h22M4 38h38" />
                        </svg>
                      </span>
                      <div>
                        <p className="pbd-dn">{c.uses.pressesAndPressLines}
                        </p>
                        <p className="pbd-q">{c.uses.whenWillThePress}
                        </p>
                      </div>
                    </div>
                    <div className="pbd-g">
                      <div>
                        <p className="pbd-l">{c.uses.whatUsuallyGoesWrong}
                        </p>
                        <p className="pbd-p">{c.uses.aCrackedDieOr}
                        </p>
                      </div>
                      <div>
                        <p className="pbd-l">{c.uses.whatTheTwinWatches}
                        </p>
                        <ul className="pbd-s">
                          <li>{c.uses.tonnage}
                          </li>
                          <li>{c.uses.strokeCount}
                          </li>
                          <li>{c.uses.dieTemperature}
                          </li>
                          <li>{c.hood.vibration}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="pbd-l">{c.uses.howItPaysBack}
                    </p>
                    <ul className="pbd-r">
                      <li>
                        <span className="pbd-rn">{"01"}
                        </span>
                        <b>{c.value.run}
                        </b>
                        <small>{c.uses.saveFirst}
                        </small>
                        <p>{c.uses.dieAndPressWear}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"02"}
                        </span>
                        <b>{c.value.grow}
                        </b>
                        <small>{c.uses.makeMore}
                        </small>
                        <p>{c.uses.changeoversPlannedAndTried}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"03"}
                        </span>
                        <b>{c.value.transform}
                        </b>
                        <small>{c.uses.earnDifferently}
                        </small>
                        <p>{c.uses.dieLifeTrackedPer}
                        </p>
                      </li>
                    </ul>
                    <div className="pbd-f">
                      <p>
                        <span>{c.uses.youMeasure}
                        </span>{c.uses.breakdownsChangeoverTime}
                      </p>
                      <a href="/contact" className="lk">
                        <span>{c.uses.discussATwinFor}
                        </span>{" "}
                        <b aria-hidden="true">{"→"}
                        </b>
                      </a>
                    </div>
                  </div>
                  <div className="pbd-d" role="tabpanel" id="pbd-p-cnc" aria-labelledby="pbd-t-cnc" hidden>
                    <div className="pbd-dh">
                      <span className="pbd-it">
                        <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                          <rect x="7" y="8" width="32" height="26" rx="2" />
                          <path d="M23 8v10" />
                          <rect x="19" y="18" width="8" height="5" rx="1" className="k" />
                          <path d="M12 30h22M4 38h38" />
                        </svg>
                      </span>
                      <div>
                        <p className="pbd-dn">{c.uses.cNCMachinesAndSpindles}
                        </p>
                        <p className="pbd-q">{c.uses.whenShouldTheSpindle}
                        </p>
                      </div>
                    </div>
                    <div className="pbd-g">
                      <div>
                        <p className="pbd-l">{c.uses.whatUsuallyGoesWrong}
                        </p>
                        <p className="pbd-p">{c.uses.aWornSpindleOr}
                        </p>
                      </div>
                      <div>
                        <p className="pbd-l">{c.uses.whatTheTwinWatches}
                        </p>
                        <ul className="pbd-s">
                          <li>{c.twin.spindleLoad}
                          </li>
                          <li>{c.hood.vibration}
                          </li>
                          <li>{c.uses.toolLife}
                          </li>
                          <li>{c.twin.cycleTime}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="pbd-l">{c.uses.howItPaysBack}
                    </p>
                    <ul className="pbd-r">
                      <li>
                        <span className="pbd-rn">{"01"}
                        </span>
                        <b>{c.value.run}
                        </b>
                        <small>{c.uses.saveFirst}
                        </small>
                        <p>{c.uses.spindleAndToolWear}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"02"}
                        </span>
                        <b>{c.value.grow}
                        </b>
                        <small>{c.uses.makeMore}
                        </small>
                        <p>{c.uses.feedsAndSpeedsTried}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"03"}
                        </span>
                        <b>{c.value.transform}
                        </b>
                        <small>{c.uses.earnDifferently}
                        </small>
                        <p>{c.uses.everyUnitTracedTo}
                        </p>
                      </li>
                    </ul>
                    <div className="pbd-f">
                      <p>
                        <span>{c.uses.youMeasure}
                        </span>{c.uses.scrapRateCycleTime}
                      </p>
                      <a href="/contact" className="lk">
                        <span>{c.uses.discussATwinFor}
                        </span>{" "}
                        <b aria-hidden="true">{"→"}
                        </b>
                      </a>
                    </div>
                  </div>
                  <div className="pbd-d" role="tabpanel" id="pbd-p-mould" aria-labelledby="pbd-t-mould" hidden>
                    <div className="pbd-dh">
                      <span className="pbd-it">
                        <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                          <path d="M8 6v30M38 6v30M8 10h30M8 32h30" />
                          <rect x="15" y="14" width="16" height="7" rx="1" className="k" />
                          <rect x="15" y="23" width="16" height="6" rx="1" />
                          <path d="M4 38h38" />
                        </svg>
                      </span>
                      <div>
                        <p className="pbd-dn">{c.uses.injectionMoulding}
                        </p>
                        <p className="pbd-q">{c.uses.whichSettingsKeepQuality}
                        </p>
                      </div>
                    </div>
                    <div className="pbd-g">
                      <div>
                        <p className="pbd-l">{c.uses.whatUsuallyGoesWrong}
                        </p>
                        <p className="pbd-p">{c.uses.asTheToolWears}
                        </p>
                      </div>
                      <div>
                        <p className="pbd-l">{c.uses.whatTheTwinWatches}
                        </p>
                        <ul className="pbd-s">
                          <li>{c.twin.cycleTime}
                          </li>
                          <li>{c.uses.pressureCurve}
                          </li>
                          <li>{c.uses.mouldTemperature}
                          </li>
                          <li>{c.twin.rejects}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="pbd-l">{c.uses.howItPaysBack}
                    </p>
                    <ul className="pbd-r">
                      <li>
                        <span className="pbd-rn">{"01"}
                        </span>
                        <b>{c.value.run}
                        </b>
                        <small>{c.uses.saveFirst}
                        </small>
                        <p>{c.uses.processDriftCaughtBefore}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"02"}
                        </span>
                        <b>{c.value.grow}
                        </b>
                        <small>{c.uses.makeMore}
                        </small>
                        <p>{c.uses.newMouldsStartedOn}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"03"}
                        </span>
                        <b>{c.value.transform}
                        </b>
                        <small>{c.uses.earnDifferently}
                        </small>
                        <p>{c.uses.qualityDataSharedWith}
                        </p>
                      </li>
                    </ul>
                    <div className="pbd-f">
                      <p>
                        <span>{c.uses.youMeasure}
                        </span>{c.uses.rejectsFirstTimeRight}
                      </p>
                      <a href="/contact" className="lk">
                        <span>{c.uses.discussATwinFor}
                        </span>{" "}
                        <b aria-hidden="true">{"→"}
                        </b>
                      </a>
                    </div>
                  </div>
                </div>
                <p className="pbd-more">
                  <span>{c.uses.notOnTheList}
                  </span>
                  <a href="/contact" className="lk">
                    <span>{c.uses.andAnyOtherMachine2}
                    </span>{" "}
                    <b aria-hidden="true">{"→"}
                    </b>
                  </a>
                </p>
              </div>
            </div>
            <div className="pbd-gp" id="pbd-gp-2" hidden>
              <div className="pbd-st">
                <div className="pbd-tb" role="tablist" aria-label={c.uses.exampleMachinesToCut2} style={{ "--n": "2" }}>
                  <button type="button" role="tab" className="pbd-t" id="pbd-t-comp" aria-controls="pbd-p-comp" aria-selected="true" tabIndex={0}>
                    <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                      <rect x="6" y="20" width="16" height="14" rx="2" />
                      <path d="M10 24h8M10 28h8" />
                      <rect x="24" y="14" width="16" height="20" rx="8" className="k" />
                      <path d="M22 27h2M4 36h38" />
                    </svg>
                    <span>{c.uses.airCompressors}
                    </span>
                  </button>
                  <button type="button" role="tab" className="pbd-t" id="pbd-t-boil" aria-controls="pbd-p-boil" aria-selected="false" tabIndex={-1}>
                    <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                      <rect x="14" y="6" width="18" height="30" rx="9" className="k" />
                      <path d="M23 30c-3-3-2-6 0-8 2 2 3 5 0 8z" />
                      <path d="M32 12h6v6M4 38h38" />
                    </svg>
                    <span>{c.uses.boilersAndDryers}
                    </span>
                  </button>
                </div>
                <div className="pbd-ds">
                  <div className="pbd-d" role="tabpanel" id="pbd-p-comp" aria-labelledby="pbd-t-comp">
                    <div className="pbd-dh">
                      <span className="pbd-it">
                        <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                          <rect x="6" y="20" width="16" height="14" rx="2" />
                          <path d="M10 24h8M10 28h8" />
                          <rect x="24" y="14" width="16" height="20" rx="8" className="k" />
                          <path d="M22 27h2M4 36h38" />
                        </svg>
                      </span>
                      <div>
                        <p className="pbd-dn">{c.uses.airCompressors}
                        </p>
                        <p className="pbd-q">{c.uses.whenWillItNeed}
                        </p>
                      </div>
                    </div>
                    <div className="pbd-g">
                      <div>
                        <p className="pbd-l">{c.uses.whatUsuallyGoesWrong}
                        </p>
                        <p className="pbd-p">{c.uses.aWornBearingOr}
                        </p>
                      </div>
                      <div>
                        <p className="pbd-l">{c.uses.whatTheTwinWatches}
                        </p>
                        <ul className="pbd-s">
                          <li>{c.hood.vibration}
                          </li>
                          <li>{c.uses.dischargeTemperature}
                          </li>
                          <li>{c.twin.motorCurrent}
                          </li>
                          <li>{c.uses.pressure}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="pbd-l">{c.uses.howItPaysBack}
                    </p>
                    <ul className="pbd-r">
                      <li>
                        <span className="pbd-rn">{"01"}
                        </span>
                        <b>{c.value.run}
                        </b>
                        <small>{c.uses.saveFirst}
                        </small>
                        <p>{c.uses.bearingAndValveWear}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"02"}
                        </span>
                        <b>{c.value.grow}
                        </b>
                        <small>{c.uses.makeMore}
                        </small>
                        <p>{c.uses.pressureMatchedToDemand}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"03"}
                        </span>
                        <b>{c.value.transform}
                        </b>
                        <small>{c.uses.earnDifferently}
                        </small>
                        <p>{c.uses.compressedAirChargedTo}
                        </p>
                      </li>
                    </ul>
                    <div className="pbd-f">
                      <p>
                        <span>{c.uses.youMeasure}
                        </span>{c.uses.unplannedStopsEnergyPer}
                      </p>
                      <a href="/contact" className="lk">
                        <span>{c.uses.discussATwinFor}
                        </span>{" "}
                        <b aria-hidden="true">{"→"}
                        </b>
                      </a>
                    </div>
                  </div>
                  <div className="pbd-d" role="tabpanel" id="pbd-p-boil" aria-labelledby="pbd-t-boil" hidden>
                    <div className="pbd-dh">
                      <span className="pbd-it">
                        <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                          <rect x="14" y="6" width="18" height="30" rx="9" className="k" />
                          <path d="M23 30c-3-3-2-6 0-8 2 2 3 5 0 8z" />
                          <path d="M32 12h6v6M4 38h38" />
                        </svg>
                      </span>
                      <div>
                        <p className="pbd-dn">{c.uses.boilersFurnacesAndDryers}
                        </p>
                        <p className="pbd-q">{c.uses.isEfficiencyDriftingAnd}
                        </p>
                      </div>
                    </div>
                    <div className="pbd-g">
                      <div>
                        <p className="pbd-l">{c.uses.whatUsuallyGoesWrong}
                        </p>
                        <p className="pbd-p">{c.uses.efficiencyDriftsSlowlySo}
                        </p>
                      </div>
                      <div>
                        <p className="pbd-l">{c.uses.whatTheTwinWatches}
                        </p>
                        <ul className="pbd-s">
                          <li>{c.uses.flueTemperature}
                          </li>
                          <li>{c.uses.oxygen}
                          </li>
                          <li>{c.uses.fuelFlow}
                          </li>
                          <li>{c.uses.steamPressure}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="pbd-l">{c.uses.howItPaysBack}
                    </p>
                    <ul className="pbd-r">
                      <li>
                        <span className="pbd-rn">{"01"}
                        </span>
                        <b>{c.value.run}
                        </b>
                        <small>{c.uses.saveFirst}
                        </small>
                        <p>{c.uses.foulingAndBurnerDrift}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"02"}
                        </span>
                        <b>{c.value.grow}
                        </b>
                        <small>{c.uses.makeMore}
                        </small>
                        <p>{c.uses.combustionSettingsTunedFor}
                        </p>
                      </li>
                      <li>
                        <span className="pbd-rn">{"03"}
                        </span>
                        <b>{c.value.transform}
                        </b>
                        <small>{c.uses.earnDifferently}
                        </small>
                        <p>{c.uses.carbonPerProductOn}
                        </p>
                      </li>
                    </ul>
                    <div className="pbd-f">
                      <p>
                        <span>{c.uses.youMeasure}
                        </span>{c.uses.fuelPerTonneCO}
                      </p>
                      <a href="/contact" className="lk">
                        <span>{c.uses.discussATwinFor}
                        </span>{" "}
                        <b aria-hidden="true">{"→"}
                        </b>
                      </a>
                    </div>
                  </div>
                </div>
                <p className="pbd-more">
                  <span>{c.uses.notOnTheList}
                  </span>
                  <a href="/contact" className="lk">
                    <span>{c.uses.andAnyOtherMachine3}
                    </span>{" "}
                    <b aria-hidden="true">{"→"}
                    </b>
                  </a>
                </p>
              </div>
            </div>
          </div>{" "}
        </div>{" "}
        <p className="us-also" data-rv="">{c.uses.theseAreTheMachines}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
