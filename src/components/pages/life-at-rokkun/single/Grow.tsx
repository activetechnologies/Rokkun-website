/* life-at-rokkun · single · section "grow". Words live in src/content/pages/life-at-rokkun.ts. */
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;

export default function Grow() {
  return (
    <section className="ab-band ab-paper soft" id="grow">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head st-head">
          <div>
            <span className="ab-k eb">{c.grow.learningAndGrowth}
            </span>
            <h2 className="ab-h2 h2">{c.grow.youGrowByBuilding}
            </h2>
          </div>
          <p className="ab-intro st-lead">{c.grow.everyEngineerGetsA}
          </p>
        </div>{" "}
        <div className="rk-stats la-stats" data-st="">
          <div className="rk-cell">
            <b className="la-fig" data-to="11" data-suf="%">{c.grow.s11}
            </b>
            <span>{c.grow.ofRevenueSpentOn}
            </span>
          </div>
          <div className="rk-cell">
            <b className="la-fig" data-to="20" data-suf="+">{c.grow.s20}
            </b>
            <span>{c.grow.reusableSystemsBuiltIn}
            </span>
          </div>
          <div className="rk-cell">
            <b className="la-fig" data-to="5" data-suf="">{"5"}
            </b>
            <span>{c.grow.mentorsOnOurCatalyst}
            </span>
          </div>
          <div className="rk-cell">
            <b className="la-fig" data-to="100" data-suf="+">{c.grow.s100}
            </b>
            <span>{c.grow.engineersAndProductManagers}
            </span>
          </div>
        </div>{" "}
        <ul className="la-ways" data-st="">
          {[[c.grow.researchLab, c.grow.tryNewModelsAnd], [c.grow.mentors, c.grow.aSeniorEngineerMentors], [c.grow.aILiteracy, c.grow.programmesForLeadersBuilders]].map(([name, text]) => (
            <li key={name}><h3>{name}</h3><p>{text}</p></li>
          ))}
        </ul>{" "}
      </div>{" "}
    </section>
  );
}
