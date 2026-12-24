/* how-we-work · desktop · section "people". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function People() {
  return (
    <section className="sec grey" id="people">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.people.whoYouWorkWith}
            </p>
            <h2 className="h2" data-rv="">{c.people.seniorPeopleOnBoth}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.people.eachPersonOnYour}
          </p>
        </div>{" "}
        <div className="ppx" id="ppx" data-pp={"{\"ent\": [[\"Business sponsor\", \"Engagement lead\", \"Agree the outcome, approve each Rokkun MOVE™ gate and meet at the monthly steering check-in.\"], [\"Process owner\", \"Business analyst\", \"Map how the work runs today, agree the rules and check results on real cases.\"], [\"IT and data owners\", \"Data and integration engineers\", \"Grant access, agree definitions and review every integration test.\"], [\"Risk and compliance\", \"Security and governance lead\", \"Set the guardrails, then review access, approvals and the audit trail before launch.\"], [\"Teams who use the agents\", \"AI engineers\", \"Test each agent on real work, give feedback every sprint and own it after rollout.\"]], \"st\": [[\"Founder or CTO\", \"Engagement lead\", \"Agree the outcome, set the roadmap and meet at the monthly steering check-in.\"], [\"Product owner\", \"Tech lead\", \"Set priorities every sprint, review each demo and accept releases.\"], [\"Designer\", \"Product engineers\", \"Turn designs into working screens and review them together in every demo.\"], [\"Data and system owners\", \"Data and integration engineers\", \"Grant access, agree definitions and review every integration test.\"], [\"Your engineers\", \"Rokkun engineers\", \"Review each other’s code, pair on the hard parts and take over at handover.\"]]}"} data-rv="">{" "}
          <div className="ppx-aud" role="radiogroup" aria-label={c.people.showThePairsFor}>
            <button type="button" role="radio" aria-checked="true" data-a="ent">{c.ways.growingEnterprises}
            </button>
            <button type="button" role="radio" aria-checked="false" data-a="st">{c.people.techStartups}
            </button>
          </div>{" "}
          <div className="ppx-map" role="group" aria-label={c.people.whoWorksWithWhom}>{" "}
            <div className="ppx-col">
              <p className="ppx-h">{c.people.yourSide}
              </p>
              <ul>
                <li>
                  <button type="button" className="ppx-r y" data-k="0" aria-pressed="true">
                    <span className="ppx-ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="5.6" r="2.6" />
                        <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                      </svg>
                    </span>
                    <b>{c.people.businessSponsor}
                    </b>
                  </button>
                </li>
                <li>
                  <button type="button" className="ppx-r y" data-k="1" aria-pressed="false">
                    <span className="ppx-ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="5.6" r="2.6" />
                        <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                      </svg>
                    </span>
                    <b>{c.people.processOwner}
                    </b>
                  </button>
                </li>
                <li>
                  <button type="button" className="ppx-r y" data-k="2" aria-pressed="false">
                    <span className="ppx-ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="5.6" r="2.6" />
                        <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                      </svg>
                    </span>
                    <b>{c.people.iTAndDataOwners}
                    </b>
                  </button>
                </li>
                <li>
                  <button type="button" className="ppx-r y" data-k="3" aria-pressed="false">
                    <span className="ppx-ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="5.6" r="2.6" />
                        <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                      </svg>
                    </span>
                    <b>{c.people.riskAndCompliance}
                    </b>
                  </button>
                </li>
                <li>
                  <button type="button" className="ppx-r y" data-k="4" aria-pressed="false">
                    <span className="ppx-ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="5.6" r="2.6" />
                        <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                      </svg>
                    </span>
                    <b>{c.people.teamsWhoUseThe}
                    </b>
                  </button>
                </li>
              </ul>
            </div>{" "}
            <svg className="ppx-ln" id="ppL" aria-hidden="true" />{" "}
            <div className="ppx-col ppx-us">
              <p className="ppx-h">{c.people.rokkun}
              </p>
              <ul>
                <li>
                  <button type="button" className="ppx-r u" data-k="0" aria-pressed="true">
                    <span className="ppx-ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="5.6" r="2.6" />
                        <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                      </svg>
                    </span>
                    <b>{c.people.engagementLead}
                    </b>
                  </button>
                </li>
                <li>
                  <button type="button" className="ppx-r u" data-k="1" aria-pressed="false">
                    <span className="ppx-ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="5.6" r="2.6" />
                        <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                      </svg>
                    </span>
                    <b>{c.people.businessAnalyst}
                    </b>
                  </button>
                </li>
                <li>
                  <button type="button" className="ppx-r u" data-k="2" aria-pressed="false">
                    <span className="ppx-ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="5.6" r="2.6" />
                        <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                      </svg>
                    </span>
                    <b>{c.people.dataAndIntegrationEngineers}
                    </b>
                  </button>
                </li>
                <li>
                  <button type="button" className="ppx-r u" data-k="3" aria-pressed="false">
                    <span className="ppx-ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="5.6" r="2.6" />
                        <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                      </svg>
                    </span>
                    <b>{c.people.securityAndGovernanceLead}
                    </b>
                  </button>
                </li>
                <li>
                  <button type="button" className="ppx-r u" data-k="4" aria-pressed="false">
                    <span className="ppx-ic">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="5.6" r="2.6" />
                        <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                      </svg>
                    </span>
                    <b>{c.people.aIEngineers}
                    </b>
                  </button>
                </li>
              </ul>
            </div>{" "}
          </div>{" "}
          <p className="ppx-cap" aria-live="polite">
            <small>{c.people.togetherThey}
            </small>
            <span id="ppC">{c.people.agreeTheOutcomeApprove}
            </span>
          </p>{" "}
        </div>{" "}
        <div className="ppx-tl" data-rv="">
          <p>
            <b>{c.people.thePeopleWhoScope}
            </b>{" "}{c.people.weNameWhoIs}
          </p>
          <p>
            <b>{c.people.behindEveryTeam}
            </b>{" "}{c.people.ourCatalystCouncilOf}
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
