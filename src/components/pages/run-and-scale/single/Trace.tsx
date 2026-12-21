/* run-and-scale · single · section "trace". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Trace() {
  return (
    <section className="sec grey" id="trace">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div style={{ "maxWidth": "720px" }}>
            <p className="eb" data-rv="">{c.build.continuousImprovement}
            </p>
            <h2 className="h2" data-rv="">{c.trace.everyRunIsRecorded}
            </h2>
          </div>{" "}
          <p data-rv="">{c.trace.tracingStartsInThe}
          </p>
        </div>{" "}
        <div className="tw" id="tw">{" "}
          <div className="tw-c card">{" "}
            <div className="tw-h">
              <div>
                <span>{c.trace.exampleTrace}
                </span>
                <b>{c.trace.referralIntakeHealthcare}
                </b>
              </div>
              <em>{c.top.rUN30418}
              </em>
            </div>{" "}
            <div className="tw-ax" aria-hidden="true">
              <span>{c.trace.s0s}
              </span>
              <span>{c.trace.time}
              </span>
              <span>{c.trace.end}
              </span>
            </div>{" "}
            <ol className="tw-l" role="tablist" aria-label={c.trace.stepsInOneTraced}>
              <li>
                <button role="tab" className="tw-r" aria-selected="false" style={{ "--i": "0", "--a": "0%", "--b": "2%" }}>
                  <span className="tw-n">
                    <b>{c.trace.referralReceived}
                    </b>
                    <span className="tw-tag t-in">{c.trace.input}
                    </span>
                  </span>
                  <span className="tw-bar">
                    <i />
                  </span>
                  <span className="tw-t">{c.trace.s02s}
                  </span>
                </button>
              </li>
              <li>
                <button role="tab" className="tw-r" aria-selected="false" style={{ "--i": "1", "--a": "2%", "--b": "38%" }}>
                  <span className="tw-n">
                    <b>{c.trace.documentsRead}
                    </b>
                    <span className="tw-tag t-doc">{c.trace.documentAI}
                    </span>
                  </span>
                  <span className="tw-bar">
                    <i />
                  </span>
                  <span className="tw-t">{c.trace.s31s}
                  </span>
                </button>
              </li>
              <li>
                <button role="tab" className="tw-r" aria-selected="false" style={{ "--i": "2", "--a": "38%", "--b": "41%" }}>
                  <span className="tw-n">
                    <b>{c.trace.insurerRulesChecked}
                    </b>
                    <span className="tw-tag t-rules">{c.trace.rules}
                    </span>
                  </span>
                  <span className="tw-bar">
                    <i />
                  </span>
                  <span className="tw-t">{c.trace.s01s}
                  </span>
                </button>
              </li>
              <li>
                <button role="tab" className="tw-r fix" aria-selected="false" style={{ "--i": "3", "--a": "41%", "--b": "58%" }}>
                  <span className="tw-n">
                    <b>{c.trace.specialistMatched}
                    </b>
                    <span className="tw-tag t-ml">{c.trace.model}
                    </span>
                  </span>
                  <span className="tw-bar">
                    <i />
                  </span>
                  <span className="tw-t">{c.trace.s14s}
                  </span>
                </button>
              </li>
              <li>
                <button role="tab" className="tw-r hum" aria-selected="false" style={{ "--i": "4", "--a": "58%", "--b": "86%" }}>
                  <span className="tw-n">
                    <b>{c.trace.staffReview}
                    </b>
                    <span className="tw-tag t-hitl">{c.trace.person}
                    </span>
                  </span>
                  <span className="tw-bar">
                    <i />
                  </span>
                  <span className="tw-t">{c.trace.review}
                  </span>
                </button>
              </li>
              <li>
                <button role="tab" className="tw-r" aria-selected="false" style={{ "--i": "5", "--a": "86%", "--b": "97%" }}>
                  <span className="tw-n">
                    <b>{c.trace.slotBooked}
                    </b>
                    <span className="tw-tag t-tool">{c.trace.toolCRM}
                    </span>
                  </span>
                  <span className="tw-bar">
                    <i />
                  </span>
                  <span className="tw-t">{c.trace.s08s}
                  </span>
                </button>
              </li>
            </ol>{" "}
            <p className="tw-f">
              <span>{c.trace.s6Steps56s}
              </span>
              <span className="tw-fx">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <circle cx="8" cy="5" r="2.5" />
                  <path d="M3 14c.6-2.8 2.6-4.3 5-4.3s4.4 1.5 5 4.3" />
                  <path d="M10.8 11.6l1.3 1.3 2.4-2.6" />
                </svg>{c.trace.s1Correction}
              </span>
            </p>{" "}
          </div>{" "}
          <div className="tw-d" id="twD" aria-live="polite">{" "}
            <div className="tw-p" data-i="0">
              <span className="tw-pk">{c.trace.step01Input}
              </span>
              <h3>{c.trace.referralReceived}
              </h3>
              <dl>
                <dt>{c.trace.in}
                </dt>
                <dd>{c.trace.referralLetterAndPatient}
                </dd>
                <dt>{c.trace.out}
                </dt>
                <dd>{c.trace.intakeRecordCreated}
                </dd>
              </dl>
              <p>{c.trace.theStartingPointEvery}
              </p>
            </div>
            <div className="tw-p" data-i="1">
              <span className="tw-pk">{c.trace.step02DocumentAI}
              </span>
              <h3>{c.trace.documentsRead}
              </h3>
              <dl>
                <dt>{c.trace.in}
                </dt>
                <dd>{c.trace.referralLetterTwoPages}
                </dd>
                <dt>{c.trace.out}
                </dt>
                <dd>{c.trace.s12FieldsExtractedEach}
                </dd>
              </dl>
              <p>{c.trace.showsWhichPageEach}
              </p>
            </div>
            <div className="tw-p" data-i="2">
              <span className="tw-pk">{c.trace.step03Rules}
              </span>
              <h3>{c.trace.insurerRulesChecked}
              </h3>
              <dl>
                <dt>{c.trace.in}
                </dt>
                <dd>{c.trace.insurerPlanAndProcedure}
                </dd>
                <dt>{c.trace.out}
                </dt>
                <dd>{c.trace.coveredPreApprovalNot}
                </dd>
              </dl>
              <p>{c.trace.aRuleNotA}
              </p>
            </div>
            <div className="tw-p on" data-i="3">
              <span className="tw-pk">{c.trace.step04Model}
              </span>
              <h3>{c.trace.specialistMatched}
              </h3>
              <dl>
                <dt>{c.trace.in}
                </dt>
                <dd>{c.trace.extractedHistoryAndReason}
                </dd>
                <dt>{c.trace.out}
                </dt>
                <dd>{c.trace.suggestedGeneralCardiology}
                </dd>
              </dl>
              <p>{c.trace.theStepStaffCorrected}
              </p>
            </div>
            <div className="tw-p" data-i="4">
              <span className="tw-pk">{c.trace.step05Person}
              </span>
              <h3>{c.trace.staffReview}
              </h3>
              <dl>
                <dt>{c.trace.in}
                </dt>
                <dd>{c.trace.suggestedSpecialistAndThe}
                </dd>
                <dt>{c.trace.out}
                </dt>
                <dd>{c.trace.changedToElectrophysiologyReason}
                </dd>
              </dl>
              <p>{c.trace.theCorrectionIsLinked}
              </p>
              <div className="tw-chips">
                <span className="tw-c1">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.trace.addedToTheTest}
                </span>
                <span className="tw-c2">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8a5 5 0 0 1 8.7-3.4M13 8a5 5 0 0 1-8.7 3.4" />
                    <path d="M11.9 1.9v2.9H9M4.1 14.1v-2.9H7" />
                  </svg>{c.trace.trainingSignal}
                </span>
              </div>
            </div>
            <div className="tw-p" data-i="5">
              <span className="tw-pk">{c.trace.step06ToolCRM}
              </span>
              <h3>{c.trace.slotBooked}
              </h3>
              <dl>
                <dt>{c.trace.in}
                </dt>
                <dd>{c.trace.specialistLocationAndUrgency}
                </dd>
                <dt>{c.trace.out}
                </dt>
                <dd>{c.trace.appointmentBookedPatientNotified}
                </dd>
              </dl>
              <p>{c.trace.aWriteToYour}
              </p>
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className="lpx" id="lpx">
          <p className="lpx-h">
            <b>{c.trace.theImprovementLoop}
            </b>
            <span>{c.trace.runsForEverySystem}
            </span>
          </p>
          <div className="lpx-tr" aria-hidden="true">
            <i />
          </div>
          <ol>
            <li>
              <small>{"01"}
              </small>
              <b>{c.trace.traceTheRun}
              </b>
              <span>{c.trace.everyStepWithIts}
              </span>
            </li>
            <li>
              <small>{"02"}
              </small>
              <b>{c.trace.findTheCause}
              </b>
              <span>{c.trace.dataRetrievalModelIntegration}
              </span>
            </li>
            <li>
              <small>{"03"}
              </small>
              <b>{c.trace.turnItIntoA}
              </b>
              <span>{c.trace.eachCorrectionIsChecked}
              </span>
            </li>
            <li>
              <small>{"04"}
              </small>
              <b>{c.trace.pickTheFix}
              </b>
              <span>{c.trace.aPromptChangeRouting}
              </span>
            </li>
            <li>
              <small>{"05"}
              </small>
              <b>{c.trace.release}
              </b>
              <span>{c.trace.aPersonSignsOff}
              </span>
            </li>
          </ol>
        </div>{" "}
        <div className="evd" data-rv="">
          <span className="evd-k">{c.trace.publishedResearchNotA}
          </span>
          <p>{c.trace.inAnNVIDIAStudy}{" "}
            <b>{c.trace.s96Accuracy}
            </b>{c.trace.a}{" "}
            <b>{c.trace.s10Smaller}
            </b>{" "}{c.trace.modelAnd}{" "}
            <b>{c.trace.s70LowerLatency}
            </b>{c.trace.thisIsThePayoff}{" "}
            <a className="ul" href="https://arxiv.org/abs/2510.27051" style={{ "color": "var(--acc)" }}>{c.trace.arXiv2025}
            </a>
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
