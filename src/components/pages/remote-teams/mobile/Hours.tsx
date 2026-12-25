/* remote-teams · mobile · section "hours". Words live in src/content/pages/remote-teams.ts. */
import { content, cities } from '@/content/pages/remote-teams';

const c = content.sections;

export default function Hours() {
  return (
    <section className="s gy" id="hours" data-ch="Time zones">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.hours.timeZones}
          </span>
          <h2 className="h2 kt">{c.hours.yourHoursOverlapped}
          </h2>
          <p className="ld rv st-lead">{c.hours.ourEngineersInBengaluru}
          </p>
        </div>{" "}
        <div className="hrm rv" id="hrm" data-hr={JSON.stringify(cities)} data-us="Rokkun engineers">{" "}
          <div className="hrm-cs st-sw" role="tablist" aria-label={c.hours.cities}>
            <button type="button" role="tab" className="hrm-c on" aria-selected="true" data-k="0">{c.hours.sanFrancisco}
            </button>
            <button type="button" role="tab" className="hrm-c" aria-selected="false" data-k="1">{c.hours.newYork}
            </button>
            <button type="button" role="tab" className="hrm-c" aria-selected="false" data-k="2">{c.hours.london}
            </button>
            <button type="button" role="tab" className="hrm-c" aria-selected="false" data-k="3">{c.hours.berlin}
            </button>
            <button type="button" role="tab" className="hrm-c" aria-selected="false" data-k="4">{c.hours.singapore}
            </button>
            <button type="button" role="tab" className="hrm-c" aria-selected="false" data-k="5">{c.hours.sydney}
            </button>
          </div>{" "}
          <div className="hrm-card" aria-live="polite">{" "}
            <div className="hrm-hd">
              <p className="hrm-app">
                <b>{c.hours.yourDayWithUs}
                </b>
                <span className="hrm-smp">{c.offer.sample}
                </span>
              </p>
              <p className="hrm-who">
                <b id="hrmN">{c.hours.sanFrancisco}
                </b>
                <span id="hrmB">{c.hours.rokkunEngineersInBengaluru}
                </span>
              </p>
            </div>{" "}
            <div className="hrm-bd">{" "}
              <p className="hrm-tog">
                <b>{c.hours.together}
                </b>
                <span id="hrmT">{c.hours.s8AmTo10}
                </span>
              </p>{" "}
              <div className="hrm-rb" role="img" aria-label={c.hours.illustrationYourWorkingDay}>{" "}
                <div className="hrm-ovl">
                  <div className="hrm-ov" id="hrmOv" style={{ "left": "33.333%", "width": "8.333%" }} />
                </div>{" "}
                <div className="hrm-row">
                  <span className="hrm-lb">{c.hours.yourTeam}
                  </span>
                  <div className="hrm-tr">
                    <em className="hrm-bar you" style={{ "left": "33.333%", "width": "37.500%" }} />
                  </div>
                </div>
                <div className="hrm-row">
                  <span className="hrm-lb">{c.hours.rokkunEngineers}
                  </span>
                  <div className="hrm-tr">
                    <em className="hrm-bar us" style={{ "left": "4.167%", "width": "37.500%" }} />
                  </div>
                </div>{" "}
                <div className="hrm-ax">
                  <span style={{ "left": "0%" }}>{c.hours.midnight}
                  </span>
                  <span style={{ "left": "50%" }}>{c.hours.noon}
                  </span>
                  <span style={{ "left": "100%" }}>{c.hours.midnight}
                  </span>
                </div>{" "}
              </div>{" "}
              <p className="hrm-k">{c.hours.timesInYourCity}
              </p>{" "}
              <ol className="hrm-ev" id="hrmE">
                <li>
                  <small className="hrm-tm">{c.hours.overnight}
                  </small>
                  <b>{c.hours.theyBuildWhileYou}
                  </b>
                  <span>{c.hours.yourBengaluruEngineersWork}
                  </span>
                </li>
                <li>
                  <small className="hrm-tm">{c.hours.s8Am}
                  </small>
                  <b>{c.hours.standupTogether}
                  </b>
                  <span>{c.hours.aDemoOfYesterdays}
                  </span>
                </li>
                <li>
                  <small className="hrm-tm">{c.hours.s830To10}
                  </small>
                  <b>{c.hours.reviewsAndPairing}
                  </b>
                  <span>{c.hours.youReviewWhatIs}
                  </span>
                </li>
              </ol>{" "}
              <p className="hrm-nt">{c.hours.hoursAreAgreedWith}
              </p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className="lr rv" style={{ "marginTop": "24px" }}>
          <p className="nx6-k">{c.hours.wantEngineersAtYour}
          </p>
          <a className="tl" href="#faq-5">
            <span>{c.hours.readAboutVisitsTo}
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
