/* trust-and-security · single · section "answers". Words live in src/content/pages/trust-and-security.ts. */
import { content } from '@/content/pages/trust-and-security';

const c = content.sections;

export default function Answers() {
  return (
    <section className="ab-band" id="answers">{" "}
      <div className="ab-w">{" "}
        <div data-rv="" className="ts-ah">
          <span className="ab-k eb">{c.answers.securityQuestionnaire}
          </span>
          <h2 className="ab-h2 h2">{c.answers.theQuestionsYourSecurity}
          </h2>{" "}
          <p className="ab-intro st-lead">{c.answers.the20QuestionsThat}
          </p>
        </div>{" "}
        <div className="ts-q" data-rv="">{" "}
          <div className="ts-q-hd">
            <div>
              <p className="ts-q-t">{c.answers.vendorSecurityReview}
              </p>
              <p className="ts-q-s">{c.answers.answeredByRokkunReviewed}
              </p>
            </div>{" "}
            <div className="ts-q-pr">
              <p>
                <b id="tsQn">{c.answers.s20}
                </b>{" "}{c.answers.of20Answered}
              </p>
              <span className="ts-q-bar" aria-hidden="true">
                <i />
              </span>
            </div>
          </div>{" "}
          <div className="ts-q-tabs" role="tablist" aria-label={c.answers.questionGroups} id="tsQt">
            <button type="button" role="tab" id="tsQt0" aria-selected="true" tabIndex={0} aria-controls="tsQp0" className="on">{c.answers.people}
              <span>{"4"}
              </span>
            </button>
            <button type="button" role="tab" id="tsQt1" aria-selected="false" tabIndex={-1} aria-controls="tsQp1" className="">{c.answers.codeAndIP}
              <span>{"4"}
              </span>
            </button>
            <button type="button" role="tab" id="tsQt2" aria-selected="false" tabIndex={-1} aria-controls="tsQp2" className="">{c.answers.testingAndAudits}
              <span>{"4"}
              </span>
            </button>
            <button type="button" role="tab" id="tsQt3" aria-selected="false" tabIndex={-1} aria-controls="tsQp3" className="">{c.answers.incidents}
              <span>{"4"}
              </span>
            </button>
            <button type="button" role="tab" id="tsQt4" aria-selected="false" tabIndex={-1} aria-controls="tsQp4" className="">{c.answers.contractsAndPrivacy}
              <span>{"4"}
              </span>
            </button>
          </div>{" "}
          <ul className="ts-qp" id="tsQp0" role="tabpanel" aria-labelledby="tsQt0">
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.p1}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.areStaffBackgroundChecked}
                </h4>
                <p>{c.answers.beforeTheyJoinFor}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceHRScreeningRecords}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.p2}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.doesEveryoneSignConfidentiality}
                </h4>
                <p>{c.answers.anNDAAndConfidentiality}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceSignedAgreements}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.p3}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.isThereSecurityTraining}
                </h4>
                <p>{c.answers.whenPeopleJoinAnd}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceTrainingLog}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.p4}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.willWeKnowWho}
                </h4>
                <p>{c.answers.yourTeamIsNamed}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceTeamList}
                </span>
              </div>
            </li>
          </ul>
          <ul className="ts-qp" id="tsQp1" role="tabpanel" aria-labelledby="tsQt1" hidden>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.c1}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.doYouWorkIn}
                </h4>
                <p>{c.answers.whereverYouAllowIt}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceYourAccessLogs}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.c2}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.whoOwnsTheCode}
                </h4>
                <p>{c.answers.allIPIsAssigned}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.youDo}
                </span>
                <span className="ts-ev">{c.answers.evidenceMasterServicesAgreement}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.c3}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.isEveryChangeReviewed}
                </h4>
                <p>{c.answers.aSecondEngineerReviews}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidencePullRequestHistory}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.c4}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.doYouScanFor}
                </h4>
                <p>{c.answers.codeSecretsAndDependency}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceScanResults}
                </span>
              </div>
            </li>
          </ul>
          <ul className="ts-qp" id="tsQp2" role="tabpanel" aria-labelledby="tsQt2" hidden>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.t1}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.doYouTestSecurity}
                </h4>
                <p>{c.answers.securityTestsRunBefore}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceTestReports}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.t2}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.canYouArrangeAn}
                </h4>
                <p>{c.answers.byAnIndependentFirm}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidencePenTestReport}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.t3}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.areYourOwnControls}
                </h4>
                <p>{c.answers.internalAuditsEveryYear}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceAuditCertificates}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.t4}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.willYouSupportOur}
                </h4>
                <p>{c.answers.weCollectTheEvidence}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceEvidencePack}
                </span>
              </div>
            </li>
          </ul>
          <ul className="ts-qp" id="tsQp3" role="tabpanel" aria-labelledby="tsQt3" hidden>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.i1}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.doYouHaveAn}
                </h4>
                <p>{c.answers.aWrittenPlanWith}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceIncidentResponseSummary}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.i2}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.howFastWillYou}
                </h4>
                <p>{c.answers.withinTheTimeSet}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.agreed}
                </span>
                <span className="ts-ev">{c.answers.evidenceYourContract}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.i3}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.doYouHaveA}
                </h4>
                <p>{c.answers.backupsRecoveryStepsAnd}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceContinuitySummary}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.i4}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.willWeSeeWhat}
                </h4>
                <p>{c.answers.youGetAWritten}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceIncidentReport}
                </span>
              </div>
            </li>
          </ul>
          <ul className="ts-qp" id="tsQp4" role="tabpanel" aria-labelledby="tsQt4" hidden>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.l1}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.willYouSignOur}
                </h4>
                <p>{c.answers.beforeAnyDataOr}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceSignedNDA}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.l2}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.willYouSignA}
                </h4>
                <p>{c.answers.whereverWeProcessPersonal}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceDPA}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.l3}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.willYouSignA2}
                </h4>
                <p>{c.answers.forUSHealthData}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceBAA}
                </span>
              </div>
            </li>
            <li className="ts-qr">
              <span className="ts-qn">{c.answers.l4}
              </span>
              <div className="ts-qq">
                <h4>{c.answers.canWeSeeYour}
                </h4>
                <p>{c.answers.aListOfThe}
                </p>
              </div>
              <div className="ts-qa">
                <span className="ts-yes">
                  <i className="ts-tk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.answers.yes}
                </span>
                <span className="ts-ev">{c.answers.evidenceSubprocessorList}
                </span>
              </div>
            </li>
          </ul>{" "}
        </div>{" "}
        <div className="ts-foot">
          <p>{c.answers.haveYourOwnQuestionnaire}
          </p>
          <a className="ab-lk" href="#review">
            <span>{c.answers.sendYourQuestionnaire}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
