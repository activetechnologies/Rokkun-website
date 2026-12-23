/* cybersecurity-ai-security · desktop · section "attack". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';

const c = content.sections;

export default function Attack() {
  return (
    <section className="sec grey" id="attack">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.attack.howAttacksWorkNow}
            </p>
            <h2 className="h2" data-rv="">{c.attack.aIMadeEveryStep}
            </h2>
          </div>{" "}
          <p data-rv="">{c.attack.attackersNoLongerNeed}
          </p>
        </div>{" "}
        <div className="ak" id="ak" data-ak={"[{\"n\": \"Find a way in\", \"b\": \"Weeks of manual scanning, aimed at a few chosen targets.\", \"w\": \"Map your domains, open APIs, leaked keys in public code and your team’s profiles in an afternoon, for thousands of companies at once.\", \"d\": [\"An attack surface review: everything an outsider can see\", \"Secrets removed from code and history, and rotated\", \"An API inventory, with unused endpoints switched off\"], \"a\": \"Watches your public footprint daily and flags new exposure the day it appears.\"}, {\"n\": \"Trick a person\", \"b\": \"Generic phishing emails, often with obvious mistakes.\", \"w\": \"Write a personal email in your founder’s voice, clone a voice on a call, or fake a video asking finance to pay a new supplier.\", \"d\": [\"Phishing-resistant sign-in: passkeys and single sign-on\", \"Payment and access changes that need a second person\", \"Short training built on the attacks your team will really see\"], \"a\": \"Spots look-alike domains and unusual sign-ins before anyone clicks.\"}, {\"n\": \"Break in\", \"b\": \"Exploits written by hand, weeks after a flaw was published.\", \"w\": \"Turn a newly published flaw into a working exploit within days, and try stolen passwords against your login at scale.\", \"d\": [\"Dependencies and images patched automatically\", \"Rate limits, bot protection and a firewall in front of the app\", \"An independent penetration test, with every finding fixed and retested\"], \"a\": \"Ranks new flaws by whether they can reach your code, so the right ones get fixed first.\"}, {\"n\": \"Move inside\", \"b\": \"Learning your systems by hand, one server at a time.\", \"w\": \"Read your cloud settings and code to find the next permission to abuse, and move faster than a person can watch.\", \"d\": [\"Least-privilege access and short-lived credentials\", \"Production in its own account, away from staging and laptops\", \"Alerts on unusual access, with a person on call to act\"], \"a\": \"Reads your cloud settings and code for paths an attacker could chain together.\"}, {\"n\": \"Take data or demand ransom\", \"b\": \"Copying everything and sorting it later.\", \"w\": \"Sort stolen data in minutes to find what hurts most, then write a convincing ransom note to your customers.\", \"d\": [\"Encryption for customer data, and less of it kept\", \"Backups kept apart from production, and restored on a schedule\", \"An incident plan your team has already practised\"], \"a\": \"Drafts the first timeline of an incident from your logs, so people decide faster.\"}]"} data-rv="">{" "}
          <p className="ak-cap">{c.attack.anAttackStepBy}
          </p>{" "}
          <div className="ak-tr" role="tablist" aria-label={c.attack.anAttackStepBy}>
            <i className="ak-ln" aria-hidden="true">
              <i className="ak-fl" />
              <i className="ak-pk" />
            </i>
            <button type="button" className="ak-s on" role="tab" id="akt0" aria-selected="true" tabIndex={0} aria-controls="akp" data-k="0">
              <span className="ak-nd" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <circle cx="7" cy="7" r="4.5" />
                  <path d="M10.4 10.4 14 14" />
                </svg>
              </span>
              <small>{"01"}
              </small>
              <b>{c.attack.findAWayIn}
              </b>
            </button>
            <button type="button" className="ak-s" role="tab" id="akt1" aria-selected="false" tabIndex={-1} aria-controls="akp" data-k="1">
              <span className="ak-nd" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
                  <path d="M2.5 4.5 8 8.5l5.5-4" />
                </svg>
              </span>
              <small>{"02"}
              </small>
              <b>{c.attack.trickAPerson}
              </b>
            </button>
            <button type="button" className="ak-s" role="tab" id="akt2" aria-selected="false" tabIndex={-1} aria-controls="akp" data-k="2">
              <span className="ak-nd" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <rect x="3.5" y="7" width="9" height="7" rx="1.2" />
                  <path d="M5.5 7V5a2.5 2.5 0 0 1 4.8-1" />
                </svg>
              </span>
              <small>{"03"}
              </small>
              <b>{c.attack.breakIn}
              </b>
            </button>
            <button type="button" className="ak-s" role="tab" id="akt3" aria-selected="false" tabIndex={-1} aria-controls="akp" data-k="3">
              <span className="ak-nd" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <circle cx="3.5" cy="12.5" r="1.6" />
                  <circle cx="12.5" cy="3.5" r="1.6" />
                  <path d="M5 12.5h3.5a2 2 0 0 0 2-2v-3a2 2 0 0 1 2-2" />
                </svg>
              </span>
              <small>{"04"}
              </small>
              <b>{c.attack.moveInside}
              </b>
            </button>
            <button type="button" className="ak-s" role="tab" id="akt4" aria-selected="false" tabIndex={-1} aria-controls="akp" data-k="4">
              <span className="ak-nd" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <ellipse cx="8" cy="4" rx="5" ry="2" />
                  <path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.2 2 5 2s5-.9 5-2" />
                </svg>
              </span>
              <small>{"05"}
              </small>
              <b>{c.attack.takeDataOrDemand}
              </b>
            </button>
          </div>{" "}
          <div className="ak-p" id="akp" role="tabpanel" aria-labelledby="akt0" aria-live="polite">
            <div className="ak-iw">
              <div className="ak-c ak-bf">
                <p className="ak-k">{c.attack.beforeAI}
                </p>
                <p className="ak-t" id="akB">{c.attack.weeksOfManualScanning}
                </p>
              </div>
              <div className="ak-c ak-nw">
                <p className="ak-k">{c.attack.withAIAnAttacker}
                </p>
                <p className="ak-t" id="akN">{c.attack.mapYourDomainsOpen}
                </p>
              </div>
              <div className="ak-c ak-we">
                <p className="ak-k">{c.attack.whatWePutIn}
                </p>
                <ul className="ak-ul" id="akW">
                  <li>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                    <span>{c.attack.anAttackSurfaceReview}
                    </span>
                  </li>
                  <li>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                    <span>{c.attack.secretsRemovedFromCode}
                    </span>
                  </li>
                  <li>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                    <span>{c.attack.anAPIInventoryWith}
                    </span>
                  </li>
                </ul>
                <p className="rk-eg w ak-eg">
                  <b>{c.attack.whereAIHelpsUs}
                  </b>
                  <span id="akA">{c.attack.watchesYourPublicFootprint}
                  </span>
                </p>
              </div>
            </div>
          </div>{" "}
        </div>{" "}
        <div className="qfoot ak-f" data-rv="">
          <a href="/contact" className="lk">
            <span>{c.attack.askForAnAttack}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
