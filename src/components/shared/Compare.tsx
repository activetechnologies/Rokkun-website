/**
 * Rokkun beside a freelancer, an own team and a consultancy, on phones and tablets (Akshay, 29 Dec 2026).
 * One white card: a switcher, what the chosen one gives you, and on pale blue below it what we give.
 * Styles: assets/ds/st-sections.css, "one white card". The script of each page moves `.rg8-sw`.
 */
export type CompareRow = { name: string; us: string; others: string[] };

/** A word with a hyphen never breaks at the end of a line. */
const whole = (text: string) => text.split(/(\S+-\S+)/).map((t, i) => (i % 2 ? <span className="rg8-w" key={i}>{t}</span> : t));

export default function CompareSwitch({ rows, us, others, label }: { rows: CompareRow[]; us: string; others: string[]; label: string }) {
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
      <div className="rg8-us">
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
