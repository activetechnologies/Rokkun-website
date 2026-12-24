/* digital-twin-physical-assets · mobile · section "twin". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';

const c = content.sections;

export default function Twin() {
  return (
    <section className="s wh" id="twin" data-ch="What a twin does">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.twin.whatATwinDoes}
          </span>
          <h2 className="h2 kt">{c.twin.fourJobsEveryMinute}
          </h2>
          <p className="ld rv st-lead">{c.twin.itWatchesLikeYour2}
          </p>
        </div>{" "}
        <OpenRows>
<OpenRow group="twin-1" n="01" title={c.twin.showsEachMachineAs} tag={c.signs.mirror} open>
<p className="rk-ct-d">{c.twin.readsThePLCSensors}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.twin.airCompressor310}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.top.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="tws-rd">
                    <div>
                      <span>{c.twin.motorCurrent}
                      </span>
                      <b>{c.twin.s182}
                        <i>{c.twin.a}
                        </i>
                      </b>
                    </div>
                    <div>
                      <span>{c.twin.bearingVibration}
                      </span>
                      <b>{c.twin.s21}
                        <i>{c.twin.mmS}
                        </i>
                      </b>
                    </div>
                    <div>
                      <span>{c.twin.dischargeTemp}
                      </span>
                      <b>{c.twin.s88}
                        <i>{c.twin.c}
                        </i>
                      </b>
                    </div>
                    <div>
                      <span>{c.twin.coolerOutlet}
                      </span>
                      <b>{c.twin.s41}
                        <i>{c.twin.c}
                        </i>
                      </b>
                    </div>
                  </div>
                  <p className="tws-c">{c.twin.liveFromThePLC}
                  </p>
                </div>
              </div></OpenRow>
<OpenRow group="twin-1" n="02" title={c.twin.spotsWearBeforeIt} tag={c.signs.predict}>
<p className="rk-ct-d">{c.twin.learnsWhatNormalLooks}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.twin.bearingVibrationNext14}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.top.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <svg className="tws-fc" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                    <line className="a" x1="0" y1="22" x2="300" y2="22" />
                    <line className="t" x1="120" y1="8" x2="120" y2="98" />
                    <polyline className="l" points="0,84 30,83 60,81 90,79 120,75" />
                    <polyline className="f" points="120,75 160,64 200,48 230,33 254,22 290,10" />
                    <line className="m" x1="254" y1="22" x2="254" y2="98" />
                    <circle cx="254" cy="22" r="5" />
                  </svg>
                  <p className="tws-ax">
                    <span>{c.twin.today}
                    </span>
                    <b>{c.twin.alarmInAbout9}
                    </b>
                  </p>
                  <p className="tws-c">{c.twin.bearingVibrationReachesThe}
                  </p>
                </div>
              </div></OpenRow>
<OpenRow group="twin-1" n="03" title={c.twin.triesAChangeOn} tag={c.signs.test}>
<p className="rk-ct-d">{c.twin.raiseTheSpeedChange}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.twin.whatIfNightShift}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.top.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="tws-ab">
                    <div className="tws-x">
                      <small>{c.twin.optionA}
                      </small>
                      <b>{c.twin.runAsToday}
                      </b>
                      <p>{c.twin.sameOutputPowerAnd}
                      </p>
                    </div>
                    <div className="tws-y">
                      <small>{c.twin.optionB}
                      </small>
                      <b>{c.top.run8FasterOn}
                      </b>
                      <p>{c.twin.s6Output3Power}
                      </p>
                    </div>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="twin-1" n="04" title={c.twin.recommendsTheNextBest} tag={c.signs.suggest}>
<p className="rk-ct-d">{c.twin.anAIAgentSuggests}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.twin.suggestedChange}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.top.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="tws-sg">
                    <small>{c.twin.suggestedByTheEnergy}
                    </small>
                    <b>{c.twin.lowerTheAirPressure}
                    </b>
                    <p className="tws-bt">
                      <span className="y">{c.twin.approve}
                      </span>
                      <span>{c.twin.notNow}
                      </span>
                    </p>
                  </div>
                  <p className="tws-ok">
                    <i>
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </i>{c.twin.approvedByThePlant}
                  </p>
                  <p className="tws-c">{c.twin.onceApprovedTheChange}
                  </p>
                </div>
              </div></OpenRow>
</OpenRows>{" "}
      </div>{" "}
    </section>
  );
}
