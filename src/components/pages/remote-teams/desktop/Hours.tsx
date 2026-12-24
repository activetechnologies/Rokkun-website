/* remote-teams · desktop · section "hours". Words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';

const c = content.sections;

export default function Hours() {
  return (
    <section className="sec grey" id="hours">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="hrx" id="hrx" data-hr={"[{\"n\": \"San Francisco\", \"r\": \"US West\", \"c\": [8, 17], \"u\": [1, 10], \"b\": \"2:30 pm to 11:30 pm\", \"t\": \"8 am to 10 am\", \"e\": [[\"Overnight\", \"They build while you sleep\", \"Your Bengaluru engineers work through your night. AI runs the full test suite on every pull request.\"], [\"8 am\", \"Standup together\", \"A demo of yesterday’s work, blockers and today’s priorities, on your call.\"], [\"8:30 to 10 am\", \"Reviews and pairing\", \"You review what is ready and pair on anything hard before they sign off.\"]]}, {\"n\": \"New York\", \"r\": \"US East\", \"c\": [9, 18], \"u\": [3, 12], \"b\": \"1:30 pm to 10:30 pm\", \"t\": \"9 am to noon\", \"e\": [[\"Early morning\", \"Work ready for review\", \"Pull requests and notes are waiting when you log in.\"], [\"9 am\", \"Standup together\", \"Yesterday’s work, blockers and today’s priorities.\"], [\"9:30 am to noon\", \"Pairing, reviews and planning\", \"Your morning is shared working time.\"]]}, {\"n\": \"London\", \"r\": \"UK\", \"c\": [9, 18], \"u\": [5.5, 14.5], \"b\": \"11 am to 8 pm\", \"t\": \"9 am to 2:30 pm\", \"e\": [[\"9 am\", \"Standup together\", \"Your Bengaluru engineers have been working since 5:30 your time.\"], [\"9:30 am to 2:30 pm\", \"One team, same hours\", \"Pairing, reviews and calls, live.\"], [\"2:30 pm\", \"Written handover\", \"The day’s work, what is next and any questions. AI drafts the notes; engineers check them.\"]]}, {\"n\": \"Berlin\", \"r\": \"Europe\", \"c\": [9, 18], \"u\": [6, 15], \"b\": \"10:30 am to 7:30 pm\", \"t\": \"9 am to 3 pm\", \"e\": [[\"9 am\", \"Standup together\", \"Everyone starts the day on the same call.\"], [\"9 am to 3 pm\", \"Most of the day together\", \"Pairing, reviews and planning, live.\"], [\"3 pm\", \"Written handover\", \"The day’s work and what is next, ready for your afternoon.\"]]}, {\"n\": \"Singapore\", \"r\": \"APAC\", \"c\": [9, 18], \"u\": [12, 21], \"b\": \"9:30 am to 6:30 pm\", \"t\": \"noon to 6 pm\", \"e\": [[\"9 am\", \"Your morning\", \"Plan the day; questions wait in your channel.\"], [\"Noon\", \"Standup together\", \"Yesterday’s work, blockers and the afternoon’s priorities.\"], [\"Noon to 6 pm\", \"The afternoon together\", \"Pairing, reviews and calls, live.\"]]}, {\"n\": \"Sydney\", \"r\": \"Australia\", \"c\": [9, 18], \"u\": [13.5, 22.5], \"b\": \"8 am to 5 pm\", \"t\": \"1:30 pm to 6 pm\", \"e\": [[\"9 am\", \"Your morning\", \"Plan the day; yesterday’s work is ready to review.\"], [\"1:30 pm\", \"Standup together\", \"Bengaluru starts its day with yours.\"], [\"1:30 to 6 pm\", \"The afternoon together\", \"Pairing, reviews and calls, live.\"]]}]"} data-us="Rokkun engineers">{" "}
          <div className="hrx-lf">{" "}
            <p className="eb" data-rv="">{c.hours.timeZones}
            </p>
            <h2 className="h2" data-rv="">{c.hours.yourHoursOverlapped}
            </h2>
            <p className="rk-lead hrx-in st-lead" data-rv="">{c.hours.ourEngineersInBengaluru}
            </p>{" "}
            <div data-rv="">
              <ol className="hrx-l rk-pick" role="tablist" aria-orientation="vertical" aria-label={c.hours.cities}>
                <i className="hrx-rl" aria-hidden="true">
                  <i />
                </i>
                <li className="hrx-i on">
                  <button type="button" role="tab" id="hrt0" aria-selected="true" tabIndex={0} aria-controls="hrp" data-k="0">
                    <small>{"01"}
                    </small>
                    <span>
                      <b>{c.hours.sanFrancisco}
                      </b>
                      <em>{c.hours.uSWest}
                      </em>
                    </span>
                  </button>
                </li>
                <li className="hrx-i">
                  <button type="button" role="tab" id="hrt1" aria-selected="false" tabIndex={-1} aria-controls="hrp" data-k="1">
                    <small>{"02"}
                    </small>
                    <span>
                      <b>{c.hours.newYork}
                      </b>
                      <em>{c.hours.uSEast}
                      </em>
                    </span>
                  </button>
                </li>
                <li className="hrx-i">
                  <button type="button" role="tab" id="hrt2" aria-selected="false" tabIndex={-1} aria-controls="hrp" data-k="2">
                    <small>{"03"}
                    </small>
                    <span>
                      <b>{c.hours.london}
                      </b>
                      <em>{c.hours.uK}
                      </em>
                    </span>
                  </button>
                </li>
                <li className="hrx-i">
                  <button type="button" role="tab" id="hrt3" aria-selected="false" tabIndex={-1} aria-controls="hrp" data-k="3">
                    <small>{"04"}
                    </small>
                    <span>
                      <b>{c.hours.berlin}
                      </b>
                      <em>{c.hours.europe}
                      </em>
                    </span>
                  </button>
                </li>
                <li className="hrx-i">
                  <button type="button" role="tab" id="hrt4" aria-selected="false" tabIndex={-1} aria-controls="hrp" data-k="4">
                    <small>{"05"}
                    </small>
                    <span>
                      <b>{c.hours.singapore}
                      </b>
                      <em>{c.hours.aPAC}
                      </em>
                    </span>
                  </button>
                </li>
                <li className="hrx-i">
                  <button type="button" role="tab" id="hrt5" aria-selected="false" tabIndex={-1} aria-controls="hrp" data-k="5">
                    <small>{"06"}
                    </small>
                    <span>
                      <b>{c.hours.sydney}
                      </b>
                      <em>{c.hours.australia}
                      </em>
                    </span>
                  </button>
                </li>
              </ol>
            </div>{" "}
          </div>{" "}
          <div className="hrx-rt" data-rv="">
            <div className="hrx-card" id="hrp" role="tabpanel" aria-labelledby="hrt0" aria-live="polite">
              <div className="hrx-hd">
                <p className="hrx-app">
                  <b>{c.hours.yourDayWithUs}
                  </b>
                  <span className="hrx-smp">{c.offer.sample}
                  </span>
                </p>
                <p className="hrx-who">
                  <b id="hrN">{c.hours.sanFrancisco}
                  </b>
                  <span id="hrB">{c.hours.rokkunEngineersInBengaluru}
                  </span>
                </p>
              </div>
              <div className="hrx-bd">
                <div className="hrx-rb" role="img" aria-label={c.hours.illustrationYourWorkingDay}>
                  <div className="hrx-ovl">
                    <div className="hrx-ov" id="hrOv" style={{ "left": "33.333%", "width": "8.333%" }}>
                      <span>
                        <b>{c.hours.together}
                        </b>
                        <em id="hrT">{c.hours.s8AmTo10}
                        </em>
                      </span>
                    </div>
                  </div>
                  <div className="hrx-row">
                    <span className="hrx-lb">{c.hours.yourTeam}
                    </span>
                    <div className="hrx-tr">
                      <i style={{ "left": "0.000%" }} />
                      <i style={{ "left": "12.500%" }} />
                      <i style={{ "left": "25.000%" }} />
                      <i style={{ "left": "37.500%" }} />
                      <i style={{ "left": "50.000%" }} />
                      <i style={{ "left": "62.500%" }} />
                      <i style={{ "left": "75.000%" }} />
                      <i style={{ "left": "87.500%" }} />
                      <i style={{ "left": "100.000%" }} />
                      <em className="hrx-bar you" style={{ "left": "33.333%", "width": "37.500%" }} />
                    </div>
                  </div>
                  <div className="hrx-row">
                    <span className="hrx-lb">{c.hours.rokkunEngineers}
                    </span>
                    <div className="hrx-tr">
                      <i style={{ "left": "0.000%" }} />
                      <i style={{ "left": "12.500%" }} />
                      <i style={{ "left": "25.000%" }} />
                      <i style={{ "left": "37.500%" }} />
                      <i style={{ "left": "50.000%" }} />
                      <i style={{ "left": "62.500%" }} />
                      <i style={{ "left": "75.000%" }} />
                      <i style={{ "left": "87.500%" }} />
                      <i style={{ "left": "100.000%" }} />
                      <em className="hrx-bar us" style={{ "left": "4.167%", "width": "37.500%" }} />
                    </div>
                  </div>
                  <div className="hrx-ax">
                    <span className="hrx-lb" />
                    <div className="hrx-axl">
                      <span style={{ "left": "0%" }}>{c.hours.midnight}
                      </span>
                      <span style={{ "left": "25%" }}>{c.hours.s6Am}
                      </span>
                      <span style={{ "left": "50%" }}>{c.hours.noon}
                      </span>
                      <span style={{ "left": "75%" }}>{c.hours.s6Pm}
                      </span>
                      <span style={{ "left": "100%" }}>{c.hours.midnight}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="hrx-k">{c.hours.timesInYourCity}
                </p>
                <ol className="hrx-ev" id="hrE">
                  <li style={{ "--j": "0" }}>
                    <small className="hrx-tm">{c.hours.overnight}
                    </small>
                    <p>
                      <b>{c.hours.theyBuildWhileYou}
                      </b>
                      <span>{c.hours.yourBengaluruEngineersWork}
                      </span>
                    </p>
                  </li>
                  <li style={{ "--j": "1" }}>
                    <small className="hrx-tm">{c.hours.s8Am}
                    </small>
                    <p>
                      <b>{c.hours.standupTogether}
                      </b>
                      <span>{c.hours.aDemoOfYesterdays}
                      </span>
                    </p>
                  </li>
                  <li style={{ "--j": "2" }}>
                    <small className="hrx-tm">{c.hours.s830To10}
                    </small>
                    <p>
                      <b>{c.hours.reviewsAndPairing}
                      </b>
                      <span>{c.hours.youReviewWhatIs}
                      </span>
                    </p>
                  </li>
                </ol>
                <p className="hrx-nt">{c.hours.hoursAreAgreedWith}
                </p>
              </div>
            </div>
          </div>{" "}
        </div>{" "}
        <div className="qfoot hrx-f" data-rv="">
          <p>{c.hours.wantEngineersAtYour}
          </p>
          <a href="#faq-5" className="lk">
            <span>{c.hours.readAboutVisitsTo}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
