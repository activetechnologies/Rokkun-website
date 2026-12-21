/* private-and-sovereign-ai · desktop · section "levels". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Levels() {
  return (
    <section className="sec" id="levels">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.levels.threeWaysToRun}
            </p>
            <h2 className="h2" data-rv="">{c.levels.notEveryUseCase}
            </h2>
          </div>{" "}
          <p data-rv="">{c.levels.theRightSetupDepends}
          </p>
        </div>{" "}
        <div className="ucs" data-rv="">
          <p className="ucs-l">{c.levels.pickAUseCase}
          </p>
          <div className="ucs-b" id="ucs">
            <button type="button" className="uc" data-c="0" aria-pressed="false">{c.levels.salesFollowUpsIn}
            </button>
            <button type="button" className="uc" data-c="0" aria-pressed="false">{c.levels.marketingContent}
            </button>
            <button type="button" className="uc" data-c="0" aria-pressed="false">{c.levels.supportOnPublicProduct}
            </button>
            <button type="button" className="uc" data-c="1" aria-pressed="false">{c.levels.contractReview}
            </button>
            <button type="button" className="uc" data-c="1" aria-pressed="false">{c.levels.loanAndKYCDocuments}
            </button>
            <button type="button" className="uc" data-c="1" aria-pressed="false">{c.levels.hRAndPayrollQuestions}
            </button>
            <button type="button" className="uc" data-c="2" aria-pressed="false">{c.levels.patientRecords}
            </button>
            <button type="button" className="uc" data-c="2" aria-pressed="false">{c.levels.governmentAndDefenceData}
            </button>
            <button type="button" className="uc" data-c="2" aria-pressed="false">{c.levels.aPlantWithNo}
            </button>
          </div>
          <p className="ucs-n">{c.levels.usuallyNotAlwaysWe}
          </p>
        </div>{" "}
        <div className="lv" id="lv" data-rv="">{" "}
          <table className="lv-t">
            <thead>
              <tr>
                <td>
                  <span className="lv-uh">{c.levels.whatItIs}
                  </span>
                </td>
                <th scope="col" data-c="0">
                  <small>{c.levels.option1}
                  </small>
                  <b>{c.levels.secureCloudAI}
                  </b>
                  <span>{c.levels.leadingModelsFromOpenAI}
                  </span>
                </th>
                <th scope="col" data-c="1">
                  <small>{c.levels.option2}
                  </small>
                  <b>{c.levels.privateAI}
                  </b>
                  <span>{c.levels.aIModelsRunInside}
                  </span>
                </th>
                <th scope="col" data-c="2">
                  <small>{c.levels.option3}
                  </small>
                  <b>{c.levels.sovereignAI}
                  </b>
                  <span>{c.levels.everythingRunsOnYour}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{c.levels.goodFor}
                </th>
                <td data-c="0">{c.levels.salesAndCRMWork}
                </td>
                <td data-c="1">{c.levels.contractReviewHRAnd}
                </td>
                <td data-c="2">{c.levels.patientRecordsBankingAnd}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.levels.commonIn}
                </th>
                <td data-c="0">{c.levels.everyIndustryForEveryday}
                </td>
                <td data-c="1">{c.levels.fintechInsuranceLegalHR}
                </td>
                <td data-c="2">{c.levels.healthcareBankingGovernmentAnd}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.levels.whereTheAIRuns}
                </th>
                <td data-c="0">{c.levels.theProvidersCloudIn}
                </td>
                <td data-c="1">{c.levels.yourOwnAccountOn}
                </td>
                <td data-c="2">{c.levels.yourOwnServersIn}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.levels.whoCanSeeYour}
                </th>
                <td data-c="0">{c.levels.yourTeamTheProvider}
                </td>
                <td data-c="1">{c.levels.yourTeamTheCloud}
                </td>
                <td data-c="2">{c.levels.onlyYourTeamAnd}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.levels.aIModels}
                </th>
                <td data-c="0">{c.levels.theLeadingClosedModels}
                </td>
                <td data-c="1">{c.levels.mostLeadingModelsThrough}
                </td>
                <td data-c="2">{c.levels.openModelsSuchAs}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.levels.cost}
                </th>
                <td data-c="0">{c.levels.payPerUseCheapest}
                </td>
                <td data-c="1">{c.levels.payPerUseOr}
                </td>
                <td data-c="2">{c.levels.serversUpFrontCan}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.levels.timeToGoLive}
                </th>
                <td data-c="0">{c.levels.fastest}
                </td>
                <td data-c="1">{c.levels.aLittleLonger}
                </td>
                <td data-c="2">{c.levels.longestDependsOnHardware}
                </td>
              </tr>
              <tr>
                <th scope="row">{c.levels.theTradeOff}
                </th>
                <td data-c="0">{c.levels.theProvidersHomeLaws}
                </td>
                <td data-c="1">{c.levels.theCloudCompanysHome}
                </td>
                <td data-c="2">{c.levels.highestUpfrontCostAnd}
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td />
                <td data-c="0">
                  <a href="#contact" className="lk">
                    <span>{c.levels.askAboutSecureCloud}
                    </span>{" "}
                    <b aria-hidden="true">{"→"}
                    </b>
                  </a>
                </td>
                <td data-c="1">
                  <a href="#contact" className="lk">
                    <span>{c.levels.askAboutPrivateCloud}
                    </span>{" "}
                    <b aria-hidden="true">{"→"}
                    </b>
                  </a>
                </td>
                <td data-c="2">
                  <a href="#contact" className="lk">
                    <span>{c.levels.askAboutOnPremise}
                    </span>{" "}
                    <b aria-hidden="true">{"→"}
                    </b>
                  </a>
                </td>
              </tr>
            </tfoot>
          </table>{" "}
        </div>{" "}
        <div className="lv-all" data-rv="">
          <p>{c.levels.builtInWhicheverYou}
          </p>
          <ul>
            <li>
              <span className="tk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.levels.staffOnlyGetAnswers}
            </li>
            <li>
              <span className="tk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.levels.personalDetailsHiddenBefore}
            </li>
            <li>
              <span className="tk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.levels.everyQuestionAndAnswer}
            </li>
            <li>
              <span className="tk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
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
