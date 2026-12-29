/**
 * One small comparison per question, on phones and tablets (Akshay, 28 Dec 2026).
 * Our answer always stands there on pale blue; the others open under it. The first is open.
 * `CompareSwitch` is one white card: a switcher, what the chosen one gives you, and on blue below it what we give.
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
    <div className="rg8 rg8-c rv" id="rg8" data-unique="">
      <div className="rg8-sw" role="group" aria-label={label}>
        {others.map((who, n) => <button type="button" key={who} aria-pressed={n === 0}>{who}</button>)}
        <i aria-hidden="true" />
      </div>
      <dl className="rg8-f">
        {rows.map((r) => (
          <div key={r.name}>
            <dt>{r.name}</dt>
            {/* all three answers share one place, so the card keeps its height when another one is chosen */}
            <dd className="rg8-o">
              {others.map((who, n) => <span key={who} data-off={n === 0 ? undefined : ''}>{whole(r.others[n])}</span>)}
            </dd>
          </div>
        ))}
      </dl>
      <div className="rg8-us st-on-blue">
        <h3>{us}</h3>
        <ul>
          {rows.map((r) => (
            <li key={r.name}>
              <span className="rk-tick" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></span>
              <span>{whole(r.us)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
