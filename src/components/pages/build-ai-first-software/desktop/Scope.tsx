/* build-ai-first-software · desktop · section "scope". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Scope() {
  return (
    <section className="sec" id="scope">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap dz">{" "}
        <div className="dz-l">{" "}
          <p className="eb" data-rv="">{c.scope.foundations}
          </p>
          <h2 className="h2" data-rv="">{c.scope.builtRightOnceSo}
          </h2>{" "}
          <p className="rk-lead dz-p st-lead" data-rv="">{c.scope.earlyChoicesInA}
          </p>{" "}
          <p className="dz-n" data-rv="">
            <b>{c.scope.oneTeamMakesThese}
            </b>{" "}{c.scope.discoveryUXAndUI}
          </p>{" "}
        </div>{" "}
        <ol className="dz-r" data-stagger="">{" "}
          <li>
            <small>{"01"}
            </small>
            <h3>{c.scope.architecture}
            </h3>
            <p>{c.scope.structuredSoNewFeatures}
            </p>
          </li>{" "}
          <li>
            <small>{"02"}
            </small>
            <h3>{c.scope.theRightDatabase}
            </h3>
            <p>{c.scope.chosenForYourData}
            </p>
          </li>{" "}
          <li>
            <small>{"03"}
            </small>
            <h3>{c.scope.speedAsYouGrow}
            </h3>
            <p>{c.scope.staysFastAsUsers}
            </p>
          </li>{" "}
          <li>
            <small>{"04"}
            </small>
            <h3>{c.scope.readyForAIAgents}
            </h3>
            <p>{c.scope.secureAPIsAndPermissions}
            </p>
          </li>{" "}
          <li>
            <small>{"05"}
            </small>
            <h3>{c.scope.reportingBuiltIn}
            </h3>
            <p>{c.scope.dataOrganisedForReporting}
            </p>
          </li>{" "}
          <li>
            <small>{"06"}
            </small>
            <h3>{c.scope.securityAndRecovery}
            </h3>
            <p>{c.scope.accessControlBackupsAnd}
            </p>
          </li>{" "}
        </ol>{" "}
      </div>{" "}
    </section>
  );
}
