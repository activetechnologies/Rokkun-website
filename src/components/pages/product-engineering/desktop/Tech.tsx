/* product-engineering · desktop · section "tech". Words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';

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
            <h2 className="h2" data-rv="">{c.tech.ourProductEngineeringStack}
            </h2>
            <p className="tch-i st-lead" data-rv="">{c.tech.provenOpenSourceAnd}
            </p>{" "}
            <div className="tch-f" role="radiogroup" aria-label={c.tech.showTools} data-rv="">
              <span className="tch-fi" aria-hidden="true" />
              <button type="button" role="radio" aria-checked="true" tabIndex={0} data-f="all">{c.build.all}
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
                    <span>{c.tech.webFrontEnd}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-2" data-k="1">
                    <small>{"02"}
                    </small>
                    <span>{c.tech.mobile}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-3" data-k="2">
                    <small>{"03"}
                    </small>
                    <span>{c.tech.backendAndAPIs}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-4" data-k="3">
                    <small>{"04"}
                    </small>
                    <span>{c.build.dataAndStorage}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-5" data-k="4">
                    <small>{"05"}
                    </small>
                    <span>{c.tech.realTimeAndMessaging}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-6" data-k="5">
                    <small>{"06"}
                    </small>
                    <span>{c.tech.paymentsAndIntegrations}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-7" data-k="6">
                    <small>{"07"}
                    </small>
                    <span>{c.tech.aIInTheProduct}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-8" data-k="7">
                    <small>{"08"}
                    </small>
                    <span>{c.tech.cloudAndDevOps}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-9" data-k="8">
                    <small>{"09"}
                    </small>
                    <span>{c.build.testing}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-10" data-k="9">
                    <small>{c.tech.s10}
                    </small>
                    <span>{c.tech.monitoringAndSecurity}
                    </span>
                  </a>
                </li>
              </ol>
            </nav>
          </div>{" "}
          <div className="tch-m">
            <ol className="tch-l">
              <li className="tch-r" id="tch-1" data-n="9">
                <div className="tch-a">
                  <small>{"01"}
                  </small>
                  <h3>{c.tech.webFrontEnd}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.fastAccessibleWebApps}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.react}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.nextJs}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.typeScript}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.vue}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.angular}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.tailwindCSS}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.storybook}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "7" }}>{c.tech.workboxForPWAs}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "8" }}>{c.tech.vercel}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-2" data-n="8">
                <div className="tch-a">
                  <small>{"02"}
                  </small>
                  <h3>{c.tech.mobile}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.iOSAndAndroidNative}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.swift}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.kotlin}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.reactNative}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.flutter}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.expo}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.firebase}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.appStoreConnect}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.googlePlayConsole}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-3" data-n="9">
                <div className="tch-a">
                  <small>{"03"}
                  </small>
                  <h3>{c.tech.backendAndAPIs}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.servicesAPIsAndBusiness}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.nodeJs}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.nestJS}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.python}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.fastAPI}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.django}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.go}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.javaAndSpringBoot}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "7" }}>{c.tech.nET}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "8" }}>{c.tech.graphQL}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-4" data-n="8">
                <div className="tch-a">
                  <small>{"04"}
                  </small>
                  <h3>{c.build.dataAndStorage}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.databasesCachingAndSearch}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.postgreSQL}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.mySQL}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.mongoDB}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.redis}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.elasticsearch}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.prisma}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.supabase}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.dynamoDB}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-5" data-n="6">
                <div className="tch-a">
                  <small>{"05"}
                  </small>
                  <h3>{c.tech.realTimeAndMessaging}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.liveUpdatesEventsAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.webSockets}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.kafka}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.rabbitMQ}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.temporal}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.amazonSQS}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.pusher}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-6" data-n="8">
                <div className="tch-a">
                  <small>{"06"}
                  </small>
                  <h3>{c.tech.paymentsAndIntegrations}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.moneyMessagesMapsAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.build.stripe}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.razorpay}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.adyen}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.plaid}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.twilio}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.sendGrid}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.googleMapsPlatform}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.auth0}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-7" data-n="7">
                <div className="tch-a">
                  <small>{"07"}
                  </small>
                  <h3>{c.tech.aIInTheProduct}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.modelsAndToolingFor}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.tech.openAI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.anthropicClaude}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.googleGemini}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.llama}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.langGraph}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.pgvector}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.mCP}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-8" data-n="9">
                <div className="tch-a">
                  <small>{"08"}
                  </small>
                  <h3>{c.tech.cloudAndDevOps}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.whereItRunsAnd}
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
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.aWSLambda}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.cloudflareWorkers}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.docker}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.kubernetes}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "7" }}>{c.tech.terraform}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "8" }}>{c.tech.gitHubActions}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-9" data-n="9">
                <div className="tch-a">
                  <small>{"09"}
                  </small>
                  <h3>{c.build.testing}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.checksOnEveryChange}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.build.covlantAi}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.jest}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.vitest}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.playwright}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.cypress}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.pytest}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.k6}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "7" }}>{c.tech.sonarQube}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "8" }}>{c.tech.browserStack}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-10" data-n="8">
                <div className="tch-a">
                  <small>{c.tech.s10}
                  </small>
                  <h3>{c.tech.monitoringAndSecurity}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.errorsSpeedUptimeAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.tech.sentry}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.datadog}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.openTelemetry}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.grafana}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.postHog}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.snyk}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "6" }}>{c.tech.oWASPZAP}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "7" }}>{c.tech.vault}
                      <span className="vh">{" "}{c.tech.openSource2}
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
