/* modernise-existing-systems · mobile · section "scope". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Scope() {
  return (
    <section className="s gy" id="scope" data-ch="Your data">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.scope.yourData}
          </span>
          <h2 className="h2 kt">{c.scope.yourDataComesWith}
          </h2>
          <p className="ld rv st-lead">{c.scope.dataIsUsuallyThe}
          </p>
        </div>{" "}
        <div className="rc8 rv" id="rc8" data-unique="" data-r="97.8,99.6,100">{" "}
          <div className="rc8-h">
            <div>
              <span>{c.scope.reconciliationLedgerIllustration}
              </span>
              <b>{c.scope.oldSystemAgainstNew}
              </b>
            </div>
            <div className="rc8-tb" role="tablist" aria-label={c.scope.rehearsal}>
              <button type="button" role="tab" aria-selected="false" data-k="0">{c.scope.run1}
              </button>
              <button type="button" role="tab" aria-selected="false" data-k="1">{c.scope.run2}
              </button>
              <button type="button" role="tab" aria-selected="false" data-k="2">{c.scope.run3}
              </button>
            </div>
          </div>{" "}
          <p className="rc8-sc">
            <b className="rc8-pct">{"0"}
            </b>
            <em>{"%"}
            </em>
            <span className="rc8-vd">{c.scope.ofRecordsMatch}
            </span>
          </p>{" "}
          <span className="rc8-th" aria-hidden="true">
            <i className="rc8-fill" />
            <i className="rc8-tk" />
          </span>{" "}
          <p className="rc8-tl">
            <span>{c.scope.passThreshold100Agreed}
            </span>
          </p>{" "}
          <p className="rc8-lh" aria-hidden="true">
            <span>{c.offer.table}
            </span>
            <span>{c.offer.old}
            </span>
            <span>{c.top.new}
            </span>
            <span />
          </p>{" "}
          <ul className="rc8-l">
            <li className="rc8-r" data-o="48210" data-n="48210,48210,48210" data-w="||">
              <span className="rc8-nm">{c.offer.customers}
              </span>
              <span className="rc8-c rc8-co">{c.offer.s48210}
              </span>
              <span className="rc8-c rc8-new">{"0"}
              </span>
              <em className="rc8-st">
                <i />
                <span>{c.scope.waiting}
                </span>
              </em>
              <span className="rc8-why" />
            </li>
            <li className="rc8-r" data-o="1204388" data-n="1176402,1204388,1204388" data-w="Duplicates in source||">
              <span className="rc8-nm">{c.offer.orders}
              </span>
              <span className="rc8-c rc8-co">{c.scope.s1204388}
              </span>
              <span className="rc8-c rc8-new">{"0"}
              </span>
              <em className="rc8-st">
                <i />
                <span>{c.scope.waiting}
                </span>
              </em>
              <span className="rc8-why" />
            </li>
            <li className="rc8-r" data-o="312940" data-n="309512,311688,312940" data-w="Unmapped status codes|Rounding on old totals|">
              <span className="rc8-nm">{c.offer.invoices}
              </span>
              <span className="rc8-c rc8-co">{c.scope.s312940}
              </span>
              <span className="rc8-c rc8-new">{"0"}
              </span>
              <em className="rc8-st">
                <i />
                <span>{c.scope.waiting}
                </span>
              </em>
              <span className="rc8-why" />
            </li>
            <li className="rc8-r" data-o="9615" data-n="9615,9615,9615" data-w="||">
              <span className="rc8-nm">{c.scope.stockItems}
              </span>
              <span className="rc8-c rc8-co">{c.scope.s9615}
              </span>
              <span className="rc8-c rc8-new">{"0"}
              </span>
              <em className="rc8-st">
                <i />
                <span>{c.scope.waiting}
                </span>
              </em>
              <span className="rc8-why" />
            </li>
            <li className="rc8-r" data-o="38" data-n="36,38,38" data-w="Two reports with no source rule||">
              <span className="rc8-nm">{c.scope.monthlySalesReport}
              </span>
              <span className="rc8-c rc8-co">{c.scope.s38}
              </span>
              <span className="rc8-c rc8-new">{"0"}
              </span>
              <em className="rc8-st">
                <i />
                <span>{c.scope.waiting}
                </span>
              </em>
              <span className="rc8-why" />
            </li>
          </ul>{" "}
          <span className="rc8-stamp" aria-hidden="true">
            <b>{c.scope.passed}
            </b>
            <i>{c.scope.s100Match}
            </i>
          </span>{" "}
        </div>{" "}
        <p className="rc8-res rv">{c.scope.only}{" "}
          <b>{c.scope.s36}
          </b>{" "}{c.scope.ofDataMigrationProjects}{" "}
          <b>{c.scope.s54}
          </b>{" "}{c.scope.ranLate}{" "}
          <a className="rk-il" href="https://www.experian.co.uk/blogs/latest-thinking/data-and-innovation/data-migration-pro-research-study/" target="_blank" rel="noopener">{c.scope.experian}{" "}
            <span className="nwr8">{c.scope.s2018}
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 2.5h5.5V8M9.5 2.5 3 9" />
              </svg>
            </span>
          </a>
        </p>{" "}
        <h3 className="rc8-sh rv">{c.scope.sixStepsEveryMigration}
        </h3>{" "}
        <ol className="rc8-g rv">
          <li className="rc8-s">
            <small>{"01"}
            </small>
            <b>{c.scope.inventory}
            </b>
            <p>{c.scope.everyTableFileIntegration}
            </p>
          </li>
          <li className="rc8-s">
            <small>{"02"}
            </small>
            <b>{c.scope.profile}
            </b>
            <p>{c.scope.dataQualityMeasuredBefore}
            </p>
          </li>
          <li className="rc8-s">
            <small>{"03"}
            </small>
            <b>{c.scope.map}
            </b>
            <p>{c.scope.sourceToTargetRules}
            </p>
          </li>
          <li className="rc8-s">
            <small>{"04"}
            </small>
            <b>{c.scope.clean}
            </b>
            <p>{c.scope.duplicatesRemovedGapsFixed}
            </p>
          </li>
          <li className="rc8-s rc8-hi">
            <small>{"05"}
            </small>
            <b>{c.scope.rehearse}
            </b>
            <p>{c.scope.theMigrationRunOn}
            </p>
          </li>
          <li className="rc8-s rc8-hi">
            <small>{"06"}
            </small>
            <b>{c.scope.reconcile}
            </b>
            <p>{c.scope.countsTotalsAndFields}
            </p>
          </li>
        </ol>{" "}
        <div className="dt6-r dg7-r rv">
          <span className="ck" aria-hidden="true">
            <svg viewBox="0 0 12 12">
              <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
            </svg>
          </span>
          <p>
            <b>{c.scope.afterCutover}
            </b>{" "}{c.scope.everyReportAndDashboard}
          </p>
        </div>{" "}
        <a className="tl" href="/ai-transformation/prepare-your-data-and-systems">
          <span>{c.offer.prepareYourDataAnd}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
      </div>{" "}
    </section>
  );
}
