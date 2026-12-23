/* cybersecurity-ai-security · mobile · section "offer". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threeWaysInFrom}
          </h2>
          <p className="ld rv">{c.offer.secureTheProductYou}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01SecureThe}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.problem.secureTheProduct}
            </span>
            <span className="fs">{c.offer.product}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.productSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.secretsOutOfThe}
                  </b>
                </div>
                <em className="n">{c.offer.fixed}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.scanningOnEveryPull}
                  </b>
                </div>
                <em className="n">{c.offer.fixed}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.adminAccessCutBack}
                  </b>
                </div>
                <em className="s">{c.offer.next}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.penTestFindings}
                  </b>
                </div>
                <em className="l">{c.offer.later}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.shippingFastWithSecurity}
            </h3>
            <p>{c.offer.weFindWhatAn}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.anAttackSurfaceReview}
                  </li>
                  <li>{c.offer.secretsDependenciesAndCode}
                  </li>
                  <li>{c.offer.singleSignOnLeast}
                  </li>
                  <li>{c.offer.fixesForPenetrationTest}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.fewerOpenGaps}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.securityInCI}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.clearOwners}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.tech.semgrep}
              </i>
              <i>{c.tech.snyk}
              </i>
              <i>{c.tech.gitHubAdvancedSecurity}
              </i>
              <i>{c.tech.wiz}
              </i>
              <i>{c.tech.cloudflare}
              </i>
              <i>{c.tech.okta}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutSecuringYour}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02SecureYour}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.problem.secureYourAI}
            </span>
            <span className="fs">{c.offer.aI}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.aISecuritySample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.promptInjectionTests}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "100%" }} />
                </i>
                <em className="s">{c.offer.s100}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.outputGuardrails}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "70%" }} />
                </i>
                <em className="s">{c.offer.s70}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.agentPermissions}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "40%" }} />
                </i>
                <em className="s">{c.offer.s40}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.addingAnLLMFeature}
            </h3>
            <p>{c.offer.weAttackYourAI}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.redTeamingForPrompt}
                  </li>
                  <li>{c.offer.guardrailsOnWhatGoes}
                  </li>
                  <li>{c.offer.agentsLimitedToThe}
                  </li>
                  <li>{c.offer.securityTestsThatRun}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.aITestedOnPurpose}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.agentsWithLimits}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.evidenceForBuyers}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.tech.trustModel}
              </i>
              <i>{c.tech.garak}
              </i>
              <i>{c.tech.pyRIT}
              </i>
              <i>{c.tech.promptfoo}
              </i>
              <i>{c.tech.neMoGuardrails}
              </i>
              <i>{c.offer.langfuse}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutAIRed}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03PassThe}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.problem.passTheSecurityReview}
            </span>
            <span className="fs">{c.offer.review}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.buyerQuestionnaireSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.sSOAndMFAFor}
                  </b>
                </div>
                <em className="w">{c.offer.gap}
                </em>
                <em className="n">{c.offer.ready}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.backupRestoreTested}
                  </b>
                </div>
                <em className="w">{c.offer.gap}
                </em>
                <em className="n">{c.offer.ready}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.noAITrainingOn}
                  </b>
                </div>
                <em className="w">{c.offer.gap}
                </em>
                <em className="n">{c.offer.ready}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.sOC2OrISO}
                  </b>
                </div>
                <em className="w">{c.offer.gap}
                </em>
                <em className="n">{c.offer.ready}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.aLargeCustomerJust}
            </h3>
            <p>{c.offer.wePutTheControls}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.aGapReviewAgainst}
                  </li>
                  <li>{c.offer.controlsAndPoliciesThat}
                  </li>
                  <li>{c.offer.evidenceCollectedAutomaticallyIn}
                  </li>
                  <li>{c.offer.questionnaireAnswersAndA}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.fasterDeals}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.auditReady}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.answersOnFile}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.tech.vanta}
              </i>
              <i>{c.tech.drata}
              </i>
              <i>{c.tech.aWSSecurityHub}
              </i>
              <i>{c.tech.googleWorkspace}
              </i>
              <i>{c.tech.okta}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutASecurity}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
      </div>{" "}
      <div className="w">{" "}
        <div className="ctl tc" data-t="otr">
          <button className="cb" type="button" data-d="-1" aria-label={c.offer.previousPart}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 8H3M7 4L3 8l4 4" />
            </svg>
          </button>
          <button className="cb" type="button" data-d="1" aria-label={c.offer.nextPart}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
          <span className="of">{c.offer.s1Of3}
          </span>
          <span className="dsh" aria-hidden="true">
            <i className="on" />
            <i />
            <i />
          </span>
        </div>{" "}
        <p className="wl-n rv">
          <b>{c.offer.aIFirstEngineerLed}
          </b>{" "}{c.offer.aIScansCodeCloud}
        </p>{" "}
        <div className="lr6 rv">
          <p className="nx6-k">{c.offer.buildingTheAIFeature}
          </p>
          <a className="tl" href="/tech-startups/ai-engineering">
            <span>{c.offer.aIEngineering}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.offer.needTheCloudSet}
          </p>
          <a className="tl" href="/tech-startups/devops-and-cloud-engineering">
            <span>{c.offer.devOpsAndCloudEngineering}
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
