/* modernise-existing-systems · desktop · section "run". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Run() {
  return (
    <section className="sec" id="run">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.run.howWeWork}
            </p>
            <h2 className="h2" data-rv="">{c.run.fourStepsTheBusiness}
            </h2>
          </div>{" "}
          <p data-rv="">{c.run.weUseThe}{" "}
            <a className="ul" href="https://martinfowler.com/bliki/StranglerFigApplication.html" style={{ "color": "var(--acc)" }}>{c.run.stranglerFigPattern}
            </a>{c.run.theNewSystemGrows}
          </p>
        </div>{" "}
        <ol className="qsteps" data-stagger="" data-in="">{" "}
          <li>
            <small>{"01"}
              <em className="mtag">{c.run.startHere}
              </em>
            </small>
            <h3>{c.run.understand}
            </h3>
            <p>{c.run.weMapTheSystem}
            </p>
            <div className="mb" aria-hidden="true">
              <i className="o" style={{ "--w": "100%" }} />
              <i className="n" style={{ "--w": "0%" }} />
            </div>
            <p className="mbl">{c.run.oldSystemRunsEverything}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.theModernisationMapAnd}
            </p>
          </li>{" "}
          <li>
            <small>{"02"}
            </small>
            <h3>{c.run.plan}
            </h3>
            <p>{c.run.weChooseTheOption}
            </p>
            <div className="mb" aria-hidden="true">
              <i className="o" style={{ "--w": "100%" }} />
              <i className="n" style={{ "--w": "0%" }} />
            </div>
            <p className="mbl">{c.run.nothingChangesForUsers}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.aStagedPlanWith}
            </p>
          </li>{" "}
          <li>
            <small>{"03"}
            </small>
            <h3>{c.run.moderniseSliceBySlice}
            </h3>
            <p>{c.run.oldAndNewRun}
            </p>
            <div className="mb" aria-hidden="true">
              <i className="o" style={{ "--w": "45%" }} />
              <i className="n" style={{ "--w": "55%" }} />
            </div>
            <p className="mbl">{c.run.usersMoveAcrossA}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.workingReleasesAndThe}
            </p>
          </li>{" "}
          <li>
            <small>{"04"}
            </small>
            <h3>{c.run.cutOverAndRetire}
            </h3>
            <p>{c.run.usersMoveInGroups}
            </p>
            <div className="mb" aria-hidden="true">
              <i className="o" style={{ "--w": "0%" }} />
              <i className="n" style={{ "--w": "100%" }} />
            </div>
            <p className="mbl">{c.run.oldSystemSwitchedOff}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.allCodeAndIP}
            </p>
          </li>{" "}
        </ol>{" "}
        <div className="qfoot" data-rv="">
          <a href="#contact" className="lk">
            <span>{c.run.askAboutAModernisation}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <p>{c.run.cutoverIsPlannedTo}
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
