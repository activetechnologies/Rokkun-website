/* private-and-sovereign-ai · mobile · section "value". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';

const c = content.sections;

export default function Value() {
  return (
    <section className="s gy" id="value" data-ch="Why it matters">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.value.whyItMatters}
          </span>
          <h2 className="h2 kt">{c.value.theHardPartIsnt}
          </h2>
          <p className="ld rv st-lead">{c.value.theAIWorthBuilding}
          </p>
        </div>{" "}
        <OpenRows>
<OpenRow group="value-1" n="01" title={c.value.fasterApprovals} open>
<p className="rk-ct-d">{c.value.legalSecurityAndRisk}
                </p>
                <p className="rk-ct-ol">{c.value.forYourCTO}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.value.dataFlowDiagram}
                  </li>
                  <li>{c.value.accessModel}
                  </li>
                  <li>{c.value.auditLog}
                  </li>
                </ul>
</OpenRow>
<OpenRow group="value-1" n="02" title={c.value.aIOnTheWork}>
<p className="rk-ct-d">{c.value.useAIOnContracts}
                </p>
                <p className="rk-ct-ol">{c.value.forYourCTO}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.value.permissionAwareRetrieval}
                  </li>
                  <li>{c.value.pIIMasking}
                  </li>
                </ul>
</OpenRow>
<OpenRow group="value-1" n="03" title={c.value.proofForYourBoard}>
<p className="rk-ct-d">{c.value.everyAnswerIsLogged}
                </p>
                <p className="rk-ct-ol">{c.value.forYourCTO}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.value.redTeamTests}
                  </li>
                  <li>{c.value.tamperEvidentLogs}
                  </li>
                </ul>
</OpenRow>
<OpenRow group="value-1" n="04" title={c.value.yourModelsStayYours}>
<p className="rk-ct-d">{c.value.aITrainedOnYour}
                </p>
                <p className="rk-ct-ol">{c.value.forYourCTO}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.value.fineTunedWeights}
                  </li>
                  <li>{c.value.keptInHouse}
                  </li>
                </ul>
</OpenRow>
<OpenRow group="value-1" n="05" title={c.value.freeToSwitchProviders}>
<p className="rk-ct-d">{c.value.ifAProviderRaises}
                </p>
                <p className="rk-ct-ol">{c.value.forYourCTO}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.value.modelGateway}
                  </li>
                  <li>{c.value.mCP}
                  </li>
                  <li>{c.value.openTelemetry}
                  </li>
                </ul>
</OpenRow>
<OpenRow group="value-1" n="06" title={c.value.costsYouCanPredict}>
<p className="rk-ct-d">{c.value.atHighSteadyVolumes}
                </p>
                <p className="rk-ct-ol">{c.value.forYourCTO}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.value.perTokenVsGPU}
                  </li>
                </ul>
</OpenRow>
<OpenRow group="value-1" n="07" title={c.value.easierEnterpriseSales}>
<p className="rk-ct-d">{c.value.largeCustomersNowSend}
                </p>
                <p className="rk-ct-ol">{c.value.forYourCTO}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.value.loggingAndRetention}
                  </li>
                  <li>{c.value.regionPinning}
                  </li>
                  <li>{c.value.tenantIsolation}
                  </li>
                </ul>
</OpenRow>
<OpenRow group="value-1" n="08" title={c.value.aIWhereTheresNo}>
<p className="rk-ct-d">{c.value.factoriesBranchesAndSecure}
                </p>
                <p className="rk-ct-ol">{c.value.forYourCTO}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.value.airGappedDeployment}
                  </li>
                  <li>{c.value.lowLatency}
                  </li>
                </ul>
</OpenRow>
</OpenRows>{" "}
        <div className="dst rv">
          <div>
            <b>
              <span data-od="">{c.value.s97}
              </span>
              <em>{"%"}
              </em>
            </b>
            <span>{c.value.ofOrganisationsThatReported}
            </span>
          </div>
          <div>
            <b>
              <span data-od="">{c.value.s64}
              </span>
              <em>{"%"}
              </em>
            </b>
            <span>{c.value.ofPrivacyAndSecurity}
            </span>
          </div>
        </div>{" "}
        <p className="src rv">
          <a className="rk-src" href="https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls">{c.value.sourceIBMCostOf}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 2.5h5.5V8M9.5 2.5 3 9" />
            </svg>
          </a>{" "}
          <a className="rk-src" href="https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2025/m04/cisco-2025-data-privacy-benchmark-study-privacy-landscape-grows-increasingly-complex-in-the-age-of-ai.html">{c.value.sourceCiscoDataPrivacy}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 2.5h5.5V8M9.5 2.5 3 9" />
            </svg>
          </a>{" "}
        </p>{" "}
        <p className="dcl rv">
          <span>{c.value.securityPlannedEarlyDoesnt}
          </span>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
