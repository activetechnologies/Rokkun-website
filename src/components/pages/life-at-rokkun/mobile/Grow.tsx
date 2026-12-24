/* life-at-rokkun · mobile · section "grow": four figures in one card, then three ways to learn as rows that open. Words live in src/content/pages/life-at-rokkun.ts. */
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';
import { content } from '@/content/pages/life-at-rokkun';

const g = content.sections.grow;

const figures: [number, string, string, string][] = [
  [11, '%', g.s11, g.ofRevenueSpentOn], [20, '+', g.s20, g.reusableSystemsBuiltIn], [5, '', '5', g.mentorsOnOurCatalyst], [100, '+', g.s100, g.engineersAndProductManagers],
];
const ways = [[g.researchLab, g.tryNewModelsAnd], [g.mentors, g.aSeniorEngineerMentors], [g.aILiteracy, g.programmesForLeadersBuilders]];

export default function Grow() {
  return (
    <section className="ab-band ab-paper soft" id="grow">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{g.learningAndGrowth}</span>
            <h2 className="ab-h2 h2">{g.youGrowByBuilding}</h2>
          </div>
          <p className="ab-intro st-lead">{g.everyEngineerGetsA}</p>
        </div>
        <ul className="abm-st" data-rv="">
          {figures.map(([to, unit, value, label]) => <li key={label}><b data-to={to} data-suf={unit}>{value}</b><span>{label}</span></li>)}
        </ul>
        <OpenRows className="lm-ro">
          {ways.map(([name, text], i) => <OpenRow key={name} group="lm-grow" n={`0${i + 1}`} title={name} open={i === 0}><p>{text}</p></OpenRow>)}
        </OpenRows>
      </div>
    </section>
  );
}
