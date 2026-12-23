/* modernise-existing-systems · mobile · section "offer". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threePartsOfEvery}
          </h2>
          <p className="ld rv">{c.offer.forWebApplicationsMobile}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01WhatDo}>
            <b>{"01"}
            </b>
            <span>{c.offer.assess}
            </span>
          </button>
          <div className="viz vz-map" aria-hidden="true">
            <span className="vz-t">{c.offer.modernisationMapSample}
            </span>
            <ul className="mp6">
              <li>
                <div>
                  <b>{c.offer.orderApp}
                  </b>
                  <small>{c.offer.pHP52009}
                  </small>
                </div>
                <em className="v6 m">{c.offer.modernise}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.billing}
                  </b>
                  <small>{c.offer.nET4}
                  </small>
                </div>
                <em className="v6 c">{c.offer.connect}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.top.reports}
                  </b>
                  <small>{c.offer.s38Reports}
                  </small>
                </div>
                <em className="v6 r">{c.offer.rebuild}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.warehouseDB}
                  </b>
                  <small>{c.offer.s12MRows}
                  </small>
                </div>
                <em className="v6 k">{c.offer.keep}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.oldCRM}
                  </b>
                  <small>{c.offer.duplicate}
                  </small>
                </div>
                <em className="v6 xr">{c.ready.retire}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.whatDoWeHave}
            </h3>
            <p>{c.offer.weMapTheSystem}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.systemAndDependencyMap}
                  </li>
                  <li>{c.offer.behaviourCapturedInTests}
                  </li>
                  <li>{c.offer.howPeopleUseIt2}
                  </li>
                  <li>{c.offer.costedOptionsForEach}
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
                    </svg>{c.offer.systemMap}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.testBaseline}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.costedOptionForEach}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.aICodeAnalysis}
              </i>
              <i>{c.offer.architectureReview}
              </i>
              <i>{c.offer.dataProfiling}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.run.askAboutAModernisation}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02HowDo}>
            <b>{"02"}
            </b>
            <span>{c.offer.reEngineer}
            </span>
          </button>
          <div className="viz vz-re" aria-hidden="true">
            <span className="vz-t">{c.offer.oldScreenNewScreen}
            </span>
            <div className="re6">{" "}
              <div className="re6-o">
                <small>{c.offer.oldScreen}
                </small>
                <p>
                  <span>{c.top.s4821}
                  </span>
                  <span>{c.top.hARBOURFDS}
                  </span>
                  <span>{c.offer.s124000}
                  </span>
                  <span>{c.top.d}
                  </span>
                </p>
                <p className="k">{c.offer.f2SaveF5Refresh}
                </p>
              </div>{" "}
              <div className="re6-n">
                <small>{c.offer.newScreen}
                </small>
                <div className="re6-c">
                  <b>{c.offer.order4821}
                  </b>
                  <span>{c.top.harbourFoods}
                  </span>
                  <p>
                    <span>{c.offer.s1240002}
                    </span>
                    <em>{c.top.delayed}
                    </em>
                  </p>
                  <p className="ai">
                    <i>{c.top.aI}
                    </i>{c.offer.suggestANewDelivery}
                  </p>
                </div>
              </div>{" "}
            </div>
            <p className="re6-f">
              <span className="ck">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <b id="re6n">{"0"}
              </b>{" "}{c.offer.testsMatchTheOld}
            </p>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.howDoWeChange}
            </h3>
            <p>{c.offer.weRebuildTheSystem}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.cloudBackEndServices}
                  </li>
                  <li>{c.offer.webAndMobileFront}
                  </li>
                  <li>{c.offer.aPIsForAIAnd}
                  </li>
                  <li>{c.offer.aIWrittenReviewedTests}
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
                    </svg>{c.offer.modernServices}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.redesignedWebAndMobile}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.aPIsThatAICan}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.nET}
              </i>
              <i>{c.offer.java}
              </i>
              <i>{c.offer.nodeJs}
              </i>
              <i>{c.offer.react}
              </i>
              <i>{c.offer.flutter}
              </i>
              <i>{c.offer.aWSAzureAndGoogle}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutReEngineering}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03WillOur}>
            <b>{"03"}
            </b>
            <span>{c.offer.migrate}
            </span>
          </button>
          <div className="viz vz-mg" aria-hidden="true">
            <span className="vz-t">{c.offer.migrationRehearsal3Sample}
            </span>
            <ul className="mg6">{" "}
              <li>
                <span>{c.offer.customers}
                </span>
                <b>{c.offer.s48210}
                </b>
                <em className="ok">{c.offer.match}
                </em>
              </li>{" "}
              <li>
                <span>{c.offer.orders}
                </span>
                <b>{c.offer.s1204882}
                </b>
                <em className="ok">{c.offer.match}
                </em>
              </li>{" "}
              <li id="mg6r" className="flg6">
                <span>{c.offer.invoices}
                </span>
                <b id="mg6n">{c.offer.s382114}
                </b>
                <em id="mg6s" className="bad">{c.offer.s1Flagged}
                </em>
              </li>{" "}
              <li>
                <span>{c.offer.revenueTotal}
                </span>
                <b>{c.offer.s482M}
                </b>
                <em className="ok">{c.offer.match}
                </em>
              </li>
            </ul>{" "}
            <p className="mg6-f">{c.offer.reportsCompared}{" "}
              <b>{c.offer.s38Of38}
              </b>{" "}{c.offer.match2}
            </p>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.willOurDataAnd}
            </h3>
            <p>{c.offer.weMoveYourData}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.sourceToTargetMapping2}
                  </li>
                  <li>{c.offer.cleansingAndDeDuplication}
                  </li>
                  <li>{c.offer.rehearsedMigration}
                  </li>
                  <li>{c.offer.reconciliationAndRollbackPlan}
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
                    </svg>{c.offer.migratedAndReconciledData}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.matchingReports}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.testedRollbackPlan}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.postgreSQL}
              </i>
              <i>{c.offer.sQLServer}
              </i>
              <i>{c.offer.snowflake}
              </i>
              <i>{c.offer.bigQuery}
              </i>
              <i>{c.offer.dbt}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutDataMigration}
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
          <b>{c.offer.connectBeforeYouRebuild}
          </b>{" "}{c.offer.wellTellYouIf}
        </p>{" "}
        <div className="lr6 rv">
          <a className="tl" href="/ai-transformation/prepare-your-data-and-systems">
            <span>{c.offer.prepareYourDataAnd}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <a className="tl" href="/ai-first-software/build">
            <span>{c.offer.buildAIFirstSoftware}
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
