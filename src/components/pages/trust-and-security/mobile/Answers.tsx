/* trust-and-security · mobile · section "answers": the questionnaire as one sheet; each group opens in place. Words live in src/content/pages/trust-and-security.ts. */
import { OpenRow } from '@/components/shared/OpenRows';
import { content } from '@/content/pages/trust-and-security';
import { aboutPhone as t } from '@/content/site/about-phone';

const a = content.sections.answers;

/** Each question: number, question, answer, short answer, evidence. */
const groups = [
  { name: a.people, questions: [
    [a.p1, a.areStaffBackgroundChecked, a.beforeTheyJoinFor, a.yes, a.evidenceHRScreeningRecords],
    [a.p2, a.doesEveryoneSignConfidentiality, a.anNDAAndConfidentiality, a.yes, a.evidenceSignedAgreements],
    [a.p3, a.isThereSecurityTraining, a.whenPeopleJoinAnd, a.yes, a.evidenceTrainingLog],
    [a.p4, a.willWeKnowWho, a.yourTeamIsNamed, a.yes, a.evidenceTeamList],
  ] },
  { name: a.codeAndIP, questions: [
    [a.c1, a.doYouWorkIn, a.whereverYouAllowIt, a.yes, a.evidenceYourAccessLogs],
    [a.c2, a.whoOwnsTheCode, a.allIPIsAssigned, a.youDo, a.evidenceMasterServicesAgreement],
    [a.c3, a.isEveryChangeReviewed, a.aSecondEngineerReviews, a.yes, a.evidencePullRequestHistory],
    [a.c4, a.doYouScanFor, a.codeSecretsAndDependency, a.yes, a.evidenceScanResults],
  ] },
  { name: a.testingAndAudits, questions: [
    [a.t1, a.doYouTestSecurity, a.securityTestsRunBefore, a.yes, a.evidenceTestReports],
    [a.t2, a.canYouArrangeAn, a.byAnIndependentFirm, a.yes, a.evidencePenTestReport],
    [a.t3, a.areYourOwnControls, a.internalAuditsEveryYear, a.yes, a.evidenceAuditCertificates],
    [a.t4, a.willYouSupportOur, a.weCollectTheEvidence, a.yes, a.evidenceEvidencePack],
  ] },
  { name: a.incidents, questions: [
    [a.i1, a.doYouHaveAn, a.aWrittenPlanWith, a.yes, a.evidenceIncidentResponseSummary],
    [a.i2, a.howFastWillYou, a.withinTheTimeSet, a.agreed, a.evidenceYourContract],
    [a.i3, a.doYouHaveA, a.backupsRecoveryStepsAnd, a.yes, a.evidenceContinuitySummary],
    [a.i4, a.willWeSeeWhat, a.youGetAWritten, a.yes, a.evidenceIncidentReport],
  ] },
  { name: a.contractsAndPrivacy, questions: [
    [a.l1, a.willYouSignOur, a.beforeAnyDataOr, a.yes, a.evidenceSignedNDA],
    [a.l2, a.willYouSignA, a.whereverWeProcessPersonal, a.yes, a.evidenceDPA],
    [a.l3, a.willYouSignA2, a.forUSHealthData, a.yes, a.evidenceBAA],
    [a.l4, a.canWeSeeYour, a.aListOfThe, a.yes, a.evidenceSubprocessorList],
  ] },
];

export default function Answers() {
  return (
    <section className="ab-band" id="answers">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{a.securityQuestionnaire}</span>
            <h2 className="ab-h2 h2">{a.theQuestionsYourSecurity}</h2>
          </div>
          <p className="ab-intro st-lead">{a.the20QuestionsThat}</p>
        </div>
        <div className="tm-q" id="tmQ">
          <div className="hd">
            <h3>{a.vendorSecurityReview}</h3>
            <p>{a.answeredByRokkunReviewed}</p>
            <p className="n"><b data-to="20">{a.s20}</b> {a.of20Answered}</p>
            <i className="bar" aria-hidden="true"><i /></i>
          </div>
          <div className="bd">
            {groups.map((g, i) => (
              <OpenRow key={g.name} group="tm-q" n={`0${i + 1}`} title={g.name} tag={t.answered} open={i === 0}>
                <ul>
                  {g.questions.map(([no, q, text, short, evidence]) => (
                    <li key={no}>
                      <h4>{q}</h4>
                      <p>{text}</p>
                      <p className="e">
                        <span className="ts-yes"><i className="ts-tk" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></i>{short}</span>
                        <span>{evidence}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </OpenRow>
            ))}
          </div>
        </div>
        <div className="ts-foot">
          <p>{a.haveYourOwnQuestionnaire}</p>
          <a className="ab-lk" href="#review"><span>{a.sendYourQuestionnaire}</span> <b aria-hidden="true">{'→'}</b></a>
        </div>
      </div>
    </section>
  );
}
