/* our-story · single · section "story". Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';

const c = content.sections;

export default function Story() {
  return (
    <section className="ab-band os-band st-quiet" id="story">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{c.story.howWeGotHere}
            </span>
            <h2 className="ab-h2 h2">{c.story.everyChapterAddedA}
            </h2>
          </div>
          <p className="ab-intro st-lead">{c.story.eachStageOfOur}
          </p>
        </div>{" "}
        <div className="as-g">{" "}
          <aside className="as-sk" aria-hidden="true">
            <div className="as-st">
              <p className="as-sh">
                <b>{c.story.whatWeBuildOn}
                </b>
                <span id="asNow">{c.story.webProducts}
                </span>
              </p>
              <ol className="as-ls">
                <li data-k="5">
                  <span>{c.story.appliedAI}
                  </span>
                  <small>{c.numbers.today}
                  </small>
                </li>
                <li data-k="4">
                  <span>{c.story.aIAndML}
                  </span>
                  <small>{c.story.asAIMatured}
                  </small>
                </li>
                <li data-k="3">
                  <span>{c.story.teamsAndDeployment}
                  </span>
                  <small>{c.story.alongTheWay}
                  </small>
                </li>
                <li data-k="2">
                  <span>{c.story.dataAndAnalytics}
                  </span>
                  <small>{c.story.then}
                  </small>
                </li>
                <li data-k="1">
                  <span>{c.story.mobileAndCloud}
                  </span>
                  <small>{c.story.next}
                  </small>
                </li>
                <li data-k="0">
                  <span>{c.story.webProducts}
                  </span>
                  <small>{c.numbers.s2008}
                  </small>
                </li>
              </ol>{" "}
              <div className="as-pg">
                <i id="asPg" />
              </div>
            </div>
          </aside>{" "}
          <div className="as-cs">
            <article className="as-c" data-k="0">
              <p className="as-y">
                <span>{"01"}
                </span>{c.numbers.s2008}
              </p>
              <h3>{c.story.aStudioOfEngineers}
              </h3>
              <p className="as-d">{c.story.rokkunStartedAsA}
              </p>{" "}
              <div className="ab-row as-r">
                <span className="ab-lbl">{c.story.addedWebProducts}
                </span>
                <span className="ab-tag">{c.story.webApps}
                </span>
                <span className="ab-tag">{c.story.eCommerce}
                </span>
                <span className="ab-tag">{c.story.agileDelivery}
                </span>
              </div>
            </article>
            <article className="as-c" data-k="1">
              <p className="as-y">
                <span>{"02"}
                </span>{c.story.next}
              </p>
              <h3>{c.story.productsMovedToPhones}
              </h3>
              <p className="as-d">{c.story.weBuiltMobileApps}
              </p>{" "}
              <div className="ab-row as-r">
                <span className="ab-lbl">{c.story.addedMobileAndCloud}
                </span>
                <span className="ab-tag">{c.story.iOSAndAndroid}
                </span>
                <span className="ab-tag">{c.story.aWSGoogleCloudAzure}
                </span>
                <span className="ab-tag">{c.story.devOps}
                </span>
              </div>
            </article>
            <article className="as-c" data-k="2">
              <p className="as-y">
                <span>{"03"}
                </span>{c.story.then}
              </p>
              <h3>{c.story.numbersClientsCouldTrust}
              </h3>
              <p className="as-d">{c.story.clientsNeededOneVersion}
              </p>{" "}
              <div className="ab-row as-r">
                <span className="ab-lbl">{c.story.addedDataAndAnalytics}
                </span>
                <span className="ab-tag">{c.story.pipelines}
                </span>
                <span className="ab-tag">{c.story.warehouses}
                </span>
                <span className="ab-tag">{c.story.bIAndDashboards}
                </span>
              </div>
            </article>
            <article className="as-c" data-k="3">
              <p className="as-y">
                <span>{"04"}
                </span>{c.story.alongTheWay}
              </p>
              <h3>{c.story.thePartnerBayArea}
              </h3>
              <p className="as-d">{c.story.foundersFromBootstrappedBuilders}
              </p>{" "}
              <div className="ab-row as-r">
                <span className="ab-lbl">{c.story.addedTeamsAndDeployment}
                </span>
                <span className="ab-tag">{c.story.remoteTeams}
                </span>
                <span className="ab-tag">{c.story.productEngineering}
                </span>
                <span className="ab-tag">{c.story.forwardDeployment}
                </span>
              </div>
            </article>
            <article className="as-c" data-k="4">
              <p className="as-y">
                <span>{"05"}
                </span>{c.story.asAIMatured}
              </p>
              <h3>{c.story.aPracticeForAI}
              </h3>
              <p className="as-d">{c.story.weGrewADedicated}
              </p>{" "}
              <div className="ab-row as-r">
                <span className="ab-lbl">{c.story.addedAIAndML}
                </span>
                <span className="ab-tag">{c.story.agentsAndRAG}
                </span>
                <span className="ab-tag">{c.story.fineTuning}
                </span>
                <span className="ab-tag">{c.story.lLMOps}
                </span>
              </div>
            </article>
            <article className="as-c" data-k="5">
              <p className="as-y">
                <span>{"06"}
                </span>{c.numbers.today}
              </p>
              <h3>{c.story.appliedAIEngineeringFor}
              </h3>
              <p className="as-d">{c.story.rokkunMOVEDecidesWhat}
              </p>{" "}
              <div className="ab-row as-r">
                <span className="ab-lbl">{c.story.addedAppliedAI}
                </span>
                <span className="ab-tag">{c.story.rokkunMOVE}
                </span>
                <span className="ab-tag">{c.story.rokkunONICX}
                </span>
                <span className="ab-tag">{c.story.outcomeLayer}
                </span>
              </div>
            </article>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
