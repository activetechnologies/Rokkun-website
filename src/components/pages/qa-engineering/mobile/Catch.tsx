/* qa-engineering · mobile · section "catch". Words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';

const c = content.sections;

export default function Catch() {
  return (
    <section className="s wh" id="catch" data-ch="Where bugs get caught">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.catch.whereBugsGetCaught}
          </span>
          <h2 className="h2 kt">{c.catch.everyBugGetsCaught}
          </h2>
          <p className="ld rv st-lead">{c.catch.pickABugSee}
          </p>
        </div>{" "}
        <OpenRows>
<OpenRow group="catch-1" n="01" title={c.catch.aDiscountCodeIs} tag={c.catch.hospitality} open>
<p className="rk-ct-d">{c.catch.theTestThatCatches2}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.catch.bugReport}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="ctm">
                    <ul className="ctm-t">
                      <li className="ctm-h">
                        <span />
                        <b>{c.catch.today}
                        </b>
                        <b>{c.catch.withUs}
                        </b>
                      </li>
                      <li className="hit">
                        <span>{c.catch.pullRequest}
                        </span>
                        <i className="ctm-d" />
                        <span className="ctm-b z-good">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                            <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                          </svg>
                        </span>
                      </li>
                      <li className="">
                        <span>{c.catch.endToEnd}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d off" />
                      </li>
                      <li className="">
                        <span>{c.catch.releaseCheck}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d off" />
                      </li>
                      <li className="">
                        <span>{c.catch.production}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d off" />
                      </li>
                      <li className="">
                        <span>{c.catch.customer}
                        </span>
                        <span className="ctm-b z-bad">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                            <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                          </svg>
                        </span>
                        <i className="ctm-d off" />
                      </li>
                    </ul>
                    <p className="ctm-r">
                      <small>{c.catch.todayFoundBy}
                      </small>
                      <span>{c.catch.aGuestWhoWas}
                      </span>
                    </p>
                    <p className="ctm-r ok">
                      <small>{c.catch.withUsCaughtAt}
                      </small>
                      <span>{c.catch.pullRequest}
                      </span>
                    </p>
                    <dl className="ctm-w">
                      <div>
                        <dt>{c.catch.aIDrafts}
                        </dt>
                        <dd>{c.catch.writesTheCasesFrom}
                        </dd>
                      </div>
                      <div>
                        <dt>{c.catch.engineerDecides}
                        </dt>
                        <dd>{c.catch.addsTheRulesThat}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="catch-1" n="02" title={c.catch.loginFailsAfterAn} tag={c.catch.healthAndFitness}>
<p className="rk-ct-d">{c.catch.theTestThatCatches3}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.catch.bugReport}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="ctm">
                    <ul className="ctm-t">
                      <li className="ctm-h">
                        <span />
                        <b>{c.catch.today}
                        </b>
                        <b>{c.catch.withUs}
                        </b>
                      </li>
                      <li className="">
                        <span>{c.catch.pullRequest}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d past" />
                      </li>
                      <li className="hit">
                        <span>{c.catch.endToEnd}
                        </span>
                        <i className="ctm-d" />
                        <span className="ctm-b z-good">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                            <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                          </svg>
                        </span>
                      </li>
                      <li className="">
                        <span>{c.catch.releaseCheck}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d off" />
                      </li>
                      <li className="">
                        <span>{c.catch.production}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d off" />
                      </li>
                      <li className="">
                        <span>{c.catch.customer}
                        </span>
                        <span className="ctm-b z-bad">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                            <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                          </svg>
                        </span>
                        <i className="ctm-d off" />
                      </li>
                    </ul>
                    <p className="ctm-r">
                      <small>{c.catch.todayFoundBy}
                      </small>
                      <span>{c.catch.oneStarReviewsIn}
                      </span>
                    </p>
                    <p className="ctm-r ok">
                      <small>{c.catch.withUsCaughtAt}
                      </small>
                      <span>{c.catch.endToEnd}
                      </span>
                    </p>
                    <dl className="ctm-w">
                      <div>
                        <dt>{c.catch.aIDrafts}
                        </dt>
                        <dd>{c.catch.runsTheJourneyAcross}
                        </dd>
                      </div>
                      <div>
                        <dt>{c.catch.engineerDecides}
                        </dt>
                        <dd>{c.catch.picksTheDevicesYour}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="catch-1" n="03" title={c.catch.theDashboardTimesOut} tag={c.catch.logisticsAndSupplyChain}>
<p className="rk-ct-d">{c.catch.theTestThatCatches4}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.catch.bugReport}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="ctm">
                    <ul className="ctm-t">
                      <li className="ctm-h">
                        <span />
                        <b>{c.catch.today}
                        </b>
                        <b>{c.catch.withUs}
                        </b>
                      </li>
                      <li className="">
                        <span>{c.catch.pullRequest}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d past" />
                      </li>
                      <li className="">
                        <span>{c.catch.endToEnd}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d past" />
                      </li>
                      <li className="hit">
                        <span>{c.catch.releaseCheck}
                        </span>
                        <i className="ctm-d" />
                        <span className="ctm-b z-good">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                            <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                          </svg>
                        </span>
                      </li>
                      <li className="">
                        <span>{c.catch.production}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d off" />
                      </li>
                      <li className="">
                        <span>{c.catch.customer}
                        </span>
                        <span className="ctm-b z-bad">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                            <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                          </svg>
                        </span>
                        <i className="ctm-d off" />
                      </li>
                    </ul>
                    <p className="ctm-r">
                      <small>{c.catch.todayFoundBy}
                      </small>
                      <span>{c.catch.yourBiggestCustomerDuring}
                      </span>
                    </p>
                    <p className="ctm-r ok">
                      <small>{c.catch.withUsCaughtAt}
                      </small>
                      <span>{c.catch.releaseCheck}
                      </span>
                    </p>
                    <dl className="ctm-w">
                      <div>
                        <dt>{c.catch.aIDrafts}
                        </dt>
                        <dd>{c.catch.buildsRealisticTestData}
                        </dd>
                      </div>
                      <div>
                        <dt>{c.catch.engineerDecides}
                        </dt>
                        <dd>{c.catch.setsTheLimitThe}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="catch-1" n="04" title={c.catch.aScreenReaderCant} tag={c.catch.fintech}>
<p className="rk-ct-d">{c.catch.theTestThatCatches5}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.catch.bugReport}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="ctm">
                    <ul className="ctm-t">
                      <li className="ctm-h">
                        <span />
                        <b>{c.catch.today}
                        </b>
                        <b>{c.catch.withUs}
                        </b>
                      </li>
                      <li className="">
                        <span>{c.catch.pullRequest}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d past" />
                      </li>
                      <li className="hit">
                        <span>{c.catch.endToEnd}
                        </span>
                        <i className="ctm-d" />
                        <span className="ctm-b z-good">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                            <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                          </svg>
                        </span>
                      </li>
                      <li className="">
                        <span>{c.catch.releaseCheck}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d off" />
                      </li>
                      <li className="">
                        <span>{c.catch.production}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d off" />
                      </li>
                      <li className="">
                        <span>{c.catch.customer}
                        </span>
                        <span className="ctm-b z-bad">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                            <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                          </svg>
                        </span>
                        <i className="ctm-d off" />
                      </li>
                    </ul>
                    <p className="ctm-r">
                      <small>{c.catch.todayFoundBy}
                      </small>
                      <span>{c.catch.aUserComplaintOr}
                      </span>
                    </p>
                    <p className="ctm-r ok">
                      <small>{c.catch.withUsCaughtAt}
                      </small>
                      <span>{c.catch.endToEnd}
                      </span>
                    </p>
                    <dl className="ctm-w">
                      <div>
                        <dt>{c.catch.aIDrafts}
                        </dt>
                        <dd>{c.catch.flagsIssuesOnEvery}
                        </dd>
                      </div>
                      <div>
                        <dt>{c.catch.engineerDecides}
                        </dt>
                        <dd>{c.catch.testsByHandWhat}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="catch-1" n="05" title={c.catch.theAIAssistantQuotes} tag={c.catch.realEstate}>
<p className="rk-ct-d">{c.catch.theTestThatCatches6}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.catch.bugReport}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="ctm">
                    <ul className="ctm-t">
                      <li className="ctm-h">
                        <span />
                        <b>{c.catch.today}
                        </b>
                        <b>{c.catch.withUs}
                        </b>
                      </li>
                      <li className="">
                        <span>{c.catch.pullRequest}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d past" />
                      </li>
                      <li className="">
                        <span>{c.catch.endToEnd}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d past" />
                      </li>
                      <li className="hit">
                        <span>{c.catch.releaseCheck}
                        </span>
                        <i className="ctm-d" />
                        <span className="ctm-b z-good">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                            <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                          </svg>
                        </span>
                      </li>
                      <li className="">
                        <span>{c.catch.production}
                        </span>
                        <i className="ctm-d" />
                        <i className="ctm-d off" />
                      </li>
                      <li className="">
                        <span>{c.catch.customer}
                        </span>
                        <span className="ctm-b z-bad">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                            <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                          </svg>
                        </span>
                        <i className="ctm-d off" />
                      </li>
                    </ul>
                    <p className="ctm-r">
                      <small>{c.catch.todayFoundBy}
                      </small>
                      <span>{c.catch.aScreenshotACustomer}
                      </span>
                    </p>
                    <p className="ctm-r ok">
                      <small>{c.catch.withUsCaughtAt}
                      </small>
                      <span>{c.catch.releaseCheck}
                      </span>
                    </p>
                    <dl className="ctm-w">
                      <div>
                        <dt>{c.catch.aIDrafts}
                        </dt>
                        <dd>{c.catch.scoresEveryAnswer}
                        </dd>
                      </div>
                      <div>
                        <dt>{c.catch.engineerDecides}
                        </dt>
                        <dd>{c.catch.decidesWhatCountsAs}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div></OpenRow>
</OpenRows>{" "}
      </div>{" "}
    </section>
  );
}
