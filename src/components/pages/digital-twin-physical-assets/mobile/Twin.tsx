/* digital-twin-physical-assets · mobile · section "twin". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Twin() {
  return (
    <section className="s gy" id="twin" data-ch="What a twin does">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.twin.whatATwinDoes}
          </span>
          <h2 className="h2 kt">{c.twin.fourJobsEveryMinute}
          </h2>
          <p className="ld rv">{c.twin.itWatchesLikeYour2}
          </p>
        </div>{" "}
        <div className="rk-ct rv">
          <div className="rk-ct-tr" tabIndex={-1} aria-label={c.twin.whatATwinDoes}>
            <article className="rk-ct-c" data-k="0">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"01"}
                  </b>{" "}{c.twin.s04}
                  <em className="rk-ct-tg">{c.signs.mirror}
                  </em>
                </p>
                <h3>{c.twin.showsEachMachineAs}
                </h3>
                <p className="rk-ct-d">{c.twin.readsThePLCSensors}
                </p>
              </div>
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
              </div>
            </article>
            <article className="rk-ct-c" data-k="1">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"02"}
                  </b>{" "}{c.twin.s04}
                  <em className="rk-ct-tg">{c.signs.predict}
                  </em>
                </p>
                <h3>{c.twin.spotsWearBeforeIt}
                </h3>
                <p className="rk-ct-d">{c.twin.learnsWhatNormalLooks}
                </p>
              </div>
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
              </div>
            </article>
            <article className="rk-ct-c" data-k="2">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"03"}
                  </b>{" "}{c.twin.s04}
                  <em className="rk-ct-tg">{c.signs.test}
                  </em>
                </p>
                <h3>{c.twin.triesAChangeOn}
                </h3>
                <p className="rk-ct-d">{c.twin.raiseTheSpeedChange}
                </p>
              </div>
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
              </div>
            </article>
            <article className="rk-ct-c" data-k="3">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"04"}
                  </b>{" "}{c.twin.s04}
                  <em className="rk-ct-tg">{c.signs.suggest}
                  </em>
                </p>
                <h3>{c.twin.recommendsTheNextBest}
                </h3>
                <p className="rk-ct-d">{c.twin.anAIAgentSuggests}
                </p>
              </div>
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
              </div>
            </article>
          </div>
          <div className="rk-ct-ctl">
            <button type="button" className="rk-ct-pv" aria-label={c.twin.previous}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 8H3M7 4L3 8l4 4" />
              </svg>
            </button>
            <button type="button" className="rk-ct-nx" aria-label={c.twin.next}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
            <span className="rk-ct-cn">{c.twin.s1Of4}
            </span>
          </div>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
