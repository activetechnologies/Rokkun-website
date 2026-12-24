/* data-and-systems · mobile · section "scope". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';
import Onicx from '../sections/Onicx';

const c = content.sections;

export default function Scope() {
  return (
    <section className="s gy" id="scope" data-ch="How we scope it">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.scope.howWeScopeIt}
          </span>
          <h2 className="h2 kt">{c.scope.scopedToOneUse}
          </h2>
          <p className="ld rv">{c.scope.weBuildWhatYour}
          </p>
        </div>{" "}
        <div className="uc" id="uc">{" "}
          <div className="ucc" id="uc1">
            <div className="ucc-h">
              <span>{c.scope.useCase1}
              </span>
              <b>{c.top.invoiceProcessing}
              </b>
            </div>
            <ul>
              <li>{c.scope.pipelines}
              </li>
              <li>{c.scope.metricDefinitions}
              </li>
              <li>{c.scope.accessRules}
              </li>
              <li>{c.scope.eRPIntegration}
              </li>
              <li>{c.scope.qualityChecks}
              </li>
              <li>{c.scope.documentIndex}
              </li>
            </ul>
          </div>{" "}
          <div className="uc-j" aria-hidden="true">
            <i />
            <span id="ucn">{c.scope.s0Of5Reused}
            </span>
          </div>{" "}
          <div className="ucc u2" id="uc2">
            <div className="ucc-h">
              <span>{c.scope.useCase2}
              </span>
              <b>{c.scope.supplierQueries}
              </b>
            </div>
            <ul>
              <li className="re">{c.scope.pipelines}
              </li>
              <li className="re">{c.scope.metricDefinitions}
              </li>
              <li className="re">{c.scope.accessRules}
              </li>
              <li className="re">{c.scope.eRPIntegration}
              </li>
              <li className="re">{c.scope.qualityChecks}
              </li>
              <li className="nw2">{c.scope.cRMIntegration}
              </li>
            </ul>
          </div>{" "}
          <p className="uc-k">
            <span>
              <i className="k1" />{c.scope.builtNew}
            </span>
            <span>
              <i className="k2" />{c.scope.reused}
            </span>
            <span>
              <i className="k3" />{c.scope.newForUseCase}
            </span>
            <em>{c.scope.illustration}
            </em>
          </p>{" "}
        </div>{" "}
        <p className="uc-s rv">{c.scope.theSecondUseCase}
        </p>{" "}
      </div>{" "}
      <div className="w oxm-sub">{" "}
        <div className="hd">
          <span className="eb rv">{c.scope.rokkunONICX}
          </span>
          <h3 className="h2 kt">{c.scope.theFoundationEveryAgent}
          </h3>
          <p className="ld rv">{c.scope.whatWeBuildHere}
          </p>
        </div>{" "}
        <Onicx v="m" />
      </div>{" "}
    </section>
  );
}
