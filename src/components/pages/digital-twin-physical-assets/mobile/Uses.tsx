/* digital-twin-physical-assets · mobile · section "uses". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Uses() {
  return (
    <section className="s wh" id="uses" data-ch="Where it pays back">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.uses.whereItPaysBack}
          </span>
          <h2 className="h2 kt">{c.uses.startWhereYourPlant}
          </h2>
          <p className="ld rv st-lead">{c.uses.pickWhatYouWant2}
          </p>
        </div>{" "}
        <div className="pb rv" id="pb">
          <div className="pb-g">
            <p className="pb-gh">
              <span>{c.uses.toCutScrapAnd}
              </span>
              <small>{c.uses.examples}
              </small>
            </p>
            <p className="pb-gl">{c.uses.catchDriftWhileThe}
            </p>
            <ul className="pb-ul">
              <li>
                <button type="button" className="pb-row" data-id="weld" aria-haspopup="dialog">
                  <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                    <path d="M8 36h14M15 36V26l10-8 8 6" />
                    <circle cx="15" cy="26" r="3" className="k" />
                    <circle cx="25" cy="18" r="3" />
                    <path d="M33 24l3 5M36 31l-2 1M4 38h38" />
                  </svg>
                  <span className="pb-t">
                    <b>{c.uses.robotWeldingCells}
                    </b>
                    <small>{c.uses.leaksFoundHoursAfter}
                    </small>
                  </span>
                  <i className="pb-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
                <template>
                  <div className="pb-d">
                    <div className="pb-dh">
                      <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                        <path d="M8 36h14M15 36V26l10-8 8 6" />
                        <circle cx="15" cy="26" r="3" className="k" />
                        <circle cx="25" cy="18" r="3" />
                        <path d="M33 24l3 5M36 31l-2 1M4 38h38" />
                      </svg>
                      <p className="pb-q">{c.uses.whichWeldsAreDrifting}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatUsuallyGoesWrong}
                      </span>
                      <p>{c.uses.aWornTipOr}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatTheTwinWatches}
                      </span>
                      <div className="pb-s">
                        <span>{c.uses.current}
                        </span>
                        <span>{c.uses.voltage}
                        </span>
                        <span>{c.uses.wireFeed}
                        </span>
                        <span>{c.twin.gasFlow}
                        </span>
                      </div>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.howItPaysBack}
                      </span>
                      <ul className="pb-r">
                        <li>
                          <b>{c.value.run}
                          </b>
                          <p>{c.uses.weldDriftCaughtBefore}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.grow}
                          </b>
                          <p>{c.uses.settingsForANew}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.transform}
                          </b>
                          <p>{c.uses.weldDataForEvery}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="pb-m">
                      <span>{c.uses.youMeasure}
                      </span>{c.uses.weldRejectsReworkHours}
                    </p>
                    <a className="tl pb-cta" href="/contact">
                      <span>{c.uses.discussATwinFor}
                      </span>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </div>
                </template>
              </li>
              <li>
                <button type="button" className="pb-row" data-id="furn" aria-haspopup="dialog">
                  <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                    <rect x="14" y="6" width="18" height="30" rx="9" className="k" />
                    <path d="M23 30c-3-3-2-6 0-8 2 2 3 5 0 8z" />
                    <path d="M32 12h6v6M4 38h38" />
                  </svg>
                  <span className="pb-t">
                    <b>{c.uses.brazingAndHeatTreatment}
                    </b>
                    <small>{c.uses.badBatchesFoundOnly}
                    </small>
                  </span>
                  <i className="pb-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
                <template>
                  <div className="pb-d">
                    <div className="pb-dh">
                      <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                        <rect x="14" y="6" width="18" height="30" rx="9" className="k" />
                        <path d="M23 30c-3-3-2-6 0-8 2 2 3 5 0 8z" />
                        <path d="M32 12h6v6M4 38h38" />
                      </svg>
                      <p className="pb-q">{c.uses.isEveryBatchGetting}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatUsuallyGoesWrong}
                      </span>
                      <p>{c.uses.aZoneDriftsA}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatTheTwinWatches}
                      </span>
                      <div className="pb-s">
                        <span>{c.uses.zoneTemperatures}
                        </span>
                        <span>{c.uses.beltSpeed}
                        </span>
                        <span>{c.uses.gasOrPowerUse}
                        </span>
                        <span>{c.uses.dewPoint}
                        </span>
                      </div>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.howItPaysBack}
                      </span>
                      <ul className="pb-r">
                        <li>
                          <b>{c.value.run}
                          </b>
                          <p>{c.uses.zoneAndBurnerDrift}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.grow}
                          </b>
                          <p>{c.uses.heatProfilesTunedFor}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.transform}
                          </b>
                          <p>{c.uses.aHeatRecordFor}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="pb-m">
                      <span>{c.uses.youMeasure}
                      </span>{c.uses.rejectsEnergyPerUnit}
                    </p>
                    <a className="tl pb-cta" href="/contact">
                      <span>{c.uses.discussATwinFor}
                      </span>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </div>
                </template>
              </li>
              <li>
                <button type="button" className="pb-row" data-id="test" aria-haspopup="dialog">
                  <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                    <rect x="8" y="12" width="30" height="22" rx="2" />
                    <circle cx="23" cy="23" r="7" className="k" />
                    <path d="M23 23l4-3M4 38h38" />
                  </svg>
                  <span className="pb-t">
                    <b>{c.uses.leakAndEndOf}
                    </b>
                    <small>{c.uses.failuresPileUpAt2}
                    </small>
                  </span>
                  <i className="pb-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
                <template>
                  <div className="pb-d">
                    <div className="pb-dh">
                      <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                        <rect x="8" y="12" width="30" height="22" rx="2" />
                        <circle cx="23" cy="23" r="7" className="k" />
                        <path d="M23 23l4-3M4 38h38" />
                      </svg>
                      <p className="pb-q">{c.uses.whyAreMoreUnits}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatUsuallyGoesWrong}
                      </span>
                      <p>{c.uses.failuresPileUpAt}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatTheTwinWatches}
                      </span>
                      <div className="pb-s">
                        <span>{c.uses.testPressure}
                        </span>
                        <span>{c.uses.leakRate}
                        </span>
                        <span>{c.twin.cycleTime}
                        </span>
                        <span>{c.uses.failureCodes}
                        </span>
                      </div>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.howItPaysBack}
                      </span>
                      <ul className="pb-r">
                        <li>
                          <b>{c.value.run}
                          </b>
                          <p>{c.uses.risingFailuresTracedBack}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.grow}
                          </b>
                          <p>{c.uses.testCyclesShortenedWhere}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.transform}
                          </b>
                          <p>{c.uses.everyUnitsTestResult}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="pb-m">
                      <span>{c.uses.youMeasure}
                      </span>{c.uses.firstPassYield}
                    </p>
                    <a className="tl pb-cta" href="/contact">
                      <span>{c.uses.discussATwinFor}
                      </span>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </div>
                </template>
              </li>
              <li>
                <button type="button" className="pb-row" data-id="wire" aria-haspopup="dialog">
                  <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                    <circle cx="12" cy="24" r="8" className="k" />
                    <circle cx="12" cy="24" r="2" />
                    <path d="M20 24h10" />
                    <rect x="30" y="18" width="10" height="12" rx="1" />
                    <path d="M4 38h38" />
                  </svg>
                  <span className="pb-t">
                    <b>{c.uses.wireDrawingAndCable}
                    </b>
                    <small>{c.uses.offSizeCableFound}
                    </small>
                  </span>
                  <i className="pb-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
                <template>
                  <div className="pb-d">
                    <div className="pb-dh">
                      <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                        <circle cx="12" cy="24" r="8" className="k" />
                        <circle cx="12" cy="24" r="2" />
                        <path d="M20 24h10" />
                        <rect x="30" y="18" width="10" height="12" rx="1" />
                        <path d="M4 38h38" />
                      </svg>
                      <p className="pb-q">{c.uses.isTheLineHolding}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatUsuallyGoesWrong}
                      </span>
                      <p>{c.uses.sizeDriftsSlowlyAnd}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatTheTwinWatches}
                      </span>
                      <div className="pb-s">
                        <span>{c.twin.lineSpeed}
                        </span>
                        <span>{c.uses.diameter}
                        </span>
                        <span>{c.uses.meltTemperature}
                        </span>
                        <span>{c.uses.motorLoad}
                        </span>
                      </div>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.howItPaysBack}
                      </span>
                      <ul className="pb-r">
                        <li>
                          <b>{c.value.run}
                          </b>
                          <p>{c.uses.dieWearAndTemperature}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.grow}
                          </b>
                          <p>{c.uses.lineSpeedRaisedWhere}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.transform}
                          </b>
                          <p>{c.uses.testDataForEvery}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="pb-m">
                      <span>{c.uses.youMeasure}
                      </span>{c.uses.scrapMetresLineSpeed}
                    </p>
                    <a className="tl pb-cta" href="/contact">
                      <span>{c.uses.discussATwinFor}
                      </span>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </div>
                </template>
              </li>
              <li className="pb-more">
                <a href="/contact">{c.uses.andAnyOtherMachine}
                </a>
              </li>
            </ul>
          </div>
          <div className="pb-g">
            <p className="pb-gh">
              <span>{c.uses.toWinBackLost}
              </span>
              <small>{c.uses.examples}
              </small>
            </p>
            <p className="pb-gl">{c.uses.findTheMinutesLost}
            </p>
            <ul className="pb-ul">
              <li>
                <button type="button" className="pb-row" data-id="press" aria-haspopup="dialog">
                  <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                    <rect x="10" y="6" width="26" height="6" rx="1" />
                    <path d="M14 12v20M32 12v20" />
                    <rect x="17" y="14" width="12" height="7" rx="1" className="k" />
                    <path d="M12 32h22M4 38h38" />
                  </svg>
                  <span className="pb-t">
                    <b>{c.uses.pressesAndPressLines}
                    </b>
                    <small>{c.uses.oneCrackedDieHolds}
                    </small>
                  </span>
                  <i className="pb-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
                <template>
                  <div className="pb-d">
                    <div className="pb-dh">
                      <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                        <rect x="10" y="6" width="26" height="6" rx="1" />
                        <path d="M14 12v20M32 12v20" />
                        <rect x="17" y="14" width="12" height="7" rx="1" className="k" />
                        <path d="M12 32h22M4 38h38" />
                      </svg>
                      <p className="pb-q">{c.uses.whenWillThePress}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatUsuallyGoesWrong}
                      </span>
                      <p>{c.uses.aCrackedDieOr}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatTheTwinWatches}
                      </span>
                      <div className="pb-s">
                        <span>{c.uses.tonnage}
                        </span>
                        <span>{c.uses.strokeCount}
                        </span>
                        <span>{c.uses.dieTemperature}
                        </span>
                        <span>{c.hood.vibration}
                        </span>
                      </div>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.howItPaysBack}
                      </span>
                      <ul className="pb-r">
                        <li>
                          <b>{c.value.run}
                          </b>
                          <p>{c.uses.dieAndPressWear}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.grow}
                          </b>
                          <p>{c.uses.changeoversPlannedAndTried}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.transform}
                          </b>
                          <p>{c.uses.dieLifeTrackedPer}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="pb-m">
                      <span>{c.uses.youMeasure}
                      </span>{c.uses.breakdownsChangeoverTime}
                    </p>
                    <a className="tl pb-cta" href="/contact">
                      <span>{c.uses.discussATwinFor}
                      </span>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </div>
                </template>
              </li>
              <li>
                <button type="button" className="pb-row" data-id="cnc" aria-haspopup="dialog">
                  <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                    <rect x="7" y="8" width="32" height="26" rx="2" />
                    <path d="M23 8v10" />
                    <rect x="19" y="18" width="8" height="5" rx="1" className="k" />
                    <path d="M12 30h22M4 38h38" />
                  </svg>
                  <span className="pb-t">
                    <b>{c.uses.cNCMachinesAndSpindles}
                    </b>
                    <small>{c.uses.scrapRisesBeforeIt}
                    </small>
                  </span>
                  <i className="pb-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
                <template>
                  <div className="pb-d">
                    <div className="pb-dh">
                      <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                        <rect x="7" y="8" width="32" height="26" rx="2" />
                        <path d="M23 8v10" />
                        <rect x="19" y="18" width="8" height="5" rx="1" className="k" />
                        <path d="M12 30h22M4 38h38" />
                      </svg>
                      <p className="pb-q">{c.uses.whenShouldTheSpindle}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatUsuallyGoesWrong}
                      </span>
                      <p>{c.uses.aWornSpindleOr}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatTheTwinWatches}
                      </span>
                      <div className="pb-s">
                        <span>{c.twin.spindleLoad}
                        </span>
                        <span>{c.hood.vibration}
                        </span>
                        <span>{c.uses.toolLife}
                        </span>
                        <span>{c.twin.cycleTime}
                        </span>
                      </div>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.howItPaysBack}
                      </span>
                      <ul className="pb-r">
                        <li>
                          <b>{c.value.run}
                          </b>
                          <p>{c.uses.spindleAndToolWear}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.grow}
                          </b>
                          <p>{c.uses.feedsAndSpeedsTried}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.transform}
                          </b>
                          <p>{c.uses.everyUnitTracedTo}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="pb-m">
                      <span>{c.uses.youMeasure}
                      </span>{c.uses.scrapRateCycleTime}
                    </p>
                    <a className="tl pb-cta" href="/contact">
                      <span>{c.uses.discussATwinFor}
                      </span>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </div>
                </template>
              </li>
              <li>
                <button type="button" className="pb-row" data-id="mould" aria-haspopup="dialog">
                  <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                    <path d="M8 6v30M38 6v30M8 10h30M8 32h30" />
                    <rect x="15" y="14" width="16" height="7" rx="1" className="k" />
                    <rect x="15" y="23" width="16" height="6" rx="1" />
                    <path d="M4 38h38" />
                  </svg>
                  <span className="pb-t">
                    <b>{c.uses.injectionMoulding}
                    </b>
                    <small>{c.uses.rejectsCreepUpAs}
                    </small>
                  </span>
                  <i className="pb-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
                <template>
                  <div className="pb-d">
                    <div className="pb-dh">
                      <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                        <path d="M8 6v30M38 6v30M8 10h30M8 32h30" />
                        <rect x="15" y="14" width="16" height="7" rx="1" className="k" />
                        <rect x="15" y="23" width="16" height="6" rx="1" />
                        <path d="M4 38h38" />
                      </svg>
                      <p className="pb-q">{c.uses.whichSettingsKeepQuality}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatUsuallyGoesWrong}
                      </span>
                      <p>{c.uses.asTheToolWears}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatTheTwinWatches}
                      </span>
                      <div className="pb-s">
                        <span>{c.twin.cycleTime}
                        </span>
                        <span>{c.uses.pressureCurve}
                        </span>
                        <span>{c.uses.mouldTemperature}
                        </span>
                        <span>{c.twin.rejects}
                        </span>
                      </div>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.howItPaysBack}
                      </span>
                      <ul className="pb-r">
                        <li>
                          <b>{c.value.run}
                          </b>
                          <p>{c.uses.processDriftCaughtBefore}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.grow}
                          </b>
                          <p>{c.uses.newMouldsStartedOn}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.transform}
                          </b>
                          <p>{c.uses.qualityDataSharedWith}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="pb-m">
                      <span>{c.uses.youMeasure}
                      </span>{c.uses.rejectsFirstTimeRight}
                    </p>
                    <a className="tl pb-cta" href="/contact">
                      <span>{c.uses.discussATwinFor}
                      </span>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </div>
                </template>
              </li>
              <li className="pb-more">
                <a href="/contact">{c.uses.andAnyOtherMachine2}
                </a>
              </li>
            </ul>
          </div>
          <div className="pb-g">
            <p className="pb-gh">
              <span>{c.uses.toCutPowerAnd}
              </span>
              <small>{c.uses.examples}
              </small>
            </p>
            <p className="pb-gl">{c.uses.seeWherePowerAnd}
            </p>
            <ul className="pb-ul">
              <li>
                <button type="button" className="pb-row" data-id="comp" aria-haspopup="dialog">
                  <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                    <rect x="6" y="20" width="16" height="14" rx="2" />
                    <path d="M10 24h8M10 28h8" />
                    <rect x="24" y="14" width="16" height="20" rx="8" className="k" />
                    <path d="M22 27h2M4 36h38" />
                  </svg>
                  <span className="pb-t">
                    <b>{c.uses.airCompressors}
                    </b>
                    <small>{c.uses.whenAirStopsEvery}
                    </small>
                  </span>
                  <i className="pb-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
                <template>
                  <div className="pb-d">
                    <div className="pb-dh">
                      <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                        <rect x="6" y="20" width="16" height="14" rx="2" />
                        <path d="M10 24h8M10 28h8" />
                        <rect x="24" y="14" width="16" height="20" rx="8" className="k" />
                        <path d="M22 27h2M4 36h38" />
                      </svg>
                      <p className="pb-q">{c.uses.whenWillItNeed}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatUsuallyGoesWrong}
                      </span>
                      <p>{c.uses.aWornBearingOr}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatTheTwinWatches}
                      </span>
                      <div className="pb-s">
                        <span>{c.hood.vibration}
                        </span>
                        <span>{c.uses.dischargeTemperature}
                        </span>
                        <span>{c.twin.motorCurrent}
                        </span>
                        <span>{c.uses.pressure}
                        </span>
                      </div>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.howItPaysBack}
                      </span>
                      <ul className="pb-r">
                        <li>
                          <b>{c.value.run}
                          </b>
                          <p>{c.uses.bearingAndValveWear}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.grow}
                          </b>
                          <p>{c.uses.pressureMatchedToDemand}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.transform}
                          </b>
                          <p>{c.uses.compressedAirChargedTo}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="pb-m">
                      <span>{c.uses.youMeasure}
                      </span>{c.uses.unplannedStopsEnergyPer}
                    </p>
                    <a className="tl pb-cta" href="/contact">
                      <span>{c.uses.discussATwinFor}
                      </span>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </div>
                </template>
              </li>
              <li>
                <button type="button" className="pb-row" data-id="boil" aria-haspopup="dialog">
                  <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                    <rect x="14" y="6" width="18" height="30" rx="9" className="k" />
                    <path d="M23 30c-3-3-2-6 0-8 2 2 3 5 0 8z" />
                    <path d="M32 12h6v6M4 38h38" />
                  </svg>
                  <span className="pb-t">
                    <b>{c.uses.boilersFurnacesAndDryers}
                    </b>
                    <small>{c.uses.extraFuelBurntFor}
                    </small>
                  </span>
                  <i className="pb-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
                <template>
                  <div className="pb-d">
                    <div className="pb-dh">
                      <svg className="mi" viewBox="0 0 46 42" aria-hidden="true">
                        <rect x="14" y="6" width="18" height="30" rx="9" className="k" />
                        <path d="M23 30c-3-3-2-6 0-8 2 2 3 5 0 8z" />
                        <path d="M32 12h6v6M4 38h38" />
                      </svg>
                      <p className="pb-q">{c.uses.isEfficiencyDriftingAnd}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatUsuallyGoesWrong}
                      </span>
                      <p>{c.uses.efficiencyDriftsSlowlySo}
                      </p>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.whatTheTwinWatches}
                      </span>
                      <div className="pb-s">
                        <span>{c.uses.flueTemperature}
                        </span>
                        <span>{c.uses.oxygen}
                        </span>
                        <span>{c.uses.fuelFlow}
                        </span>
                        <span>{c.uses.steamPressure}
                        </span>
                      </div>
                    </div>
                    <div className="pb-b">
                      <span className="pb-l">{c.uses.howItPaysBack}
                      </span>
                      <ul className="pb-r">
                        <li>
                          <b>{c.value.run}
                          </b>
                          <p>{c.uses.foulingAndBurnerDrift}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.grow}
                          </b>
                          <p>{c.uses.combustionSettingsTunedFor}
                          </p>
                        </li>
                        <li>
                          <b>{c.value.transform}
                          </b>
                          <p>{c.uses.carbonPerProductOn}
                          </p>
                        </li>
                      </ul>
                    </div>
                    <p className="pb-m">
                      <span>{c.uses.youMeasure}
                      </span>{c.uses.fuelPerTonneCO}
                    </p>
                    <a className="tl pb-cta" href="/contact">
                      <span>{c.uses.discussATwinFor}
                      </span>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </a>
                  </div>
                </template>
              </li>
              <li className="pb-more">
                <a href="/contact">{c.uses.andAnyOtherMachine3}
                </a>
              </li>
            </ul>
          </div>
        </div>{" "}
        <p className="pb-also rv">{c.uses.theseAreTheMachines}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
