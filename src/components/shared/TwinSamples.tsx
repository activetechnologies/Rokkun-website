/**
 * The three sample pictures in "What we do" on both digital twin pages: the feeds that come in, the model's line against the real one, and the
 * note a person approves. All words come in as props. Styles: assets/ds/st-twin.css.
 */
import type { ReactNode } from 'react';

type Frame = { label: string; caption: string; state: string };

function Sample({ label, caption, state, children }: Frame & { children: ReactNode }) {
  return (
    <div className="twp" role="img" aria-label={label}>
      <p className="twp-h"><span>{caption}</span><b>{state}</b></p>
      {children}
    </div>
  );
}

const Tick = () => <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg>;

/** The systems a twin reads, one row each, every one checked. */
export function Feeds({ rows, ok, ...frame }: Frame & { rows: readonly (readonly [string, string])[]; ok: string }) {
  return (
    <Sample {...frame}>
      <ul className="twp-l twp-w">
        {rows.map(([name, text]) => <li key={name}><b>{name}</b><span>{text}</span><em><Tick />{ok}</em></li>)}
      </ul>
    </Sample>
  );
}

/** Two lines on one chart: what happened, and what the model says, with its range. `now` is where the forecast starts; `look` marks a result that needs a look (yellow). */
export function Lines({ band, actual, model, now, keys, result, look, ...frame }: Frame & {
  band: string; actual: string; model: string; now?: number; keys: readonly [string, string, string]; result: string; look?: boolean;
}) {
  return (
    <Sample {...frame}>
      <div className="twp-w"><svg className="twp-c" viewBox="0 0 400 170" preserveAspectRatio="none" aria-hidden="true">
        <path className="g" d="M0 40H400M0 85H400M0 130H400" />
        <path className="band" d={band} />
        <path className="act" d={actual} />
        <path className="mod" d={model} />
        {now !== undefined && <path className="now" d={`M${now} 10V160`} />}
      </svg></div>
      <p className="twp-k">{keys.map((x, i) => <span key={x}><i className={['act', 'mod', 'band'][i]} />{x}</span>)}<b className={look ? 'look' : undefined}>{result}</b></p>
    </Sample>
  );
}

/** One suggested change, its facts, and the person who says yes. */
export function Note({ title, text, facts, yes, no, done, ...frame }: Frame & {
  title: string; text: string; facts: readonly (readonly [string, string])[]; yes: string; no: string; done: string;
}) {
  return (
    <Sample {...frame}>
      <div className="twp-n twp-w">
        <p className="twp-t">{title}</p>
        <p>{text}</p>
        <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <p className="twp-a"><s>{yes}</s><s>{no}</s></p>
      </div>
      <p className="twp-r"><Tick />{done}</p>
    </Sample>
  );
}
