/* digital-twin-physical-assets · Why a twin: four questions, and the machine's records that answer the chosen one.
   Every record waits in a quiet pile; the ones the twin reads come down out of it, draw themselves, and a line stops where the answer is.
   Computer: the questions are rows, one open. Phone and tablet: names on top, one answer. Behaviour: js/pages/digital-twin-physical-assets/asks.js. */
import type { CSSProperties, ReactNode } from 'react';
import { content } from '@/content/pages/digital-twin-physical-assets';

const { signs: s, top } = content.sections;

/** One record as a drawing, 400 by 52. `late` is the part that needs a look, `next` what the twin expects, `off` what it sets aside. */
type Part = { d: string; as?: 'late' | 'next' | 'off' | 'limit' };
const bars = (list: [number, number][], base = 48) => list.map(([x, h]) => `M${x} ${base}V${base - h}`).join('');
const row = (from: number, to: number, step: number, h: (i: number) => number): [number, number][] =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => [from + i * step, h(i)]);

const records: { name: string; parts: Part[] }[] = [
  { name: s.recordVibration, parts: [
    { d: 'M0 10H400', as: 'limit' },
    { d: 'M0 44L16 42L32 45L48 41L64 44L80 42L96 43L112 40L128 43L144 40L160 41L176 38L192 40L208 36L224 37L240 32' },
    { d: 'M240 32L272 27L304 21L336 14L360 8L380 3', as: 'next' }] },
  { name: s.recordRunHours, parts: [{ d: 'M0 34L68 8V48L172 8V48L240 22' }, { d: 'M240 22L280 7', as: 'next' }] },
  { name: s.recordPastFailures, parts: [{ d: 'M0 48H400' }, { d: 'M68 48V14M172 48V14', as: 'late' }] },
  { name: s.recordEnergy, parts: [{ d: 'M0 38L20 36L40 39L60 37L80 38L100 36L120 39L140 37L160 38L180 36L200 38L220 37L240 38' }, { d: 'M240 38L256 27L276 24L296 20L316 21L336 15L356 16L376 10L400 9', as: 'late' }] },
  { name: s.recordCounts, parts: [{ d: bars(row(8, 392, 16, (i) => 28 + ((i * 5) % 7))) }] },
  { name: s.recordCosts, parts: [{ d: 'M0 40H80V38H160V40H240' }, { d: 'M240 40V28H320V18H400', as: 'late' }] },
  { name: s.recordPastRuns, parts: [{ d: 'M0 22H132', as: 'off' }, { d: 'M136 10H264' }, { d: 'M268 40H400', as: 'off' }] },
  { name: s.recordQuality, parts: [{ d: bars(row(10, 122, 14, (i) => 24 + ((i * 5) % 14))), as: 'late' }, { d: bars(row(144, 256, 14, (i) => 5 + ((i * 3) % 5))) }, { d: bars(row(278, 390, 14, (i) => 5 + ((i * 4) % 5))), as: 'off' }] },
  { name: s.recordChecks, parts: [{ d: 'M0 48H400' }, { d: 'M112 26L121 35L138 16M312 26L321 35L338 16' }] },
  { name: s.recordAlarms, parts: [{ d: 'M0 48H400' }, { d: bars([[76, 14], [88, 24], [100, 34], [112, 22], [124, 12], [276, 12], [288, 26], [300, 36], [312, 28], [324, 16]]), as: 'late' }, { d: bars([[24, 6], [180, 8], [214, 6], [368, 7]]), as: 'off' }] },
];

/** `reads` are places in `records`, `stop` where a line comes to rest, `says` what stands under it: its place, a name, and a second line. */
const asks: { name: string; ask: string; answer: string; by: string; reads: number[]; stop?: number[]; band?: boolean; says: { at?: 'start' | 'end'; b?: string; t?: string; on?: boolean }[] }[] = [
  { name: s.breakdowns, ask: s.willAnyMachineStop, answer: s.machine3sBearingIs, by: s.predict, reads: [0, 1, 2], stop: [78], says: [{ b: s.sundaysPlannedShutdown, t: s.beforeTheLimit, at: 'end', on: true }] },
  { name: s.risingCosts, ask: s.whyIsOurCost, answer: s.machine3HasUsed, by: s.mirror, reads: [3, 4, 5], stop: [60], says: [{ b: s.sinceTuesday, t: s.morePowerPerUnit, at: 'start', on: true }] },
  { name: s.newOrders, ask: s.canThisLineTake, answer: s.yesAtSettingB, by: s.test, reads: [6, 7], band: true, says: [{ b: s.settingA, t: s.moreRejects }, { b: s.settingB, t: s.sameQualityFaster, on: true }, { b: s.settingC, t: s.tooSlow }] },
  { name: s.knowHow, ask: s.whatHappensWhenOur, answer: s.theirChecksLiveOn, by: s.suggest, reads: [8, 9], stop: [25, 75], says: [{ t: s.rattleAtStartUp }, { t: s.motorAbove80C }] },
];

