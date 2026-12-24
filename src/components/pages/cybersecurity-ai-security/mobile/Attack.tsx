/* cybersecurity-ai-security · mobile · section "attack". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';

const c = content.sections;

export default function Attack() {
  return (
    <section className="s gy" id="attack" data-ch="How attacks work now">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.attack.howAttacksWorkNow}
          </span>
          <h2 className="h2 kt">{c.attack.aIMadeEveryStep}
          </h2>
          <p className="ld rv st-lead">{c.attack.attackersNoLongerNeed}
          </p>
        </div>{" "}
        <p className="akm-cap rv">{c.attack.anAttackStepBy}
        </p>{" "}
        <ol className="akm-p rv" aria-hidden="true">
          <i className="akm-ln" />
          <li>
            <span className="akm-nd" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <circle cx="7" cy="7" r="4.5" />
                <path d="M10.4 10.4 14 14" />
              </svg>
            </span>
            <span>{c.attack.find}
            </span>
          </li>
          <li>
            <span className="akm-nd" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
                <path d="M2.5 4.5 8 8.5l5.5-4" />
              </svg>
            </span>
            <span>{c.attack.trick}
            </span>
          </li>
          <li>
            <span className="akm-nd" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <rect x="3.5" y="7" width="9" height="7" rx="1.2" />
                <path d="M5.5 7V5a2.5 2.5 0 0 1 4.8-1" />
              </svg>
            </span>
            <span>{c.attack.breakIn}
            </span>
          </li>
          <li>
            <span className="akm-nd" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <circle cx="3.5" cy="12.5" r="1.6" />
                <circle cx="12.5" cy="3.5" r="1.6" />
                <path d="M5 12.5h3.5a2 2 0 0 0 2-2v-3a2 2 0 0 1 2-2" />
              </svg>
            </span>
            <span>{c.attack.move}
            </span>
          </li>
          <li>
            <span className="akm-nd" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <ellipse cx="8" cy="4" rx="5" ry="2" />
                <path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.2 2 5 2s5-.9 5-2" />
              </svg>
            </span>
            <span>{c.attack.take}
            </span>
          </li>
        </ol>{" "}
        <OpenRows>
<OpenRow group="attack-1" n="01" title={c.attack.findAWayIn} open>
<p className="rk-ct-d">{c.attack.mapYourDomainsOpen}
                </p>
                <p className="rk-ct-ol">{c.attack.whatWePutIn}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.attack.anAttackSurfaceReview}
                  </li>
                  <li>{c.attack.secretsRemovedFromCode}
                  </li>
                  <li>{c.attack.anAPIInventoryWith}
                  </li>
                </ul>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.attack.beforeAI}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="akm-w">
                    <p className="akm-k">{c.attack.beforeAI}
                    </p>
                    <p className="akm-b">{c.attack.weeksOfManualScanning}
                    </p>
                    <p className="akm-k ai">{c.attack.whereAIHelpsUs}
                    </p>
                    <p className="akm-a">{c.attack.watchesYourPublicFootprint}
                    </p>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="attack-1" n="02" title={c.attack.trickAPerson}>
<p className="rk-ct-d">{c.attack.writeAPersonalEmail}
                </p>
                <p className="rk-ct-ol">{c.attack.whatWePutIn}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.attack.phishingResistantSignIn}
                  </li>
                  <li>{c.attack.paymentAndAccessChanges}
                  </li>
                  <li>{c.attack.shortTrainingBuiltOn}
                  </li>
                </ul>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.attack.beforeAI}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="akm-w">
                    <p className="akm-k">{c.attack.beforeAI}
                    </p>
                    <p className="akm-b">{c.attack.genericPhishingEmailsOften}
                    </p>
                    <p className="akm-k ai">{c.attack.whereAIHelpsUs}
                    </p>
                    <p className="akm-a">{c.attack.spotsLookAlikeDomains}
                    </p>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="attack-1" n="03" title={c.attack.breakIn}>
<p className="rk-ct-d">{c.attack.turnANewlyPublished}
                </p>
                <p className="rk-ct-ol">{c.attack.whatWePutIn}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.attack.dependenciesAndImagesPatched}
                  </li>
                  <li>{c.attack.rateLimitsBotProtection}
                  </li>
                  <li>{c.attack.anIndependentPenetrationTest}
                  </li>
                </ul>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.attack.beforeAI}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="akm-w">
                    <p className="akm-k">{c.attack.beforeAI}
                    </p>
                    <p className="akm-b">{c.attack.exploitsWrittenByHand}
                    </p>
                    <p className="akm-k ai">{c.attack.whereAIHelpsUs}
                    </p>
                    <p className="akm-a">{c.attack.ranksNewFlawsBy}
                    </p>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="attack-1" n="04" title={c.attack.moveInside}>
<p className="rk-ct-d">{c.attack.readYourCloudSettings}
                </p>
                <p className="rk-ct-ol">{c.attack.whatWePutIn}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.attack.leastPrivilegeAccessAnd}
                  </li>
                  <li>{c.attack.productionInItsOwn}
                  </li>
                  <li>{c.attack.alertsOnUnusualAccess}
                  </li>
                </ul>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.attack.beforeAI}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="akm-w">
                    <p className="akm-k">{c.attack.beforeAI}
                    </p>
                    <p className="akm-b">{c.attack.learningYourSystemsBy}
                    </p>
                    <p className="akm-k ai">{c.attack.whereAIHelpsUs}
                    </p>
                    <p className="akm-a">{c.attack.readsYourCloudSettings}
                    </p>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="attack-1" n="05" title={c.attack.takeDataOrDemand}>
<p className="rk-ct-d">{c.attack.sortStolenDataIn}
                </p>
                <p className="rk-ct-ol">{c.attack.whatWePutIn}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.attack.encryptionForCustomerData}
                  </li>
                  <li>{c.attack.backupsKeptApartFrom}
                  </li>
                  <li>{c.attack.anIncidentPlanYour}
                  </li>
                </ul>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.attack.beforeAI}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="akm-w">
                    <p className="akm-k">{c.attack.beforeAI}
                    </p>
                    <p className="akm-b">{c.attack.copyingEverythingAndSorting}
                    </p>
                    <p className="akm-k ai">{c.attack.whereAIHelpsUs}
                    </p>
                    <p className="akm-a">{c.attack.draftsTheFirstTimeline}
                    </p>
                  </div>
                </div>
              </div></OpenRow>
</OpenRows>{" "}
      </div>{" "}
    </section>
  );
}
