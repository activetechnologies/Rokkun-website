/**
 * Studio theme: the phases of an engagement (docs/STYLE.md, "Phases"). The names themselves are the headline, in large words under the lead line of
 * the section; the blue line sits under the chosen one. Below: its words on the left, its sample on a white card on the right, both from the same top edge.
 * Every phase keeps the same height, so choosing one never moves the page. A click only: assets/ds/st-phases.js. Styles: assets/ds/st-phases.css. The words and samples come from the page.
 */
import type { ReactNode } from 'react';
import { NextButton, NextWords } from './NextButton';

export type Phase = { name: string; title: string; text: string; output: string };
type Props = { id: string; label: string; phases: readonly Phase[]; outputLabel: string; nextLabel: string; last: { label: string; href: string }; samples: readonly ReactNode[] };

export default function Phases({ id, label, phases, outputLabel, nextLabel, last, samples }: Props) {
  return (
    <div className="phz">
      <div className="phz-n" role="tablist" aria-label={label}>
        {phases.map((p, i) => (
          <button key={p.name} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={!i} tabIndex={i ? -1 : 0}>{p.name}.</button>
        ))}
      </div>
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
              ? <NextButton className="phz-x" words={nextLabel} name={phases[i + 1].name} data-to={String(i + 1)} />
              : <a className="btn st-nx phz-x down" href={last.href}><NextWords words={last.label} /></a>}
          </div>
        ))}
      </div>
      <div className="phz-v">
        {samples.map((s, i) => <div key={phases[i].name} className={i ? 'phz-c' : 'phz-c on'}>{s}</div>)}
      </div>
    </div>
  );
}

/** One sample: a white card with a title, the word "Sample" and a closing note. `rows` draws label and value, `big` for a few key figures; anything else goes in as children. */
export function Sample({ title, tag, note, rows, big, children }: { title: string; tag: string; note: string; rows?: readonly (readonly [string, string])[]; big?: boolean; children?: ReactNode }) {
  return (
    <figure className="phz-s">
      <figcaption><b>{title}</b><small>{tag}</small></figcaption>
      {rows && <ul className={big ? 'phz-kv big' : 'phz-kv'}>{rows.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>}
      {children}
      <p>{note}</p>
    </figure>
  );
}
