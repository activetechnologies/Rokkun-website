/* cybersecurity-ai-security · mobile · section "tech". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';

const c = content.sections;

export default function Tech() {
  return (
    <section className="s gy" id="tech" data-ch="Technologies">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.tech.technologies}
          </span>
          <h2 className="h2 kt">{c.tech.ourSecurityStack}
          </h2>
          <p className="ld rv st-lead">{c.tech.openSourceWhereIt}
          </p>
        </div>{" "}
        <ul className="txg rv" id="txg" data-tx={"[{\"n\": \"Code and dependencies\", \"w\": \"Flaws and secrets caught before they merge\", \"t\": [[\"Semgrep\", \"os\"], [\"Trivy\", \"os\"], [\"Gitleaks\", \"os\"], [\"OWASP ZAP\", \"os\"], [\"Snyk\", \"pr\"], [\"GitHub Advanced Security\", \"pr\"]]}, {\"n\": \"Cloud and infrastructure\", \"w\": \"Misconfigurations found and fixed in code\", \"t\": [[\"Checkov\", \"os\"], [\"Prowler\", \"os\"], [\"Open Policy Agent\", \"os\"], [\"Wiz\", \"pr\"], [\"AWS Security Hub\", \"pr\"], [\"Google Security Command Center\", \"pr\"]]}, {\"n\": \"Exposure management\", \"w\": \"Everything an attacker can see, ranked\", \"t\": [[\"Nuclei\", \"os\"], [\"Amass\", \"os\"], [\"ThreatWorx\", \"pr\"]]}, {\"n\": \"Identity and access\", \"w\": \"Who can reach what, and for how long\", \"t\": [[\"Keycloak\", \"os\"], [\"Okta\", \"pr\"], [\"Google Workspace\", \"pr\"], [\"HashiCorp Vault\", \"pr\"], [\"1Password\", \"pr\"]]}, {\"n\": \"AI security\", \"w\": \"Red teaming, guardrails and assurance for AI features\", \"t\": [[\"garak\", \"os\"], [\"PyRIT\", \"os\"], [\"Promptfoo\", \"os\"], [\"NeMo Guardrails\", \"os\"], [\"Llama Guard\", \"os\"], [\"TrustModel\", \"pr\"], [\"Lakera\", \"pr\"]]}, {\"n\": \"Detection and response\", \"w\": \"Alerts on what matters, and a plan to act\", \"t\": [[\"Wazuh\", \"os\"], [\"Falco\", \"os\"], [\"OpenTelemetry\", \"os\"], [\"Datadog\", \"pr\"], [\"PagerDuty\", \"pr\"]]}, {\"n\": \"Edge protection\", \"w\": \"Bots, abuse and attacks stopped before the app\", \"t\": [[\"ModSecurity\", \"os\"], [\"Cloudflare\", \"pr\"], [\"AWS WAF\", \"pr\"]]}, {\"n\": \"Compliance\", \"w\": \"Evidence collected as you work\", \"t\": [[\"Vanta\", \"pr\"], [\"Drata\", \"pr\"], [\"ThreatWorx Provenance AI\", \"pr\"]]}]"} data-f={"[[\"all\", \"All\"], [\"os\", \"Open source\"], [\"pr\", \"Commercial\"]]"}>
          <li>
            <button type="button" className="txg-b" data-k="0" aria-haspopup="dialog">
              <small>{"01"}
              </small>
              <b>{c.tech.codeAndDependencies}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="1" aria-haspopup="dialog">
              <small>{"02"}
              </small>
              <b>{c.tech.cloudAndInfrastructure}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="2" aria-haspopup="dialog">
              <small>{"03"}
              </small>
              <b>{c.tech.exposureManagement}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="3" aria-haspopup="dialog">
              <small>{"04"}
              </small>
              <b>{c.tech.identityAndAccess}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="4" aria-haspopup="dialog">
              <small>{"05"}
              </small>
              <b>{c.tech.aISecurity}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="5" aria-haspopup="dialog">
              <small>{"06"}
              </small>
              <b>{c.tech.detectionAndResponse}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="6" aria-haspopup="dialog">
              <small>{"07"}
              </small>
              <b>{c.tech.edgeProtection}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="7" aria-haspopup="dialog">
              <small>{"08"}
              </small>
              <b>{c.trust.compliance}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
        </ul>{" "}
      </div>{" "}
    </section>
  );
}
