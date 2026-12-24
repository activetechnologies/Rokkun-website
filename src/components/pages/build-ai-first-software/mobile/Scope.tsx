/* build-ai-first-software · mobile · section "scope". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Scope() {
  return (
    <section className="s wh" id="scope" data-ch="Foundations">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.scope.foundations}
          </span>
          <h2 className="h2 kt">{c.scope.builtRightOnceSo}
          </h2>
          <p className="ld rv st-lead">{c.scope.earlyChoicesInA}
          </p>
        </div>{" "}
        <div className="fd5" id="fd5" data-unique="">{" "}
          <p className="fd5-h">
            <span>{c.scope.yourFoundations}
            </span>
            <em>
              <b id="fd5n">{"0"}
              </b>{" "}{c.scope.of6InPlace}
            </em>
          </p>{" "}
          <ol className="fd5-g">
            <li style={{ "--i": "0" }}>
              <small>{"01"}
              </small>
              <b>{c.scope.architecture}
              </b>
              <p>{c.scope.structuredSoNewFeatures}
              </p>
            </li>
            <li style={{ "--i": "1" }}>
              <small>{"02"}
              </small>
              <b>{c.scope.theRightDatabase}
              </b>
              <p>{c.scope.chosenForYourData}
              </p>
            </li>
            <li style={{ "--i": "2" }}>
              <small>{"03"}
              </small>
              <b>{c.scope.speedAsYouGrow}
              </b>
              <p>{c.scope.staysFastAsUsers}
              </p>
            </li>
            <li style={{ "--i": "3" }}>
              <small>{"04"}
              </small>
              <b>{c.scope.readyForAIAgents}
              </b>
              <p>{c.scope.secureAPIsAndPermissions}
              </p>
            </li>
            <li style={{ "--i": "4" }}>
              <small>{"05"}
              </small>
              <b>{c.scope.reportingBuiltIn}
              </b>
              <p>{c.scope.dataOrganisedForReporting}
              </p>
            </li>
            <li style={{ "--i": "5" }}>
              <small>{"06"}
              </small>
              <b>{c.scope.securityAndRecovery}
              </b>
              <p>{c.scope.accessControlBackupsAnd}
              </p>
            </li>
          </ol>{" "}
          <div className="fd5-t">
            <span>{c.scope.oneTeamMakesThese2}
            </span>
            <ul>
              <li>{c.run.discovery}
              </li>
              <li>{c.scope.uXAndUIDesign}
              </li>
              <li>{c.scope.webAndMobileEngineering}
              </li>
              <li>{c.scope.aIAndDataEngineering}
              </li>
              <li>{c.scope.integration}
              </li>
              <li>{c.scope.cloudAndDevOps}
              </li>
              <li>{c.scope.qAAndSecurityTesting}
              </li>
              <li>{c.scope.launchAndSupport}
              </li>
            </ul>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
