/* how-we-work · mobile · section "people". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function People() {
  return (
    <section className="s gy" id="people" data-ch="Who you work with">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.people.whoYouWorkWith}
          </span>
          <h2 className="h2 kt">{c.people.seniorPeopleOnBoth}
          </h2>
          <p className="ld rv">{c.people.eachPersonOnYour}
          </p>
        </div>{" "}
        <div className="ppm-aud rv" role="radiogroup" aria-label={c.people.showThePairsFor}>
          <button type="button" role="radio" aria-checked="true" data-a="ent">{c.ways.growingEnterprises}
          </button>
          <button type="button" role="radio" aria-checked="false" data-a="st">{c.people.techStartups}
          </button>
        </div>{" "}
        <div className="ppm-set" data-a="ent">
          <div className="rk-ct rv">
            <div className="rk-ct-tr" tabIndex={-1} aria-label={c.people.whoWorksWithWhom}>
              <article className="rk-ct-c" data-k="0">
                <div className="rk-ct-t">
                  <p className="rk-ct-n">
                    <b>{"01"}
                    </b>{" "}{c.people.s05}
                    <em className="rk-ct-tg">{c.people.yourSide}
                    </em>
                  </p>
                  <h3>{c.people.businessSponsor}
                  </h3>
                  <p className="rk-ct-d">{c.people.agreeTheOutcomeApprove}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.engagementLead}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="rk-ct-c" data-k="1">
                <div className="rk-ct-t">
                  <p className="rk-ct-n">
                    <b>{"02"}
                    </b>{" "}{c.people.s05}
                    <em className="rk-ct-tg">{c.people.yourSide}
                    </em>
                  </p>
                  <h3>{c.people.processOwner}
                  </h3>
                  <p className="rk-ct-d">{c.people.mapHowTheWork}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.businessAnalyst}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="rk-ct-c" data-k="2">
                <div className="rk-ct-t">
                  <p className="rk-ct-n">
                    <b>{"03"}
                    </b>{" "}{c.people.s05}
                    <em className="rk-ct-tg">{c.people.yourSide}
                    </em>
                  </p>
                  <h3>{c.people.iTAndDataOwners}
                  </h3>
                  <p className="rk-ct-d">{c.people.grantAccessAgreeDefinitions}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.dataAndIntegrationEngineers}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="rk-ct-c" data-k="3">
                <div className="rk-ct-t">
                  <p className="rk-ct-n">
                    <b>{"04"}
                    </b>{" "}{c.people.s05}
                    <em className="rk-ct-tg">{c.people.yourSide}
                    </em>
                  </p>
                  <h3>{c.people.riskAndCompliance}
                  </h3>
                  <p className="rk-ct-d">{c.people.setTheGuardrailsThen}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.securityAndGovernanceLead}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="rk-ct-c" data-k="4">
                <div className="rk-ct-t">
                  <p className="rk-ct-n">
                    <b>{"05"}
                    </b>{" "}{c.people.s05}
                    <em className="rk-ct-tg">{c.people.yourSide}
                    </em>
                  </p>
                  <h3>{c.people.teamsWhoUseThe}
                  </h3>
                  <p className="rk-ct-d">{c.people.testEachAgentOn}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.aIEngineers}
                    </li>
                  </ul>
                </div>
              </article>
            </div>
            <div className="rk-ct-ctl">
              <button type="button" className="rk-ct-pv" aria-label={c.move.previous}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M13 8H3M7 4L3 8l4 4" />
                </svg>
              </button>
              <button type="button" className="rk-ct-nx" aria-label={c.move.next}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>
              <span className="rk-ct-cn">{c.people.s1Of5}
              </span>
            </div>
          </div>
        </div>{" "}
        <div className="ppm-set" data-a="st" hidden>
          <div className="rk-ct rv">
            <div className="rk-ct-tr" tabIndex={-1} aria-label={c.people.whoWorksWithWhom}>
              <article className="rk-ct-c" data-k="0">
                <div className="rk-ct-t">
                  <p className="rk-ct-n">
                    <b>{"01"}
                    </b>{" "}{c.people.s05}
                    <em className="rk-ct-tg">{c.people.yourSide}
                    </em>
                  </p>
                  <h3>{c.people.founderOrCTO}
                  </h3>
                  <p className="rk-ct-d">{c.people.agreeTheOutcomeSet}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.engagementLead}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="rk-ct-c" data-k="1">
                <div className="rk-ct-t">
                  <p className="rk-ct-n">
                    <b>{"02"}
                    </b>{" "}{c.people.s05}
                    <em className="rk-ct-tg">{c.people.yourSide}
                    </em>
                  </p>
                  <h3>{c.people.productOwner}
                  </h3>
                  <p className="rk-ct-d">{c.people.setPrioritiesEverySprint}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.techLead}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="rk-ct-c" data-k="2">
                <div className="rk-ct-t">
                  <p className="rk-ct-n">
                    <b>{"03"}
                    </b>{" "}{c.people.s05}
                    <em className="rk-ct-tg">{c.people.yourSide}
                    </em>
                  </p>
                  <h3>{c.people.designer}
                  </h3>
                  <p className="rk-ct-d">{c.people.turnDesignsIntoWorking}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.productEngineers}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="rk-ct-c" data-k="3">
                <div className="rk-ct-t">
                  <p className="rk-ct-n">
                    <b>{"04"}
                    </b>{" "}{c.people.s05}
                    <em className="rk-ct-tg">{c.people.yourSide}
                    </em>
                  </p>
                  <h3>{c.people.dataAndSystemOwners}
                  </h3>
                  <p className="rk-ct-d">{c.people.grantAccessAgreeDefinitions}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.dataAndIntegrationEngineers}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="rk-ct-c" data-k="4">
                <div className="rk-ct-t">
                  <p className="rk-ct-n">
                    <b>{"05"}
                    </b>{" "}{c.people.s05}
                    <em className="rk-ct-tg">{c.people.yourSide}
                    </em>
                  </p>
                  <h3>{c.people.yourEngineers}
                  </h3>
                  <p className="rk-ct-d">{c.people.reviewEachOthersCode}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.rokkunEngineers}
                    </li>
                  </ul>
                </div>
              </article>
            </div>
            <div className="rk-ct-ctl">
              <button type="button" className="rk-ct-pv" aria-label={c.move.previous}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M13 8H3M7 4L3 8l4 4" />
                </svg>
              </button>
              <button type="button" className="rk-ct-nx" aria-label={c.move.next}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>
              <span className="rk-ct-cn">{c.people.s1Of5}
              </span>
            </div>
          </div>
        </div>{" "}
        <ul className="ppm-tl rv">
          <li>
            <b>{c.people.thePeopleWhoScope}
            </b>{" "}{c.people.weNameWhoIs}
          </li>
          <li>
            <b>{c.people.behindEveryTeam}
            </b>{" "}{c.people.ourCatalystCouncilOf}
          </li>
        </ul>{" "}
      </div>{" "}
    </section>
  );
}
