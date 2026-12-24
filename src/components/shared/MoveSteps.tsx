/**
 * Studio theme: where a stage page sits in Rokkun MOVE™ (docs/STYLE.md, "MOVE steps"). The four letters of the homepage in one row; the
 * page's own step is filled with brand blue and leads down the page, the other three lead to their own pages. Rows on phones, two by two on tablets.
 * When the row comes into view the letters fill one after another and only the page's own stays (assets/ds/st-move.js). Styles: assets/ds/st-move.css. Only the link is clickable. The words come from the page.
 */
const LETTERS = [
  ['0 0 319.5 314.8', 'M0.0 308.8V6.1H96.9L156.1 273.8H163.4L222.6 6.1H319.5V308.8H269.1V43.5H261.8L202.9 308.8H116.5L57.7 43.5H50.4V308.8Z'],
  ['351.1 0 246.2 314.8', 'M474.2 314.8Q417.8 314.8 384.5 283.5Q351.1 252.1 351.1 193.3V121.5Q351.1 62.7 384.5 31.4Q417.8 0.0 474.2 0.0Q530.6 0.0 564.0 31.4Q597.3 62.7 597.3 121.5V193.3Q597.3 252.1 564.0 283.5Q530.6 314.8 474.2 314.8ZM474.2 268.3Q508.0 268.3 526.7 248.5Q545.4 228.7 545.4 194.9V119.9Q545.4 86.1 526.7 66.3Q508.0 46.5 474.2 46.5Q440.8 46.5 421.9 66.3Q403.0 86.1 403.0 119.9V194.9Q403.0 228.7 421.9 248.5Q440.8 268.3 474.2 268.3Z'],
  ['608.8 0 250.3 314.8', 'M689.3 308.8 608.8 6.1H662.4L731.0 275.6H736.9L805.5 6.1H859.1L778.6 308.8Z'],
  ['885.0 0 195.0 314.8', 'M885.0 308.8V6.1H1077.6V53.3H936.9V132.7H1065.4V179.9H936.9V261.6H1080.0V308.8Z'],
] as const;

export type MoveStep = { name: string; when: string; text: string; link: string; href: string };

export default function MoveSteps({ steps, here }: { steps: readonly MoveStep[]; here: number }) {
  return (
    <ol className="stm">
      {steps.map((s, i) => (
        <li key={s.name} className={i === here ? 'on' : undefined} aria-current={i === here ? 'step' : undefined}>
          <div className="st-cell">
            <span className="stm-m" aria-hidden="true">
              {[0, 1].map((k) => <svg key={k} viewBox={LETTERS[i][0]}><path d={LETTERS[i][1]} /></svg>)}
            </span>
            <div>
              <h3>{s.name}</h3>
              <p className="stm-w">{s.when}</p>
              <p>{s.text}</p>
              <a className="stm-l" href={s.href}><span>{s.link}</span> <b aria-hidden="true">{i === here ? '↓' : '→'}</b></a>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
