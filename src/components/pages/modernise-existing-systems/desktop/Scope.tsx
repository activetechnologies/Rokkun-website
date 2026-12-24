/* modernise-existing-systems · desktop · section "scope". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Scope() {
  return (
    <section className="sec" id="scope">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap dz">{" "}
        <div className="dz-l">{" "}
          <p className="eb" data-rv="">{c.scope.yourData}
          </p>
          <h2 className="h2" data-rv="">{c.scope.yourDataComesWith}
          </h2>{" "}
          <p className="rk-lead dz-p st-lead" data-rv="">{c.scope.dataIsUsuallyThe}
          </p>{" "}
          <p className="dz-n" data-rv="">
            <b>{c.scope.afterCutover}
            </b>{" "}{c.scope.everyReportAndDashboard}
          </p>{" "}
          <a href="/ai-transformation/prepare-your-data-and-systems" className="lk" data-rv="">
            <span>{c.offer.prepareYourDataAnd}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>{" "}
        </div>{" "}
        <ol className="dz-r" data-stagger="">{" "}
          <li>
            <small>{"01"}
            </small>
            <h3>{c.scope.inventory}
            </h3>
            <p>{c.scope.everyTableFileIntegration}
            </p>
          </li>{" "}
          <li>
            <small>{"02"}
            </small>
            <h3>{c.scope.profile}
            </h3>
            <p>{c.scope.dataQualityMeasuredBefore}
            </p>
          </li>{" "}
          <li>
            <small>{"03"}
            </small>
            <h3>{c.scope.map}
            </h3>
            <p>{c.scope.sourceToTargetRules}
            </p>
          </li>{" "}
          <li>
            <small>{"04"}
            </small>
            <h3>{c.scope.clean}
            </h3>
            <p>{c.scope.duplicatesRemovedGapsFixed}
            </p>
          </li>{" "}
          <li>
            <small>{"05"}
            </small>
            <h3>{c.scope.rehearse}
            </h3>
            <p>{c.scope.theMigrationRunOn}
            </p>
          </li>{" "}
          <li>
            <small>{"06"}
            </small>
            <h3>{c.scope.reconcile}
            </h3>
            <p>{c.scope.countsTotalsAndFields}
            </p>
          </li>{" "}
        </ol>{" "}
      </div>{" "}
    </section>
  );
}
