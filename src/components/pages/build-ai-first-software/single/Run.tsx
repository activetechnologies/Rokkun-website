/* build-ai-first-software · single · section "run". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Run() {
  return (
    <section className="sec" id="run">{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.run.howWeWork}
            </p>
            <h2 className="h2" data-rv="">{c.run.fourStepsFromIdea}
            </h2>
          </div>{" "}
          <p data-rv="">{c.run.weStartWithin2}
          </p>
        </div>{" "}
        <ol className="qsteps" data-stagger="" data-in="">{" "}
          <li>
            <small>{"01"}
              <em className="mtag">{c.run.startHere}
              </em>
            </small>
            <h3>{c.run.discovery}
            </h3>
            <p>{c.run.weFrameTheProblem}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.scopeArchitectureAndA}
            </p>
          </li>{" "}
          <li>
            <small>{"02"}
            </small>
            <h3>{c.run.design}
            </h3>
            <p>{c.run.aClickablePrototypeTested}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.aTestedPrototypeAnd}
            </p>
          </li>{" "}
          <li>
            <small>{"03"}
            </small>
            <h3>{c.run.buildInReleases}
            </h3>
            <p>{c.run.workingSoftwareEveryTwo}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.workingReleasesAndThe}
            </p>
          </li>{" "}
          <li>
            <small>{"04"}
            </small>
            <h3>{c.run.launchAndHandOver}
            </h3>
            <p>{c.run.dataMovedAndChecked}
            </p>
            <p className="qown">
              <span>{c.run.youOwn}
              </span>{c.run.allCodeAndIP}
            </p>
          </li>{" "}
        </ol>{" "}
        <div className="qfoot" data-rv="">
          <a href="#contact" className="lk">
            <span>{c.run.askAboutDiscovery}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <p>{c.run.ideasOutsideScopeGo}
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
