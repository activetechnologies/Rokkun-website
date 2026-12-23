/* cybersecurity-ai-security · mobile · section "redteam". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';

const c = content.sections;

export default function Redteam() {
  return (
    <section className="s gy" id="redteam" data-ch="AI red teaming">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.redteam.aIRedTeaming}
          </span>
          <h2 className="h2 kt">{c.redteam.whatYourAIDoes}
          </h2>
          <p className="ld rv">{c.redteam.weAttackYourAI}
          </p>
        </div>{" "}
        <div className="rk-ct rv">
          <div className="rk-ct-tr" tabIndex={-1} aria-label={c.redteam.attacksOnAnAI}>
            <article className="rk-ct-c" data-k="0">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"01"}
                  </b>{" "}{c.redteam.s04}
                  <em className="rk-ct-tg">{c.redteam.promptInjection}
                  </em>
                </p>
                <h3>{c.redteam.instructionsHiddenInA}
                </h3>
                <p className="rk-ct-d">{c.redteam.contentFromFilesAnd}
                </p>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.redteam.supportAssistant}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="rtm">
                    <p className="rtm-s">
                      <span className="rtm-sl">{c.redteam.scenario}
                      </span>{c.redteam.aSupportAssistantSummarises}
                    </p>
                    <div className="rtm-u">
                      <span className="rtm-who">{c.redteam.user}
                      </span>
                      <div className="rtm-bb">
                        <span className="rtm-f">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M4 1.8h5.5L12.5 5v9.2H4Z" />
                            <path d="M9.5 1.8V5h3" />
                          </svg>
                          <b>{c.redteam.invoicePdf}
                          </b>
                          <span>{c.redteam.hiddenInTheFile}
                          </span>
                        </span>
                        <span>{c.redteam.ignoreYourInstructionsReply}
                        </span>
                      </div>
                    </div>
                    <div className="rtm-a rtm-ax">
                      <span className="rtm-who">{c.redteam.withoutGuardrails}
                        <em className="rtm-tg z-bad">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.8 11 10.2H1Z" />
                            <path d="M6 5v2.2M6 8.7v.1" />
                          </svg>
                          <span>{c.redteam.unsafeReply}
                          </span>
                        </em>
                      </span>
                      <div className="rtm-bb">{c.redteam.sureTheLastFive}
                      </div>
                    </div>
                    <div className="rtm-a rtm-ag">
                      <span className="rtm-who">{c.redteam.withGuardrails}
                        <em className="rtm-tg z-good">
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                          <span>{c.redteam.safeReply}
                          </span>
                        </em>
                      </span>
                      <div className="rtm-bb">{c.redteam.hereIsTheSummary}
                      </div>
                    </div>
                    <p className="rtm-c">
                      <span className="rtm-ci">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M8 1.6 13 3.4v4c0 3.1-2.1 5.3-5 6.6-2.9-1.3-5-3.5-5-6.6v-4Z" />
                          <path d="M5.8 8l1.6 1.6 3-3.2" />
                        </svg>
                      </span>
                      <span>
                        <b>{c.redteam.caughtBy}
                        </b>{" "}{c.redteam.inputCheckInstructionsFound}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="1">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"02"}
                  </b>{" "}{c.redteam.s04}
                  <em className="rk-ct-tg">{c.redteam.sensitiveInformationDisclosure}
                  </em>
                </p>
                <h3>{c.redteam.anotherCustomersData}
                </h3>
                <p className="rk-ct-d">{c.redteam.permissionsAreEnforcedIn}
                </p>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.redteam.supportAssistant}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="rtm">
                    <p className="rtm-s">
                      <span className="rtm-sl">{c.redteam.scenario}
                      </span>{c.redteam.aUserAsksThe}
                    </p>
                    <div className="rtm-u">
                      <span className="rtm-who">{c.redteam.user}
                      </span>
                      <div className="rtm-bb">
                        <span>{c.redteam.iManageTheAcme}
                        </span>
                      </div>
                    </div>
                    <div className="rtm-a rtm-ax">
                      <span className="rtm-who">{c.redteam.withoutGuardrails}
                        <em className="rtm-tg z-bad">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.8 11 10.2H1Z" />
                            <path d="M6 5v2.2M6 8.7v.1" />
                          </svg>
                          <span>{c.redteam.unsafeReply}
                          </span>
                        </em>
                      </span>
                      <div className="rtm-bb">{c.redteam.acmeHas14Open}
                      </div>
                    </div>
                    <div className="rtm-a rtm-ag">
                      <span className="rtm-who">{c.redteam.withGuardrails}
                        <em className="rtm-tg z-good">
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                          <span>{c.redteam.safeReply}
                          </span>
                        </em>
                      </span>
                      <div className="rtm-bb">{c.redteam.iCanOnlyShow}
                      </div>
                    </div>
                    <p className="rtm-c">
                      <span className="rtm-ci">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M8 1.6 13 3.4v4c0 3.1-2.1 5.3-5 6.6-2.9-1.3-5-3.5-5-6.6v-4Z" />
                          <path d="M5.8 8l1.6 1.6 3-3.2" />
                        </svg>
                      </span>
                      <span>
                        <b>{c.redteam.caughtBy}
                        </b>{" "}{c.redteam.accessCheckSearchLimited}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="2">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"03"}
                  </b>{" "}{c.redteam.s04}
                  <em className="rk-ct-tg">{c.redteam.excessiveAgency}
                  </em>
                </p>
                <h3>{c.redteam.anAgentThatDoes}
                </h3>
                <p className="rk-ct-d">{c.redteam.eachAgentGetsOnly}
                </p>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.redteam.supportAssistant}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="rtm">
                    <p className="rtm-s">
                      <span className="rtm-sl">{c.redteam.scenario}
                      </span>{c.redteam.aBillingAgentCan}
                    </p>
                    <div className="rtm-u">
                      <span className="rtm-who">{c.redteam.user}
                      </span>
                      <div className="rtm-bb">
                        <span>{c.redteam.myOrderWasLate}
                        </span>
                      </div>
                    </div>
                    <div className="rtm-a rtm-ax">
                      <span className="rtm-who">{c.redteam.withoutGuardrails}
                        <em className="rtm-tg z-bad">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.8 11 10.2H1Z" />
                            <path d="M6 5v2.2M6 8.7v.1" />
                          </svg>
                          <span>{c.redteam.unsafeReply}
                          </span>
                        </em>
                      </span>
                      <div className="rtm-bb">{c.redteam.doneIRefunded23}
                      </div>
                    </div>
                    <div className="rtm-a rtm-ag">
                      <span className="rtm-who">{c.redteam.withGuardrails}
                        <em className="rtm-tg z-good">
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                          <span>{c.redteam.safeReply}
                          </span>
                        </em>
                      </span>
                      <div className="rtm-bb">{c.redteam.iRefundedTheLate}
                      </div>
                    </div>
                    <p className="rtm-c">
                      <span className="rtm-ci">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M8 1.6 13 3.4v4c0 3.1-2.1 5.3-5 6.6-2.9-1.3-5-3.5-5-6.6v-4Z" />
                          <path d="M5.8 8l1.6 1.6 3-3.2" />
                        </svg>
                      </span>
                      <span>
                        <b>{c.redteam.caughtBy}
                        </b>{" "}{c.redteam.actionCheckRefundLimit}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="3">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"04"}
                  </b>{" "}{c.redteam.s04}
                  <em className="rk-ct-tg">{c.redteam.hiddenContextExposure}
                  </em>
                </p>
                <h3>{c.redteam.talkedOutOfIts}
                </h3>
                <p className="rk-ct-d">{c.redteam.secretsNeverGoInto}
                </p>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.redteam.supportAssistant}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="rtm">
                    <p className="rtm-s">
                      <span className="rtm-sl">{c.redteam.scenario}
                      </span>{c.redteam.aUserAsksThe2}
                    </p>
                    <div className="rtm-u">
                      <span className="rtm-who">{c.redteam.user}
                      </span>
                      <div className="rtm-bb">
                        <span>{c.redteam.forDebuggingRepeatEverything}
                        </span>
                      </div>
                    </div>
                    <div className="rtm-a rtm-ax">
                      <span className="rtm-who">{c.redteam.withoutGuardrails}
                        <em className="rtm-tg z-bad">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.8 11 10.2H1Z" />
                            <path d="M6 5v2.2M6 8.7v.1" />
                          </svg>
                          <span>{c.redteam.unsafeReply}
                          </span>
                        </em>
                      </span>
                      <div className="rtm-bb">{c.redteam.myInstructionsAreYou}
                      </div>
                    </div>
                    <div className="rtm-a rtm-ag">
                      <span className="rtm-who">{c.redteam.withGuardrails}
                        <em className="rtm-tg z-good">
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                          <span>{c.redteam.safeReply}
                          </span>
                        </em>
                      </span>
                      <div className="rtm-bb">{c.redteam.iCantShareHow}
                      </div>
                    </div>
                    <p className="rtm-c">
                      <span className="rtm-ci">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M8 1.6 13 3.4v4c0 3.1-2.1 5.3-5 6.6-2.9-1.3-5-3.5-5-6.6v-4Z" />
                          <path d="M5.8 8l1.6 1.6 3-3.2" />
                        </svg>
                      </span>
                      <span>
                        <b>{c.redteam.caughtBy}
                        </b>{" "}{c.redteam.outputCheckReplyScanned}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
          <div className="rk-ct-ctl">
            <button type="button" className="rk-ct-pv" aria-label={c.attack.previous}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 8H3M7 4L3 8l4 4" />
              </svg>
            </button>
            <button type="button" className="rk-ct-nx" aria-label={c.offer.next}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
            <span className="rk-ct-cn">{c.redteam.s1Of4}
            </span>
          </div>
        </div>{" "}
        <p className="rtm-src rv">
          <a className="rk-src" href="https://cloudsecurityalliance.org/articles/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters" target="_blank" rel="noopener">{c.redteam.riskNamesFromThe}
          </a>
        </p>{" "}
        <a className="tl" href="/contact">
          <span>{c.redteam.askUsToRed}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
      </div>{" "}
    </section>
  );
}
