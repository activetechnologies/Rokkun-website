/* The sample screen beside a use case. The words are made-up data; every card says "Sample". */
import type { CSSProperties, ReactNode } from 'react';
import { shared } from '@/content/industries/shared';
import type { Sample, SampleRow } from '@/content/industries/types';

/** `--i` is the place in the entrance: parts appear one after another. */
const at = (i: number, more = {}) => ({ '--i': i, ...more }) as CSSProperties;

const Row = ({ i, r }: { i: number; r: SampleRow }) => (
  <div className="sm-r" style={at(i)}>
    <span>{r.label}</span>
    {r.state ? <span className={`rk-pill ${r.state === 'ok' ? 'ok' : 'miss'}`}>{r.value}</span> : <span>{r.value}</span>}
  </div>
);
const Rows = ({ rows, from }: { rows: SampleRow[]; from: number }) => <>{rows.map((r, i) => <Row key={i} i={from + i} r={r} />)}</>;

const Line = ({ d }: { d: string }) => <path className="dr" pathLength="1" d={d} fill="none" stroke="#386AF8" strokeWidth="2" strokeLinecap="round" />;
const SPARK = ['M2 16C14 14 22 18 34 12S58 10 78 6', 'M2 6C16 8 24 7 38 12S60 15 78 18', 'M2 8C14 5 26 12 40 10S62 17 78 16', 'M2 18C16 17 28 14 42 13S64 8 78 6'];
const STOPS = [0, 34, 68, 100];
const WAVE = Array.from({ length: 44 }, (_, i) => Math.round(18 + 78 * Math.abs(Math.sin(i * 0.83) * Math.cos(i * 0.31))));

function body(s: Sample, drawings?: Record<string, ReactNode>): ReactNode {
  switch (s.kind) {
    case 'rows': return <Rows rows={s.rows} from={0} />;
    case 'chat': return s.messages.map((m, i) => <div key={i} className={i % 2 ? 'sm-m r' : 'sm-m'} style={at(i)}>{m}</div>);
    case 'trend': return (
      <>
        <svg viewBox="0 0 400 140" role="img" aria-label={`${s.title}: a line rising past an alert level`}>
          {[30, 62, 126].map((y) => <path key={y} d={`M0 ${y}H400`} stroke="#EDF0F5" />)}
          <path d="M0 94H400" stroke="#E8B04B" strokeWidth="1.5" strokeDasharray="4 5" />
          <path className="dr" pathLength="1" d={s.line} fill="none" stroke="#386AF8" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={s.dot[0]} cy={s.dot[1]} r="5" fill="#fff" stroke="#8A5A12" strokeWidth="2" />
        </svg>
        <Row i={3} r={s.row} />
      </>
    );
    case 'wave': return (
      <>
        <div className="sm-w" aria-hidden="true">{WAVE.map((h, i) => <i key={i} style={at(i, { '--h': h })} />)}</div>
        <Rows rows={s.rows} from={1} />
      </>
    );
    case 'grid': return (
      <>
        <div className="sm-g" role="img" aria-label={s.alt}>{Array.from({ length: s.count }, (_, i) => <i key={i} className={s.marked.includes(i) ? 'a' : undefined} />)}</div>
        <Rows rows={s.rows} from={1} />
      </>
    );
    case 'route': return (
      <>
        <div className="sm-v" aria-hidden="true">{STOPS.map((x, i) => <i key={x} className={i === s.step ? 'now' : i > s.step ? 'e' : undefined} style={{ left: `${x}%` }} />)}</div>
        <Rows rows={s.rows} from={1} />
      </>
    );
    case 'dash': return s.figures.map((f, i) => (
      <div key={f.label} className="sm-r sm-k" style={at(i)}><span>{f.label}</span><svg viewBox="0 0 80 24" aria-hidden="true"><Line d={SPARK[f.line]} /></svg><b>{f.value}</b></div>
    ));
    case 'bars': {
      const top = Math.max(...s.values.map(([, n]) => n));
      return (
        <>
          <div className="sm-f" role="img" aria-label={s.alt} style={{ gridTemplateColumns: `repeat(${s.values.length},1fr)` }}>
            {s.values.map(([name, n], i) => <div key={name}><b>{n}</b><i className={n === top ? 'h' : undefined} style={at(i, { '--h': Math.round((n / top) * 90) })} /><span>{name}</span></div>)}
          </div>
          <Rows rows={s.rows} from={3} />
        </>
      );
    }
    case 'drawing': {
      const drawing = drawings?.[s.drawing];
      if (!drawing) throw new Error(`No drawing called ${s.drawing}`);
      return <>{drawing}<Rows rows={s.rows} from={s.from} /></>;
    }
  }
}

export default function SampleScreen({ sample, drawings }: { sample: Sample; drawings?: Record<string, ReactNode> }) {
  return (
    <div className="sm">
      <div className="sm-h"><span>{sample.title}</span><span>{shared.useCases.sample}</span></div>
      <div className={sample.kind === 'chat' ? 'sm-c' : 'sm-b'}>{body(sample, drawings)}</div>
    </div>
  );
}
