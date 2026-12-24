/* devops-cloud-engineering · desktop · section "tech". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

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
            <h2 className="h2" data-rv="">{c.tech.ourDevOpsAndCloud}
            </h2>
            <p className="tch-i st-lead" data-rv="">{c.tech.managedServicesWhereThey}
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
                    <span>{c.tech.cloudPlatforms}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-2" data-k="1">
                    <small>{"02"}
                    </small>
                    <span>{c.offer.infrastructureAsCode}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-3" data-k="2">
                    <small>{"03"}
                    </small>
                    <span>{c.tech.cICDAndReleases}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-4" data-k="3">
                    <small>{"04"}
                    </small>
                    <span>{c.tech.containersAndOrchestration}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-5" data-k="4">
                    <small>{"05"}
                    </small>
                    <span>{c.tech.monitoringAndOnCall}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-6" data-k="5">
                    <small>{"06"}
                    </small>
                    <span>{c.tech.securityAndCompliance}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-7" data-k="6">
                    <small>{"07"}
                    </small>
                    <span>{c.tech.aIInfrastructure}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-8" data-k="7">
                    <small>{"08"}
                    </small>
                    <span>{c.tech.costControl}
                    </span>
                  </a>
                </li>
              </ol>
            </nav>
          </div>{" "}
          <div className="tch-m">
            <ol className="tch-l">
              <li className="tch-r" id="tch-1" data-n="7">
                <div className="tch-a">
                  <small>{"01"}
                  </small>
                  <h3>{c.tech.cloudPlatforms}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.whereYourProductRuns}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.tech.aWS}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.googleCloud}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.azure}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.cloudflare}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.vercel}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.render}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.flyIo}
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
                  <h3>{c.offer.infrastructureAsCode}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.everyResourceDefinedReviewed}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.openTofu}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.pulumi}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.aWSCDK}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.ansible}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.terragrunt}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.bill.terraform}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-3" data-n="7">
                <div className="tch-a">
                  <small>{"03"}
                  </small>
                  <h3>{c.tech.cICDAndReleases}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.buildTestDeployAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.argoCD}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.flux}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.argoRollouts}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.unleash}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.bill.gitHubActions}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.gitLabCI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.launchDarkly}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-4" data-n="9">
                <div className="tch-a">
                  <small>{"04"}
                  </small>
                  <h3>{c.tech.containersAndOrchestration}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.packagingAndRunningServices}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.docker}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.kubernetes}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.helm}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.bill.karpenter}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.kEDA}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.amazonECS}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.amazonEKS}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.googleGKE}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "8" }}>{c.tech.cloudRun}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-5" data-n="8">
                <div className="tch-a">
                  <small>{"05"}
                  </small>
                  <h3>{c.tech.monitoringAndOnCall}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.logsMetricsTracesAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.openTelemetry}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.prometheus}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.grafana}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.loki}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.sentry}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.datadog}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.pagerDuty}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.incidentIo}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-6" data-n="7">
                <div className="tch-a">
                  <small>{"06"}
                  </small>
                  <h3>{c.tech.securityAndCompliance}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.accessSecretsScanningAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.trivy}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.checkov}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.openPolicyAgent}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.hashiCorpVault}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.aWSSecurityHub}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.vanta}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.drata}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-7" data-n="8">
                <div className="tch-a">
                  <small>{"07"}
                  </small>
                  <h3>{c.tech.aIInfrastructure}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.servingModelsAndLLM}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.vLLM}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.rayServe}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.liteLLM}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.langfuse}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.nVIDIATriton}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.amazonBedrock}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.vertexAI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.azureOpenAI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-8" data-n="5">
                <div className="tch-a">
                  <small>{"08"}
                  </small>
                  <h3>{c.tech.costControl}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.seeingAndCuttingThe}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.kubecost}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.infracost}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.openCost}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.aWSCostExplorer}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.vantage}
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
