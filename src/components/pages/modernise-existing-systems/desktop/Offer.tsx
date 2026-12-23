/* modernise-existing-systems · desktop · section "offer". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec sky" id="offer">{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.offer.whatWeDo}
            </p>
            <h2 className="h2" data-rv="">{c.offer.threePartsOfEvery}
            </h2>
          </div>{" "}
          <p data-rv="">{c.offer.forWebApplicationsMobile}
          </p>
        </div>{" "}
        <div className="bento" id="bento">{" "}
          <article className="bt bt-a" data-k="a">{" "}
            <div className="bt-top">
              <span className="num">{"01"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.assessAndMap}
            </h3>
            <p className="q">{c.offer.whatDoWeHave}
            </p>{" "}
            <div className="bt-ui m1" role="img" aria-label={c.offer.illustrationAMapOf}>{" "}
              <div className="m1-map">{" "}
                <svg className="m1-wires" viewBox="0 0 400 230" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M200 115 L80 45M200 115 L320 45M200 115 L80 185M200 115 L320 185M80 45 L80 185" />
                </svg>{" "}
                <div className="m1-n core" style={{ "left": "50%", "top": "50%" }}>
                  <b>{c.offer.orderApp}
                  </b>
                  <span>{c.offer.pHP52009}
                  </span>
                  <em className="t-mod">{c.offer.modernise}
                  </em>
                </div>{" "}
                <div className="m1-n" style={{ "left": "20%", "top": "19%" }}>
                  <b>{c.offer.billing}
                  </b>
                  <span>{c.offer.nET4}
                  </span>
                  <em className="t-con">{c.offer.connect}
                  </em>
                </div>{" "}
                <div className="m1-n" style={{ "left": "80%", "top": "19%" }}>
                  <b>{c.top.reports}
                  </b>
                  <span>{c.offer.s38Reports}
                  </span>
                  <em className="t-mod">{c.offer.rebuild}
                  </em>
                </div>{" "}
                <div className="m1-n" style={{ "left": "20%", "top": "81%" }}>
                  <b>{c.offer.warehouseDB}
                  </b>
                  <span>{c.offer.s12MRows}
                  </span>
                  <em className="t-keep">{c.offer.keep}
                  </em>
                </div>{" "}
                <div className="m1-n" style={{ "left": "80%", "top": "81%" }}>
                  <b>{c.offer.oldCRM}
                  </b>
                  <span>{c.offer.duplicate}
                  </span>
                  <em className="t-ret">{c.ready.retire}
                  </em>
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.aICodeAnalysisArchitecture}{" "}
                <span className="more">{c.offer.more}
                </span>
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"01"}
                  </span>{c.offer.assessAndMap}
                </p>
                <ul>
                  <li>{c.offer.aMapOfThe}
                  </li>
                  <li>{c.offer.whatItDoesToday}
                  </li>
                  <li>{c.offer.howPeopleUseIt}
                  </li>
                  <li>{c.offer.optionsForEachPart}
                  </li>
                </ul>
              </div>
            </div>{" "}
          </article>{" "}
          <article className="bt bt-b" data-k="b">{" "}
            <div className="bt-top">
              <span className="num">{"02"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.reEngineerInStages}
            </h3>
            <p className="q">{c.offer.howDoWeChange}
            </p>{" "}
            <div className="bt-ui m2" role="img" aria-label={c.offer.illustrationTheSameOrder}>{" "}
              <div className="m2-g">{" "}
                <div className="m2-old">
                  <p className="m2-h">{c.offer.oldScreen}
                  </p>
                  <table>
                    <tbody>
                      <tr>
                        <th>{c.offer.ord}
                        </th>
                        <th>{c.offer.cust}
                        </th>
                        <th>{c.offer.amt}
                        </th>
                        <th>{c.offer.st}
                        </th>
                      </tr>
                      <tr className="hl">
                        <td>{c.top.s4821}
                        </td>
                        <td>{c.top.hARBOURFDS}
                        </td>
                        <td>{c.offer.s124000}
                        </td>
                        <td>{c.top.d}
                        </td>
                      </tr>
                      <tr>
                        <td>{c.offer.s4822}
                        </td>
                        <td>{c.top.kESTRELLB}
                        </td>
                        <td>{c.top.s86050}
                        </td>
                        <td>{c.top.p}
                        </td>
                      </tr>
                      <tr>
                        <td>{c.top.s4823}
                        </td>
                        <td>{c.top.aVONRTL}
                        </td>
                        <td>{c.top.s31200}
                        </td>
                        <td>{c.top.n}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="m2-btns">
                    <span>{c.top.f2Save}
                    </span>
                    <span>{c.top.f5Refresh}
                    </span>
                    <span>{c.top.f9Post}
                    </span>
                  </div>
                </div>{" "}
                <div className="m2-new">
                  <p className="m2-h">{c.offer.newScreen}
                  </p>
                  <div className="m2-card">
                    <p className="k">{c.offer.order4821}
                    </p>
                    <p className="t">{c.top.harbourFoods}
                    </p>
                    <div className="row">
                      <span>{c.offer.amount}
                      </span>
                      <b>{c.offer.s1240002}
                      </b>
                    </div>
                    <div className="row">
                      <span>{c.offer.status}
                      </span>
                      <s>{c.top.delayed}
                      </s>
                    </div>
                    <div className="m2-ai">
                      <i>{c.top.aI}
                      </i>{c.offer.suggestANewDelivery}
                    </div>
                  </div>
                </div>{" "}
              </div>{" "}
              <p className="m2-f">
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>
                <b id="m2T">{"0"}
                </b>{" "}{c.offer.testsMatchTheOld}
              </p>{" "}
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.nETJavaNodeJs}{" "}
                <span className="more">{c.offer.more}
                </span>
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"02"}
                  </span>{c.offer.reEngineerInStages}
                </p>
                <ul>
                  <li>{c.offer.backEndsRebuiltAs}
                  </li>
                  <li>{c.offer.uXAndUIRedesigned}
                  </li>
                  <li>{c.offer.aPIsSoAIAnd}
                  </li>
                  <li>{c.offer.aIReadsOldCode}
                  </li>
                </ul>
              </div>
            </div>{" "}
          </article>{" "}
          <article className="bt bt-c" data-k="c">{" "}
            <div className="bt-top">
              <span className="num">{"03"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.dataMigrationAndCutover}
            </h3>
            <p className="q">{c.offer.willOurDataAnd}
            </p>{" "}
            <div className="bt-ui m3" role="img" aria-label={c.offer.illustrationAReconciliationCheck}>{" "}
              <div className="m3-h">
                <p>{c.offer.migrationRehearsal3}
                </p>
                <span>{c.offer.passThreshold100}
                </span>
              </div>{" "}
              <table className="m3-t">
                <thead>
                  <tr>
                    <th>{c.offer.table}
                    </th>
                    <th>{c.offer.old}
                    </th>
                    <th>{c.top.new}
                    </th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{c.offer.customers}
                    </td>
                    <td>{c.offer.s48210}
                    </td>
                    <td>{c.offer.s48210}
                    </td>
                    <td>
                      <s className="ok">{c.offer.match}
                      </s>
                    </td>
                  </tr>
                  <tr>
                    <td>{c.offer.orders}
                    </td>
                    <td>{c.offer.s1204882}
                    </td>
                    <td>{c.offer.s1204882}
                    </td>
                    <td>
                      <s className="ok">{c.offer.match}
                      </s>
                    </td>
                  </tr>
                  <tr id="m3Row">
                    <td>{c.offer.invoices}
                    </td>
                    <td>{c.offer.s382115}
                    </td>
                    <td id="m3New">{c.offer.s382114}
                    </td>
                    <td>
                      <s className="bad" id="m3St">{c.offer.s1Flagged}
                      </s>
                    </td>
                  </tr>
                  <tr>
                    <td>{c.offer.revenueTotal}
                    </td>
                    <td>{c.offer.s482M}
                    </td>
                    <td>{c.offer.s482M}
                    </td>
                    <td>
                      <s className="ok">{c.offer.match}
                      </s>
                    </td>
                  </tr>
                </tbody>
              </table>{" "}
              <p className="m3-f" id="m3F">{c.offer.reportsCompared}{" "}
                <b>{c.offer.s38Of38}
                </b>{" "}{c.offer.giveTheSameNumbers}
              </p>{" "}
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.postgreSQLSQLServerSnowflake}{" "}
                <span className="more">{c.offer.more}
                </span>
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"03"}
                  </span>{c.offer.dataMigrationAndCutover}
                </p>
                <ul>
                  <li>{c.offer.sourceToTargetMapping}
                  </li>
                  <li>{c.offer.cleansingAndDeDuplication}
                  </li>
                  <li>{c.offer.migrationRehearsedOnReal}
                  </li>
                  <li>{c.offer.reconciliationReportParityAnd}
                  </li>
                </ul>
              </div>
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">
          <p className="bs-vn">
            <b>{c.offer.connectBeforeYouRebuild}
            </b>{" "}{c.offer.wellTellYouIf}
          </p>
          <p className="bs-l">
            <a href="/ai-transformation/prepare-your-data-and-systems" className="lk">
              <span>{c.offer.prepareYourDataAnd}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
            <a href="/ai-first-software/build" className="lk">
              <span>{c.offer.buildAIFirstSoftware}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
