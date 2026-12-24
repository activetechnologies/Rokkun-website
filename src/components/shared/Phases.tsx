/**
 * Studio theme: the phases of an engagement (docs/STYLE.md, "Phases"). Names on the left, one open at a time; the open one's sample on the right.
 * On phones and tablets the sample opens under its phase. Opens on a click only: assets/ds/st-phases.js. Styles: assets/ds/st-phases.css.
 * The words and the four samples come from the page.
 */
import type { ReactNode } from 'react';

export type Phase = { name: string; text: string; output: string };

export default function Phases({ phases, outputLabel, samples }: { phases: readonly Phase[]; outputLabel: string; samples: readonly ReactNode[] }) {
  return (
    <div className="phz">
      {phases.flatMap((p, i) => [
        <div key={p.name} className={i ? 'phz-i' : 'phz-i on'}>
          <h3>
            <button type="button" aria-expanded={!i}>
              <small aria-hidden="true">{`0${i + 1}`}</small>
              <span>{p.name}</span>
            </button>
          </h3>
          <div className="phz-b">
            <p>{p.text}</p>
            <p className="phz-o"><small>{outputLabel}</small>{p.output}</p>
          </div>
        </div>,
        <div key={`${p.name} sample`} className={i ? 'phz-v' : 'phz-v on'}>{samples[i]}</div>,
      ])}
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
