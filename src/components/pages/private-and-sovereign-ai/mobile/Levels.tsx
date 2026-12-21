/* private-and-sovereign-ai · mobile · section "levels". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Levels() {
  return (
    <section className="s wh" id="levels" data-ch="Three ways to run AI">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.levels.threeWaysToRun}
          </span>
          <h2 className="h2 kt">{c.levels.notEveryUseCase}
          </h2>
          <p className="ld rv">{c.levels.theRightSetupDepends}
          </p>
        </div>{" "}
        <div className="ucm-w rv">
          <p className="ucm-l">{c.levels.pickAUseCase}
          </p>
          <div className="ucm-b" id="ucmB">
            <button type="button" className="ucm" data-l="0" aria-pressed="false">{c.levels.salesFollowUpsIn}
            </button>
            <button type="button" className="ucm" data-l="0" aria-pressed="false">{c.levels.marketingContent}
            </button>
            <button type="button" className="ucm" data-l="0" aria-pressed="false">{c.levels.supportOnPublicProduct}
            </button>
            <button type="button" className="ucm" data-l="1" aria-pressed="false">{c.levels.contractReview}
            </button>
            <button type="button" className="ucm" data-l="1" aria-pressed="false">{c.levels.loanAndKYCDocuments}
            </button>
            <button type="button" className="ucm" data-l="1" aria-pressed="false">{c.levels.hRAndPayrollQuestions}
            </button>
            <button type="button" className="ucm" data-l="2" aria-pressed="false">{c.levels.patientRecords}
            </button>
            <button type="button" className="ucm" data-l="2" aria-pressed="false">{c.levels.governmentAndDefenceData}
            </button>
            <button type="button" className="ucm" data-l="2" aria-pressed="false">{c.levels.aPlantWithNo}
            </button>
          </div>
          <p className="ucm-n">{c.levels.usuallyNotAlwaysWe}
          </p>
        </div>{" "}
        <div className="lvs-seg rv" role="tablist" aria-label={c.top.setup} id="lvsSeg">
          <button type="button" role="tab" aria-selected="true" data-l="0">
            <small>{c.levels.option1}
            </small>
            <span>{c.top.secureCloud}
            </span>
          </button>
          <button type="button" role="tab" aria-selected="false" data-l="1">
            <small>{c.levels.option2}
            </small>
            <span>{c.top.privateCloud}
            </span>
          </button>
          <button type="button" role="tab" aria-selected="false" data-l="2">
            <small>{c.levels.option3}
            </small>
            <span>{c.top.onPremise}
            </span>
          </button>
        </div>{" "}
        <div className="lvm" id="lvm">
          <article className="lvm-c on" data-l="0">
            <p className="lvm-k">
              <small>{c.levels.option1}
              </small>
            </p>
            <h3>{c.levels.secureCloudAI}
            </h3>{" "}
            <p className="lvm-f">{c.levels.leadingModelsFromOpenAI}
            </p>{" "}
            <dl className="lvm-r">
              <div>
                <dt>{c.levels.goodFor}
                </dt>
                <dd>{c.levels.salesAndCRMWork}
                </dd>
              </div>
              <div>
                <dt>{c.levels.commonIn}
                </dt>
                <dd>{c.levels.everyIndustryForEveryday}
                </dd>
              </div>
              <div>
                <dt>{c.levels.whereTheAIRuns}
                </dt>
                <dd>{c.levels.theProvidersCloudIn}
                </dd>
              </div>
              <div>
                <dt>{c.levels.whoCanSeeYour}
                </dt>
                <dd>{c.levels.yourTeamTheProvider}
                </dd>
              </div>
              <div>
                <dt>{c.levels.aIModels}
                </dt>
                <dd>{c.levels.theLeadingClosedModels}
                </dd>
              </div>
              <div>
                <dt>{c.levels.cost}
                </dt>
                <dd>{c.levels.payPerUseCheapest}
                </dd>
              </div>
              <div>
                <dt>{c.levels.timeToGoLive}
                </dt>
                <dd>{c.levels.fastest}
                </dd>
              </div>
              <div>
                <dt>{c.levels.theTradeOff}
                </dt>
                <dd>{c.levels.theProvidersHomeLaws}
                </dd>
              </div>
            </dl>{" "}
            <a className="tl" href="#contact">
              <span>{c.levels.askAboutSecureCloud}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </article>
          <article className="lvm-c" data-l="1">
            <p className="lvm-k">
              <small>{c.levels.option2}
              </small>
            </p>
            <h3>{c.levels.privateAI}
            </h3>{" "}
            <p className="lvm-f">{c.levels.aIModelsRunInside}
            </p>{" "}
            <dl className="lvm-r">
              <div>
                <dt>{c.levels.goodFor}
                </dt>
                <dd>{c.levels.contractReviewHRAnd}
                </dd>
              </div>
              <div>
                <dt>{c.levels.commonIn}
                </dt>
                <dd>{c.levels.fintechInsuranceLegalHR}
                </dd>
              </div>
              <div>
                <dt>{c.levels.whereTheAIRuns}
                </dt>
                <dd>{c.levels.yourOwnAccountOn}
                </dd>
              </div>
              <div>
                <dt>{c.levels.whoCanSeeYour}
                </dt>
                <dd>{c.levels.yourTeamTheCloud}
                </dd>
              </div>
              <div>
                <dt>{c.levels.aIModels}
                </dt>
                <dd>{c.levels.mostLeadingModelsThrough}
                </dd>
              </div>
              <div>
                <dt>{c.levels.cost}
                </dt>
                <dd>{c.levels.payPerUseOr}
                </dd>
              </div>
              <div>
                <dt>{c.levels.timeToGoLive}
                </dt>
                <dd>{c.levels.aLittleLonger}
                </dd>
              </div>
              <div>
                <dt>{c.levels.theTradeOff}
                </dt>
                <dd>{c.levels.theCloudCompanysHome}
                </dd>
              </div>
            </dl>{" "}
            <a className="tl" href="#contact">
              <span>{c.levels.askAboutPrivateCloud}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </article>
          <article className="lvm-c" data-l="2">
            <p className="lvm-k">
              <small>{c.levels.option3}
              </small>
            </p>
            <h3>{c.levels.sovereignAI}
            </h3>{" "}
            <p className="lvm-f">{c.levels.everythingRunsOnYour}
            </p>{" "}
            <dl className="lvm-r">
              <div>
                <dt>{c.levels.goodFor}
                </dt>
                <dd>{c.levels.patientRecordsBankingAnd}
                </dd>
              </div>
              <div>
                <dt>{c.levels.commonIn}
                </dt>
                <dd>{c.levels.healthcareBankingGovernmentAnd}
                </dd>
              </div>
              <div>
                <dt>{c.levels.whereTheAIRuns}
                </dt>
                <dd>{c.levels.yourOwnServersIn}
                </dd>
              </div>
              <div>
                <dt>{c.levels.whoCanSeeYour}
                </dt>
                <dd>{c.levels.onlyYourTeamAnd}
                </dd>
              </div>
              <div>
                <dt>{c.levels.aIModels}
                </dt>
                <dd>{c.levels.openModelsSuchAs}
                </dd>
              </div>
              <div>
                <dt>{c.levels.cost}
                </dt>
                <dd>{c.levels.serversUpFrontCan}
                </dd>
              </div>
              <div>
                <dt>{c.levels.timeToGoLive}
                </dt>
                <dd>{c.levels.longestDependsOnHardware}
                </dd>
              </div>
              <div>
                <dt>{c.levels.theTradeOff}
                </dt>
                <dd>{c.levels.highestUpfrontCostAnd}
                </dd>
              </div>
            </dl>{" "}
            <a className="tl" href="#contact">
              <span>{c.levels.askAboutOnPremise}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </article>
        </div>{" "}
        <div className="lvm-all rv">
          <p>{c.levels.builtInWhicheverYou}
          </p>
          <ul>
            <li>
              <span className="svm-tk">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.levels.staffOnlyGetAnswers}
            </li>
            <li>
              <span className="svm-tk">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.levels.personalDetailsHiddenBefore}
            </li>
            <li>
              <span className="svm-tk">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.levels.everyQuestionAndAnswer}
            </li>
            <li>
              <span className="svm-tk">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.levels.testedForAttacksAnd}
            </li>
          </ul>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
