/**
 * One small comparison per question, on phones and tablets (Akshay, 28 Dec 2026).
 * Our answer always stands there on pale blue; the others open under it. The first is open.
 * `CompareSwitch` shows one of the others at a time, chosen on a switcher, beside our answer to every question.
 * Styles: assets/ds/st-sections.css, "one small comparison". The page's own script opens and closes `.rg8-tg` and moves `.rg8-sw`.
 */
export type CompareRow = { name: string; us: string; others: string[] };

/** A word with a hyphen never breaks at the end of a line. */
const whole = (text: string) => text.split(/(\S+-\S+)/).map((t, i) => (i % 2 ? <span className="rg8-w" key={i}>{t}</span> : t));

export default function Compare({ rows, us, others }: { rows: CompareRow[]; us: string; others: string[] }) {
  return (
    <div className="rg8 rv" id="rg8" data-unique="">
      <ol className="rg8-l">
        {rows.map((r, i) => (
          <li className="rg8-r" key={r.name}>
            <h3>
              <button type="button" className="rg8-tg" aria-expanded={i === 0} aria-controls={`rg8-${i}`}>
                <span>{r.name}</span>
                <i className="pm" aria-hidden="true" />
              </button>
            </h3>
            <dl className="rg8-t us">
              <div>
                <dt>{us}</dt>
                <dd>{whole(r.us)}</dd>
              </div>
            </dl>
            <dl className="rg8-t" id={`rg8-${i}`} hidden={i !== 0}>
              {others.map((who, n) => (
                <div key={who}>
                  <dt>{who}</dt>
                  <dd>{whole(r.others[n])}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CompareSwitch({ rows, us, others, label }: { rows: CompareRow[]; us: string; others: string[]; label: string }) {
  return (
    <div className="rg8 rv" id="rg8" data-unique="">
      <div className="rg8-sw" role="group" aria-label={label}>
        {others.map((who, n) => <button type="button" key={who} aria-pressed={n === 0}>{who}</button>)}
        <i aria-hidden="true" />
      </div>
      <ol className="rg8-l">
        {rows.map((r) => (
          <li className="rg8-r" key={r.name}>
            <h3>{r.name}</h3>
            <dl className="rg8-t us">
              <div>
                <dt>{us}</dt>
                <dd>{whole(r.us)}</dd>
              </div>
            </dl>
            {/* all three answers share one place, so the page keeps its height when another one is chosen */}
            <dl className="rg8-t rg8-o">
              {others.map((who, n) => (
                <div key={who} data-off={n === 0 ? undefined : ''}>
                  <dt>{who}</dt>
                  <dd>{whole(r.others[n])}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
    </div>
  );
}
