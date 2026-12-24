/* private-and-sovereign-ai · desktop · section "value". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Value() {
  return (
    <section className="sec grey" id="value">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.value.whyItMatters}
            </p>
            <h2 className="h2" data-rv="">{c.value.theHardPartIsnt}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.value.theAIWorthBuilding}
          </p>
        </div>{" "}
        <div className="vg" data-stagger="">
          <div className="vg-c">
            <small>{"01"}
            </small>
            <h3>{c.value.fasterApprovals}
            </h3>
            <p className="vg-b">{c.value.legalSecurityAndRisk}
            </p>{" "}
            <div className="vg-t">
              <span>{c.value.forYourCTO}
              </span>
              <ul>
                <li>{c.value.dataFlowDiagram}
                </li>
                <li>{c.value.accessModel}
                </li>
                <li>{c.value.auditLog}
                </li>
              </ul>
            </div>
          </div>
          <div className="vg-c">
            <small>{"02"}
            </small>
            <h3>{c.value.aIOnTheWork}
            </h3>
            <p className="vg-b">{c.value.useAIOnContracts}
            </p>{" "}
            <div className="vg-t">
              <span>{c.value.forYourCTO}
              </span>
              <ul>
                <li>{c.value.permissionAwareRetrieval}
                </li>
                <li>{c.value.pIIMasking}
                </li>
              </ul>
            </div>
          </div>
          <div className="vg-c">
            <small>{"03"}
            </small>
            <h3>{c.value.proofForYourBoard}
            </h3>
            <p className="vg-b">{c.value.everyAnswerIsLogged}
            </p>{" "}
            <div className="vg-t">
              <span>{c.value.forYourCTO}
              </span>
              <ul>
                <li>{c.value.redTeamTests}
                </li>
                <li>{c.value.tamperEvidentLogs}
                </li>
              </ul>
            </div>
          </div>
          <div className="vg-c">
            <small>{"04"}
            </small>
            <h3>{c.value.yourModelsStayYours}
            </h3>
            <p className="vg-b">{c.value.aITrainedOnYour}
            </p>{" "}
            <div className="vg-t">
              <span>{c.value.forYourCTO}
              </span>
              <ul>
                <li>{c.value.fineTunedWeights}
                </li>
                <li>{c.value.keptInHouse}
                </li>
              </ul>
            </div>
          </div>
          <div className="vg-c">
            <small>{"05"}
            </small>
            <h3>{c.value.freeToSwitchProviders}
            </h3>
            <p className="vg-b">{c.value.ifAProviderRaises}
            </p>{" "}
            <div className="vg-t">
              <span>{c.value.forYourCTO}
              </span>
              <ul>
                <li>{c.value.modelGateway}
                </li>
                <li>{c.value.mCP}
                </li>
                <li>{c.value.openTelemetry}
                </li>
              </ul>
            </div>
          </div>
          <div className="vg-c">
            <small>{"06"}
            </small>
            <h3>{c.value.costsYouCanPredict}
            </h3>
            <p className="vg-b">{c.value.atHighSteadyVolumes}
            </p>{" "}
            <div className="vg-t">
              <span>{c.value.forYourCTO}
              </span>
              <ul>
                <li>{c.value.perTokenVsGPU}
                </li>
              </ul>
            </div>
          </div>
          <div className="vg-c">
            <small>{"07"}
            </small>
            <h3>{c.value.easierEnterpriseSales}
            </h3>
            <p className="vg-b">{c.value.largeCustomersNowSend}
            </p>{" "}
            <div className="vg-t">
              <span>{c.value.forYourCTO}
              </span>
              <ul>
                <li>{c.value.loggingAndRetention}
                </li>
                <li>{c.value.regionPinning}
                </li>
                <li>{c.value.tenantIsolation}
                </li>
              </ul>
            </div>
          </div>
          <div className="vg-c">
            <small>{"08"}
            </small>
            <h3>{c.value.aIWhereTheresNo}
            </h3>
            <p className="vg-b">{c.value.factoriesBranchesAndSecure}
            </p>{" "}
            <div className="vg-t">
              <span>{c.value.forYourCTO}
              </span>
              <ul>
                <li>{c.value.airGappedDeployment}
                </li>
                <li>{c.value.lowLatency}
                </li>
              </ul>
            </div>
          </div>
        </div>{" "}
        <div className="rk-stats dts sv-st" data-rv="">
          <div className="rk-cell">
            <b>
              <span data-dtc="97">{c.value.s97}
              </span>{"%"}
            </b>
            <span>{c.value.ofOrganisationsThatReported}
            </span>
          </div>
          <div className="rk-cell">
            <b>
              <span data-dtc="64">{c.value.s64}
              </span>{"%"}
            </b>
            <span>{c.value.ofPrivacyAndSecurity}
            </span>
          </div>
        </div>{" "}
        <p className="dt-src" data-rv="">{c.value.sources}{" "}
          <a href="https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls">{c.value.iBMCostOfA}
          </a>{","}{" "}
          <a href="https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2025/m04/cisco-2025-data-privacy-benchmark-study-privacy-landscape-grows-increasingly-complex-in-the-age-of-ai.html">{c.value.ciscoDataPrivacyBenchmark}
          </a>
        </p>{" "}
        <p className="sv-end" data-rv="">{c.value.securityPlannedEarlyDoesnt}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
