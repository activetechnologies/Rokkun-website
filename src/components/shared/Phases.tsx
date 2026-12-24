/**
 * Studio theme: the phases of an engagement (docs/STYLE.md, "Phases"). The names themselves are the headline; the blue line sits under the
 * chosen one. Below: its words on the left, its sample on one blue stage on the right. Every phase keeps the same height, so choosing one
 * never moves the page. A click only: assets/ds/st-phases.js. Styles: assets/ds/st-phases.css. The words and samples come from the page.
 */
import type { ReactNode } from 'react';

export type Phase = { name: string; title: string; text: string; output: string };
type Props = { id: string; label: string; phases: readonly Phase[]; outputLabel: string; nextLabel: string; last: { label: string; href: string }; lead: ReactNode; samples: readonly ReactNode[] };

export default function Phases({ id, label, phases, outputLabel, nextLabel, last, lead, samples }: Props) {
  return (
    <div className="phz">
      <div className="phz-n" role="tablist" aria-label={label}>
        {phases.map((p, i) => (
          <button key={p.name} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={!i} tabIndex={i ? -1 : 0}>{p.name}.</button>
        ))}
      </div>
      <div className="phz-l">{lead}</div>
      <div className="phz-k" aria-hidden="true"><i /></div>
      <div className="phz-w">
        {phases.map((p, i) => (
          <div key={p.name} className={i ? 'phz-b' : 'phz-b on'} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <div className="phz-o">
              <small>{outputLabel}</small>
              <p>{p.output}</p>
            </div>
            {phases[i + 1]
              ? <button type="button" className="phz-x" data-to={i + 1}><span>{nextLabel} {phases[i + 1].name}</span><i aria-hidden="true">→</i></button>
              : <a className="phz-x" href={last.href}><span>{last.label}</span><i aria-hidden="true">↓</i></a>}
          </div>
        ))}
      </div>
      <div className="phz-v">
        {samples.map((s, i) => <div key={phases[i].name} className={i ? 'phz-c' : 'phz-c on'}>{s}</div>)}
      </div>
    </div>
  );
}

/** One sample: a white card with a title, the word "Sample" and a closing note. `rows` draws label and value; anything else goes in as children. */
export function Sample({ title, tag, note, rows, children }: { title: string; tag: string; note: string; rows?: readonly (readonly [string, string])[]; children?: ReactNode }) {
  return (
    <figure className="phz-s">
      <figcaption><b>{title}</b><small>{tag}</small></figcaption>
      {rows && <ul className="phz-kv">{rows.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>}
      {children}
      <p>{note}</p>
    </figure>
  );
}
