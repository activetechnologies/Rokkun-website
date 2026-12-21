/* how-we-work · mobile · section "rhythm". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Rhythm() {
  return (
    <section className="s wh" id="rhythm" data-ch="The rhythm">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.rhythm.theRhythm}
          </span>
          <h2 className="h2 kt">{c.rhythm.youSeeWorkingSoftware}
          </h2>
          <p className="ld rv">{c.rhythm.aSteadyRhythmSet}
          </p>
        </div>{" "}
        <div className="rhm rv" id="rhm" data-rh={"[{\"m\": \"demo\", \"n\": \"Demo and weekly report\", \"o\": \"Every week\", \"x\": \"Working software on your real cases, not slides. Then a one-page report: progress, risks, cost against plan and the metric against the baseline.\", \"w\": \"Your sponsor or product owner, our tech lead\", \"t\": \"The weekly report\", \"s\": [[0, 3], [1, 3], [2, 3], [3, 3]]}, {\"m\": \"stand\", \"n\": \"Standup\", \"o\": \"Every day\", \"x\": \"Fifteen minutes in your hours: what moved, what’s next and what’s blocked. Written notes for anyone who missed it.\", \"w\": \"The team, and your product owner when it helps\", \"t\": \"Blockers raised the same day\", \"s\": [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [3, 0], [3, 1], [3, 2], [3, 3], [3, 4]]}, {\"m\": \"plan\", \"n\": \"Sprint planning\", \"o\": \"Every two weeks\", \"x\": \"Priorities agreed for the next two weeks. New ideas go on the backlog, so nothing slips in quietly.\", \"w\": \"Your product owner, our tech lead and engineers\", \"t\": \"An agreed sprint plan\", \"s\": [[0, 0], [2, 0]]}, {\"m\": \"rel\", \"n\": \"Release\", \"o\": \"Every two weeks, or more often\", \"x\": \"Changes that passed every check go live with monitoring and a way to roll back.\", \"w\": \"Our engineers, with your sign-off\", \"t\": \"Release notes your team can read in minutes\", \"s\": [[1, 4], [3, 4]]}, {\"m\": \"steer\", \"n\": \"Steering check-in\", \"o\": \"Every month\", \"x\": \"Scope, budget, risks and change requests, reviewed with the person who owns the outcome.\", \"w\": \"Your sponsor, our engagement lead\", \"t\": \"Decisions, logged\", \"s\": [[3, 2]]}]"}>{" "}
          <div className="rhm-cs" role="tablist" aria-label={c.rhythm.meetings}>
            <button type="button" role="tab" className="rhm-c on" aria-selected="true" data-k="0">{c.rhythm.demoAndWeeklyReport}
            </button>
            <button type="button" role="tab" className="rhm-c" aria-selected="false" data-k="1">{c.rhythm.standup}
            </button>
            <button type="button" role="tab" className="rhm-c" aria-selected="false" data-k="2">{c.rhythm.sprintPlanning}
            </button>
            <button type="button" role="tab" className="rhm-c" aria-selected="false" data-k="3">{c.rhythm.release}
            </button>
            <button type="button" role="tab" className="rhm-c" aria-selected="false" data-k="4">{c.rhythm.steeringCheckIn}
            </button>
          </div>{" "}
          <div className="rhm-card" aria-live="polite">{" "}
            <div className="rhm-hd">
              <p className="rhm-app">
                <b>{c.rhythm.fourWorkingWeeks}
                </b>
                <span className="rhm-smp">{c.rhythm.sample}
                </span>
              </p>
            </div>{" "}
            <div className="rhm-bd">{" "}
              <div className="rhm-g" role="img" aria-label={c.rhythm.illustrationFourWorkingWeeks2}>
                <span />
                <span className="rhm-dn">{c.move.m}
                </span>
                <span className="rhm-dn">{c.rhythm.t}
                </span>
                <span className="rhm-dn">{c.rhythm.w}
                </span>
                <span className="rhm-dn">{c.rhythm.t}
                </span>
                <span className="rhm-dn">{c.rhythm.f}
                </span>
                <span className="rhm-wk">{c.rhythm.w1}
                </span>
                <i className="rhm-d" data-w="0" data-d="0" />
                <i className="rhm-d" data-w="0" data-d="1" />
                <i className="rhm-d" data-w="0" data-d="2" />
                <i className="rhm-d" data-w="0" data-d="3" />
                <i className="rhm-d" data-w="0" data-d="4" />
                <span className="rhm-wk">{c.rhythm.w2}
                </span>
                <i className="rhm-d" data-w="1" data-d="0" />
                <i className="rhm-d" data-w="1" data-d="1" />
                <i className="rhm-d" data-w="1" data-d="2" />
                <i className="rhm-d" data-w="1" data-d="3" />
                <i className="rhm-d" data-w="1" data-d="4" />
                <span className="rhm-wk">{c.rhythm.w3}
                </span>
                <i className="rhm-d" data-w="2" data-d="0" />
                <i className="rhm-d" data-w="2" data-d="1" />
                <i className="rhm-d" data-w="2" data-d="2" />
                <i className="rhm-d" data-w="2" data-d="3" />
                <i className="rhm-d" data-w="2" data-d="4" />
                <span className="rhm-wk">{c.rhythm.w4}
                </span>
                <i className="rhm-d" data-w="3" data-d="0" />
                <i className="rhm-d" data-w="3" data-d="1" />
                <i className="rhm-d" data-w="3" data-d="2" />
                <i className="rhm-d" data-w="3" data-d="3" />
                <i className="rhm-d" data-w="3" data-d="4" />
              </div>{" "}
              <p className="rhm-o">
                <b id="rhmN">{c.rhythm.demoAndWeeklyReport}
                </b>
                <span id="rhmO">{c.rhythm.everyWeek}
                </span>
              </p>{" "}
              <p className="rhm-x" id="rhmX">{c.rhythm.workingSoftwareOnYour}
              </p>{" "}
              <dl className="rhm-wt">
                <div>
                  <dt>{c.rhythm.whosInIt}
                  </dt>
                  <dd id="rhmW">{c.rhythm.yourSponsorOrProduct}
                  </dd>
                </div>
                <div>
                  <dt>{c.rhythm.youTakeAway}
                  </dt>
                  <dd id="rhmT">{c.rhythm.theWeeklyReport}
                  </dd>
                </div>
              </dl>{" "}
              <p className="rhm-q">
                <small>{c.rhythm.everyQuarter}
                </small>
                <b>{c.rhythm.outcomeReview}
                </b>
                <span>{c.rhythm.theOutcomeCardReviewed}
                </span>
              </p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <p className="hwm-n rv">{c.rhythm.cantMakeAMeeting}
        </p>{" "}
        <div className="lr rv hwm-lr">
          <p className="nx6-k">{c.rhythm.whoIsInEach}
          </p>
          <a className="tl" href="#people">
            <span>{c.rhythm.seeWhoIsIn}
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
