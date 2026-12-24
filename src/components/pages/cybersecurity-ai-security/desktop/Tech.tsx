/* cybersecurity-ai-security · desktop · section "tech". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';

const c = content.sections;

export default function Tech() {
  return (
    <section className="sec grey" id="tech">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">
        <div className="tch" id="tch" data-f="all">{" "}
          <div className="tch-hd">
            <p className="eb" data-rv="">{c.tech.technologies}
            </p>
            <h2 className="h2" data-rv="">{c.tech.ourSecurityStack}
            </h2>
            <p className="tch-i st-lead" data-rv="">{c.tech.openSourceWhereIt}
            </p>{" "}
            <div className="tch-f" role="radiogroup" aria-label={c.tech.showTools} data-rv="">
              <span className="tch-fi" aria-hidden="true" />
              <button type="button" role="radio" aria-checked="true" tabIndex={0} data-f="all">{c.tech.all}
              </button>
              <button type="button" role="radio" aria-checked="false" tabIndex={-1} data-f="os">{c.tech.openSource}
              </button>
              <button type="button" role="radio" aria-checked="false" tabIndex={-1} data-f="pr">{c.tech.commercial}
              </button>
            </div>{" "}
            <nav className="tch-ix" aria-label={c.tech.jumpToAnArea}>
              <i className="tch-rl" aria-hidden="true" />
              <ol>
                <li>
                  <a href="#tch-1" data-k="0">
                    <small>{"01"}
                    </small>
                    <span>{c.tech.codeAndDependencies}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-2" data-k="1">
                    <small>{"02"}
                    </small>
                    <span>{c.tech.cloudAndInfrastructure}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-3" data-k="2">
                    <small>{"03"}
                    </small>
                    <span>{c.tech.exposureManagement}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-4" data-k="3">
                    <small>{"04"}
                    </small>
                    <span>{c.tech.identityAndAccess}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-5" data-k="4">
                    <small>{"05"}
                    </small>
                    <span>{c.tech.aISecurity}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-6" data-k="5">
                    <small>{"06"}
                    </small>
                    <span>{c.tech.detectionAndResponse}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-7" data-k="6">
                    <small>{"07"}
                    </small>
                    <span>{c.tech.edgeProtection}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-8" data-k="7">
                    <small>{"08"}
                    </small>
                    <span>{c.trust.compliance}
                    </span>
                  </a>
                </li>
              </ol>
            </nav>
          </div>{" "}
          <div className="tch-m">
            <ol className="tch-l">
              <li className="tch-r" id="tch-1" data-n="6">
                <div className="tch-a">
                  <small>{"01"}
                  </small>
                  <h3>{c.tech.codeAndDependencies}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.flawsAndSecretsCaught}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.semgrep}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.trivy}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.gitleaks}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.oWASPZAP}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.snyk}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.gitHubAdvancedSecurity}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-2" data-n="6">
                <div className="tch-a">
                  <small>{"02"}
                  </small>
                  <h3>{c.tech.cloudAndInfrastructure}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.misconfigurationsFoundAndFixed}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.checkov}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.prowler}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.openPolicyAgent}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.wiz}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.aWSSecurityHub}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.googleSecurityCommandCenter}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-3" data-n="3">
                <div className="tch-a">
                  <small>{"03"}
                  </small>
                  <h3>{c.tech.exposureManagement}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.everythingAnAttackerCan}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.nuclei}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.amass}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.threatWorx}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-4" data-n="5">
                <div className="tch-a">
                  <small>{"04"}
                  </small>
                  <h3>{c.tech.identityAndAccess}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.whoCanReachWhat}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.keycloak}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.okta}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.googleWorkspace}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.hashiCorpVault}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.s1Password}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-5" data-n="7">
                <div className="tch-a">
                  <small>{"05"}
                  </small>
                  <h3>{c.tech.aISecurity}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.redTeamingGuardrailsAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.garak}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.pyRIT}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.promptfoo}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.neMoGuardrails}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.llamaGuard}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.trustModel}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.lakera}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-6" data-n="5">
                <div className="tch-a">
                  <small>{"06"}
                  </small>
                  <h3>{c.tech.detectionAndResponse}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.alertsOnWhatMatters}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.wazuh}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.falco}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.openTelemetry}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.datadog}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.pagerDuty}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-7" data-n="3">
                <div className="tch-a">
                  <small>{"07"}
                  </small>
                  <h3>{c.tech.edgeProtection}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.botsAbuseAndAttacks}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.modSecurity}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.cloudflare}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.aWSWAF}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-8" data-n="3">
                <div className="tch-a">
                  <small>{"08"}
                  </small>
                  <h3>{c.trust.compliance}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.evidenceCollectedAsYou}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.tech.vanta}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.drata}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.threatWorxProvenanceAI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
            </ol>{" "}
          </div>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