/** Where record r stands while question q is open: in the pile (a share of its height) or below, among the ones being read. */
const place = (r: number, q: number): [number, number] => {
  const { reads } = asks[q], at = reads.indexOf(r);
  if (at >= 0) return [1, (at + 0.5) / reads.length];
  const pile = records.map((_, i) => i).filter((i) => !reads.includes(i));
  return [(pile.indexOf(r) + 0.5) / pile.length, 0];
};
const vars = (v: Record<string, string | number>) => v as CSSProperties;

const Trace = ({ parts, size }: { parts: Part[]; size: 's' | 'l' }) => (
  <svg className={`wtw-${size}`} viewBox="0 0 400 52" preserveAspectRatio="none">
    {parts.map((p) => <path key={p.d} d={p.d} className={p.as} />)}
  </svg>
);

const Answer = ({ q }: { q: (typeof asks)[number] }) => (
  <>
    <p className="wtw-k">{s.theTwinsAnswer}</p>
    <p className="wtw-a">{q.answer}</p>
    <a className="wtw-by" href="#twin" data-job={q.by}><span>{s.answeredBy} {q.by}</span>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
    </a>
  </>
);

const Records = () => (
  <div className="wtw-g" role="img" aria-label={s.illustrationTheRecords}>
    <p className="wtw-h"><b>{s.whatMachine3Records}</b><span>{top.sample}</span></p>
    <div className="wtw-f">
      <p className="wtw-mid">{s.whatTheTwinReads}</p>
      <div className="wtw-o">
        {asks.map((q, i) => (
          <div key={q.name} className={`wtw-w${i ? '' : ' on'}`}>
            {q.band && <i className="wtw-band" />}
            {q.stop?.map((x) => <i key={x} className="wtw-line" style={vars({ '--x': `${x}%` })} />)}
          </div>
        ))}
      </div>
      {records.map((r, i) => {
        const at = asks.map((_, q) => place(i, q));
        return (
          <div key={r.name} className={`wtw-r${asks[0].reads.includes(i) ? ' on' : ''}`} data-at={JSON.stringify(at)} style={vars({ '--a': at[0][0], '--b': at[0][1] })}>
            <span>{r.name}</span><Trace parts={r.parts} size="s" /><Trace parts={r.parts} size="l" />
          </div>
        );
      })}
    </div>
    <div className="wtw-t">
      {asks.map((q, i) => (
        <div key={q.name} className={`wtw-w${q.band ? ' cols' : ''}${i ? '' : ' on'}`} style={q.stop?.length === 1 ? vars({ '--x': `${q.stop[0]}%`, '--n': q.stop[0] / 100 }) : undefined}>
          {q.says.map((t) => <p key={t.b ?? t.t} className={[t.at, t.on && 'in'].filter(Boolean).join(' ') || undefined}>{t.b && <b>{t.b}</b>}{t.t}</p>)}
        </div>
      ))}
    </div>
  </div>
);

export default function Asks({ v }: { v: 'd' | 'm' }) {
  let words: ReactNode;
  if (v === 'd') {
    words = (
      <ul className="wtw-q">
        {asks.map((q, i) => (
          <li key={q.name} className={i ? undefined : 'on'} data-wtw="">
            <h3><button type="button" aria-expanded={!i} aria-controls={`wtw-${i + 1}`}><span>{q.ask}</span><small>{q.name}</small></button></h3>
            <div className="wtw-p" id={`wtw-${i + 1}`}><div><div><Answer q={q} /></div></div></div>
          </li>
        ))}
      </ul>
    );
  } else {
    words = (
      <div className="wtw-q">
        <div className="wtw-n" role="tablist" aria-label={s.whyATwin}>
          {asks.map((q, i) => (
            <button key={q.name} type="button" role="tab" id={`wtw-t${i + 1}`} aria-controls={`wtw-${i + 1}`} aria-selected={!i} tabIndex={i ? -1 : 0} className={i ? undefined : 'on'} data-wtw="">{q.name}</button>
          ))}
        </div>
        {asks.map((q, i) => (
          <div key={q.name} className={`wtw-p${i ? '' : ' on'}`} role="tabpanel" id={`wtw-${i + 1}`} aria-labelledby={`wtw-t${i + 1}`}>
            <h3>{q.ask}</h3><Answer q={q} />
          </div>
        ))}
      </div>
    );
  }
  return <div className={`wtw wtw-${v}`} data-rv={v === 'd' ? '' : undefined}>{words}<Records /></div>;
}
