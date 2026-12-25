/* remote-teams · mobile · section "hours". Words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';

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
        <div className="hrm rv" id="hrm" data-hr={"[{\"n\": \"San Francisco\", \"r\": \"US West\", \"c\": [8, 17], \"u\": [1, 10], \"b\": \"2:30 pm to 11:30 pm\", \"t\": \"8 am to 10 am\", \"e\": [[\"Overnight\", \"They build while you sleep\", \"Your Bengaluru engineers work through your night. AI runs the full test suite on every pull request.\"], [\"8 am\", \"Standup together\", \"A demo of yesterday’s work, blockers and today’s priorities, on your call.\"], [\"8:30 to 10 am\", \"Reviews and pairing\", \"You review what is ready and pair on anything hard before they sign off.\"]]}, {\"n\": \"New York\", \"r\": \"US East\", \"c\": [9, 18], \"u\": [3, 12], \"b\": \"1:30 pm to 10:30 pm\", \"t\": \"9 am to noon\", \"e\": [[\"Early morning\", \"Work ready for review\", \"Pull requests and notes are waiting when you log in.\"], [\"9 am\", \"Standup together\", \"Yesterday’s work, blockers and today’s priorities.\"], [\"9:30 am to noon\", \"Pairing, reviews and planning\", \"Your morning is shared working time.\"]]}, {\"n\": \"London\", \"r\": \"UK\", \"c\": [9, 18], \"u\": [5.5, 14.5], \"b\": \"11 am to 8 pm\", \"t\": \"9 am to 2:30 pm\", \"e\": [[\"9 am\", \"Standup together\", \"Your Bengaluru engineers have been working since 5:30 your time.\"], [\"9:30 am to 2:30 pm\", \"One team, same hours\", \"Pairing, reviews and calls, live.\"], [\"2:30 pm\", \"Written handover\", \"The day’s work, what is next and any questions. AI drafts the notes; engineers check them.\"]]}, {\"n\": \"Berlin\", \"r\": \"Europe\", \"c\": [9, 18], \"u\": [6, 15], \"b\": \"10:30 am to 7:30 pm\", \"t\": \"9 am to 3 pm\", \"e\": [[\"9 am\", \"Standup together\", \"Everyone starts the day on the same call.\"], [\"9 am to 3 pm\", \"Most of the day together\", \"Pairing, reviews and planning, live.\"], [\"3 pm\", \"Written handover\", \"The day’s work and what is next, ready for your afternoon.\"]]}, {\"n\": \"Singapore\", \"r\": \"APAC\", \"c\": [9, 18], \"u\": [12, 21], \"b\": \"9:30 am to 6:30 pm\", \"t\": \"noon to 6 pm\", \"e\": [[\"9 am\", \"Your morning\", \"Plan the day; questions wait in your channel.\"], [\"Noon\", \"Standup together\", \"Yesterday’s work, blockers and the afternoon’s priorities.\"], [\"Noon to 6 pm\", \"The afternoon together\", \"Pairing, reviews and calls, live.\"]]}, {\"n\": \"Sydney\", \"r\": \"Australia\", \"c\": [9, 18], \"u\": [13.5, 22.5], \"b\": \"8 am to 5 pm\", \"t\": \"1:30 pm to 6 pm\", \"e\": [[\"9 am\", \"Your morning\", \"Plan the day; yesterday’s work is ready to review.\"], [\"1:30 pm\", \"Standup together\", \"Bengaluru starts its day with yours.\"], [\"1:30 to 6 pm\", \"The afternoon together\", \"Pairing, reviews and calls, live.\"]]}]"} data-us="Rokkun engineers">{" "}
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
