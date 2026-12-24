/* cybersecurity-ai-security · desktop · section "trust". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';
import SvgTmReal472d4f73 from '@/components/graphics/SvgTmReal472d4f73';

const c = content.sections;

export default function Trust() {
  return (
    <section className="sec" id="trust">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.trust.aIGovernanceAndAssurance}
            </p>
            <h2 className="h2" data-rv="">{c.trust.proofYourAIIs}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.trust.wePartnerWithTrustModel}
          </p>
        </div>{" "}
        <div className="tm" id="tm">{" "}
          <div className="tm-lock" data-rv="">
            <div className="tm-who">
              <span className="tm-k">{c.exposure.inPartnershipWith}
              </span>
              <a className="tm-lg" href="https://trustmodel.ai" target="_blank" rel="noopener" aria-label={c.trust.trustModelAiOpensIn}>
                <span className="tm-wm" aria-hidden="true">
                  <SvgTmReal472d4f73 />
                </span>
              </a>
            </div>
            <ol className="tm-st" data-stagger="">
              <li>
                <small>{"01"}
                </small>
                <b>{c.trust.weBuildAndSecure}
                </b>
                <span>{c.trust.guardrailsPermissionsAndRed}
                </span>
              </li>
              <li>
                <small>{"02"}
                </small>
                <b>{c.trust.trustModelTestsAndScores}
                </b>
                <span>{c.trust.anIndependentTrustScore}
                </span>
              </li>
              <li>
                <small>{"03"}
                </small>
                <b>{c.trust.youShowTheProof}
                </b>
                <span>{c.trust.auditReadyReportsMapped}
                </span>
              </li>
            </ol>
          </div>{" "}
          <div className="tm-g">{" "}
            <div className="tm-lf" data-rv="">
              <div className="tm-sw st-sw" role="tablist" aria-label={c.trust.whoItIsFor}>
                <button type="button" className="on" role="tab" id="tmt0" aria-selected="true" tabIndex={0} aria-controls="tmp0" data-k="0">{c.trust.forStartups}
                </button>
                <button type="button" className="" role="tab" id="tmt1" aria-selected="false" tabIndex={-1} aria-controls="tmp1" data-k="1">{c.trust.forEnterprises}
                </button>
              </div>
              <div className="tm-ps">
                <div className="tm-p on" id="tmp0" role="tabpanel" aria-labelledby="tmt0">
                  <h3>{c.trust.showBuyersYourAI}
                  </h3>
                  <ul className="tm-ul">
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.trust.aTrustScoreFor}
                      </span>
                    </li>
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.trust.evaluationInYourRelease}
                      </span>
                    </li>
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.trust.liveMonitoringOfAnswers}
                      </span>
                    </li>
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.trust.reportsMappedToThe}
                      </span>
                    </li>
                  </ul>
                  <p className="tm-lk">
                    <a href="#redteam" className="lk">
                      <span>{c.trust.seeHowWeRed}
                      </span>{" "}
                      <b aria-hidden="true">{"→"}
                      </b>
                    </a>
                  </p>
                </div>
                <div className="tm-p" id="tmp1" role="tabpanel" aria-labelledby="tmt1" hidden>
                  <h3>{c.trust.governEveryAISystem}
                  </h3>
                  <ul className="tm-ul">
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.trust.oneViewOfYour}
                      </span>
                    </li>
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.trust.continuousMonitoringForDrift}
                      </span>
                    </li>
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.trust.policyChecksOnAn}
                      </span>
                    </li>
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.trust.evidenceForAuditAnd}
                      </span>
                    </li>
                  </ul>
                  <p className="tm-lk">
                    <a href="/ai-transformation/run-and-scale" className="lk">
                      <span>{c.trust.seeHowEnterprisesRun}
                      </span>{" "}
                      <b aria-hidden="true">{"→"}
                      </b>
                    </a>
                  </p>
                </div>
              </div>
              <p className="tm-n">{c.trust.trustModelIsAnIndependent}
              </p>
            </div>{" "}
            <div className="tm-rt" data-rv="">
              <div className="tm-sm" role="img" aria-label={c.trust.illustrationASampleTrust}>
                <p className="dv-h tm-sh">
                  <span>{c.trust.supportAgentSample}
                  </span>
                </p>
                <div className="tm-top">
                  <div className="tm-ring">
                    <svg viewBox="0 0 84 84" aria-hidden="true">
                      <circle cx="42" cy="42" r="34" className="tm-rt" />
                      <circle cx="42" cy="42" r="34" className="tm-rf" style={{ "--c": "213.6", "--v": "85" }} />
                      <defs>
                        <linearGradient id="tmG" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0" stopColor="#143DB2" />
                          <stop offset=".5" stopColor="#2653D5" />
                          <stop offset="1" stopColor="#386AF8" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <b>{c.trust.s85}
                    </b>
                  </div>
                  <p>
                    <b>{c.trust.trustScore}
                    </b>
                    <span>{c.trust.tenDimensionsScoredIndependently}
                    </span>
                  </p>
                </div>
                <ul className="tm-bars">
                  <li style={{ "--i": "0" }}>
                    <span>{c.trust.safety}
                    </span>
                    <i>
                      <em style={{ "--w": "92%" }} />
                    </i>
                    <b>{c.trust.s92}
                    </b>
                  </li>
                  <li style={{ "--i": "1" }}>
                    <span>{c.trust.privacy}
                    </span>
                    <i>
                      <em style={{ "--w": "88%" }} />
                    </i>
                    <b>{c.trust.s88}
                    </b>
                  </li>
                  <li style={{ "--i": "2" }}>
                    <span>{c.trust.accuracy}
                    </span>
                    <i>
                      <em style={{ "--w": "84%" }} />
                    </i>
                    <b>{c.trust.s84}
                    </b>
                  </li>
                  <li style={{ "--i": "3" }}>
                    <span>{c.trust.robustness}
                    </span>
                    <i>
                      <em style={{ "--w": "79%" }} />
                    </i>
                    <b>{c.trust.s79}
                    </b>
                  </li>
                  <li style={{ "--i": "4" }}>
                    <span>{c.trust.fairness}
                    </span>
                    <i>
                      <em style={{ "--w": "90%" }} />
                    </i>
                    <b>{c.trust.s90}
                    </b>
                  </li>
                  <li style={{ "--i": "5" }}>
                    <span>{c.trust.transparency}
                    </span>
                    <i>
                      <em style={{ "--w": "81%" }} />
                    </i>
                    <b>{c.trust.s81}
                    </b>
                  </li>
                  <li style={{ "--i": "6" }}>
                    <span>{c.trust.reliability}
                    </span>
                    <i>
                      <em style={{ "--w": "86%" }} />
                    </i>
                    <b>{c.exposure.s86}
                    </b>
                  </li>
                  <li style={{ "--i": "7" }}>
                    <span>{c.trust.explainability}
                    </span>
                    <i>
                      <em style={{ "--w": "74%" }} />
                    </i>
                    <b>{c.trust.s74}
                    </b>
                  </li>
                  <li style={{ "--i": "8" }}>
                    <span>{c.trust.accountability}
                    </span>
                    <i>
                      <em style={{ "--w": "83%" }} />
                    </i>
                    <b>{c.trust.s83}
                    </b>
                  </li>
                  <li style={{ "--i": "9" }}>
                    <span>{c.trust.compliance}
                    </span>
                    <i>
                      <em style={{ "--w": "89%" }} />
                    </i>
                    <b>{c.trust.s89}
                    </b>
                  </li>
                </ul>
              </div>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
