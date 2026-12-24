/* trust-and-security · single · section "data". Words live in src/content/pages/trust-and-security.ts. */
import { content } from '@/content/pages/trust-and-security';

const c = content.sections;

export default function Data() {
  return (
    <section className="ab-band" id="data">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{c.data.followYourData}
            </span>
            <h2 className="ab-h2 h2">{c.data.whereYourDataGoes}
            </h2>
          </div>{" "}
          <p className="ab-intro st-lead">{c.data.oneCustomerRecordFrom}
          </p>
        </div>{" "}
        <div className="ts-j" id="tsJ" data-rv="">{" "}
          <div className="ts-j-l">
            <p className="ts-lbl">{c.data.theJourneyOfOne}
            </p>{" "}
            <ol className="ts-j-list rk-pick" role="tablist" aria-orientation="vertical" aria-label={c.data.stopsOnTheJourney}>
              <li>
                <button type="button" role="tab" className="ts-j-s on" id="tsJt0" aria-selected="true" tabIndex={0} aria-controls="tsJp" data-k="0">
                  <span className="n">{"01"}
                  </span>
                  <span className="t">{c.data.yourSystems}
                  </span>
                </button>
              </li>
              <li>
                <button type="button" role="tab" className="ts-j-s" id="tsJt1" aria-selected="false" tabIndex={-1} aria-controls="tsJp" data-k="1">
                  <span className="n">{"02"}
                  </span>
                  <span className="t">{c.data.whoCanReachIt}
                  </span>
                </button>
              </li>
              <li>
                <button type="button" role="tab" className="ts-j-s" id="tsJt2" aria-selected="false" tabIndex={-1} aria-controls="tsJp" data-k="2">
                  <span className="n">{"03"}
                  </span>
                  <span className="t">{c.data.onALaptop}
                  </span>
                </button>
              </li>
              <li>
                <button type="button" role="tab" className="ts-j-s" id="tsJt3" aria-selected="false" tabIndex={-1} aria-controls="tsJp" data-k="3">
                  <span className="n">{"04"}
                  </span>
                  <span className="t">{c.data.nearAnAITool}
                  </span>
                </button>
              </li>
              <li>
                <button type="button" role="tab" className="ts-j-s" id="tsJt4" aria-selected="false" tabIndex={-1} aria-controls="tsJp" data-k="4">
                  <span className="n">{"05"}
                  </span>
                  <span className="t">{c.data.inTesting}
                  </span>
                </button>
              </li>
              <li>
                <button type="button" role="tab" className="ts-j-s" id="tsJt5" aria-selected="false" tabIndex={-1} aria-controls="tsJp" data-k="5">
                  <span className="n">{"06"}
                  </span>
                  <span className="t">{c.data.backLive}
                  </span>
                </button>
              </li>
            </ol>
          </div>{" "}
          <div className="ts-j-p" id="tsJp" role="tabpanel" aria-labelledby="tsJt0" aria-live="polite">{" "}
            <div className="ts-j-top">
              <p className="ts-j-ct">{c.data.stop}{" "}
                <b id="tsJn">{"1"}
                </b>{" "}{c.data.of6}
              </p>{" "}
              <div className="ts-j-nv">
                <button type="button" className="ab-rb" id="tsJb" aria-label={c.data.previousStop}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M10 3.5L5.5 8l4.5 4.5" />
                  </svg>
                </button>
                <button type="button" className="ab-rb" id="tsJf" aria-label={c.data.nextStop}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M6 3.5L10.5 8 6 12.5" />
                  </svg>
                </button>
              </div>
            </div>{" "}
            <h3 className="ts-j-h" id="tsJh">{c.data.yourSystems}
            </h3>{" "}
            <p className="ts-j-w" id="tsJw">{c.data.theRecordStartsIn}
            </p>{" "}
            <div className="ts-j-c">{" "}
              <div>
                <p className="ts-lbl">{c.data.whatProtectsIt}
                </p>
                <ul className="ts-ck" id="tsJl">
                  <li>
                    <i className="ts-tk" aria-hidden="true">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </i>
                    <span>{c.data.itStaysInYour}
                    </span>
                  </li>
                  <li>
                    <i className="ts-tk" aria-hidden="true">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </i>
                    <span>{c.data.youChooseTheRegion}
                    </span>
                  </li>
                  <li>
                    <i className="ts-tk" aria-hidden="true">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </i>
                    <span>{c.data.encryptedAtRest}
                    </span>
                  </li>
                </ul>
              </div>{" "}
              <div className="ts-j-chk">
                <p className="ts-lbl">{c.data.whatYouCanCheck}
                </p>
                <p className="ts-j-cv" id="tsJc">{c.data.yourCloudAuditLog}
                </p>
                <p className="ts-j-cn">{c.data.askForItDuring}
                </p>
              </div>{" "}
            </div>{" "}
            <div className="ts-j-bar" aria-hidden="true">
              <i id="tsJbar" style={{ "width": "16.6667%" }} />
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className="ts-inc" data-rv="">{" "}
          <p className="ts-inc-h">{c.data.ifSomethingGoesWrong}
          </p>{" "}
          <ol data-st="">
            <li>
              <span className="n">{"01"}
              </span>
              <b>{c.data.contain}
              </b>
              <p>{c.data.ourIncidentTeamIsolates}
              </p>
            </li>
            <li>
              <span className="n">{"02"}
              </span>
              <b>{c.data.tellYou}
              </b>
              <p>{c.data.youHearFromUs}
              </p>
            </li>
            <li>
              <span className="n">{"03"}
              </span>
              <b>{c.data.fixAndReport}
              </b>
              <p>{c.data.weFixTheCause}
              </p>
            </li>
          </ol>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
