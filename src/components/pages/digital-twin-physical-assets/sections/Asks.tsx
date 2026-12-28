/* digital-twin-physical-assets · Why a twin: one machine, one month. Its line splits on the day the twin's advice is followed:
   up to the stop without a twin, back to normal with one. Dragging the day changes what the plant knows above and below the line.
   Behaviour: js/pages/digital-twin-physical-assets/asks.js. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/digital-twin-physical-assets';

const { signs: s, top } = content.sections;
const DAYS = 28, TURN = 14, STOP = 23, OPEN = 1;
const at = (day: number) => (day - 1) / (DAYS - 1);
const place = (day: number) => ({ '--at': at(day) }) as CSSProperties;

type Known = [words: string, more: string];
const moments: { day: number; without: Known; twin: Known }[] = [
  { day: 1, without: [s.allRun, s.nothingToDo], twin: [s.allRun, s.readsAllDay] },
  { day: 6, without: [s.allRun, s.nobodyNoticed], twin: [s.morePower, s.thanLastWeek] },
  { day: 11, without: [s.whyBill, s.ownIdea], twin: [s.wearing, s.rule] },
  { day: 18, without: [s.canWe, s.tryOnLine], twin: [s.settingB, s.triedFirst] },
  { day: 23, without: [s.hasStopped, s.retired], twin: [s.allRun, s.changedOn14] },
];

/* the sample line, four readings a day: height 0 is the limit, 100 the ground */
const shake = (i: number) => Math.sin(i * 2.7) * 2.4 + Math.sin(i * 1.13 + 1) * 1.8;
const level = (day: number) => 74 - 62 * Math.max(0, (day - 4) / (STOP - 4)) ** 1.7;
const path = (from: number, to: number, height: (day: number) => number) =>
  Array.from({ length: (to - from) * 4 + 1 }, (_, i) => {
    const day = from + i / 4;
    return `${i ? 'L' : 'M'}${(at(day) * 1000).toFixed(1)} ${(height(day) + shake(day * 4)).toFixed(1)}`;
  }).join('');
const before = path(1, TURN, level);
const without = `${path(TURN, STOP, level)}L${(at(STOP) * 1000 + 3).toFixed(1)} 96L1000 96`;
const after = path(TURN, DAYS, (day) => 74 - (74 - level(TURN)) * Math.max(0, 1 - (day - TURN) * 1.6));

const Line = ({ past = false }) => (
  <svg className={past ? 'fk-p' : 'fk-w'} viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
    <path d={before} /><path className="fk-o" d={without} /><path className="fk-t" d={after} />
  </svg>
);

const Lane = ({ twin = false }) => (
  <div className={twin ? 'fk-b st-on-blue' : 'fk-a'}>
    <p className="fk-k">{twin ? s.withATwin : s.withoutATwin}</p>
    <div aria-live="polite">
      {moments.map((m, i) => {
        const [words, more] = twin ? m.twin : m.without;
        return <div key={m.day} className={`fk-s${i === OPEN ? ' on' : ''}`} aria-hidden={i !== OPEN}><b>{words}</b><p>{more}</p></div>;
      })}
    </div>
  </div>
);

export default function Asks() {
  return (
    <div className="fk" data-month={DAYS} style={{ '--x': at(moments[OPEN].day) } as CSSProperties}>
      <Lane />
      <div className="fk-c">
        <p className="fk-h">{s.oneMachineOneMonth} <span>{top.sample}</span><span className="fk-y">{s.dragTheDay}</span></p>
        <div className="fk-g">
          <span className="fk-l">{s.limit}</span>
          <Line /><Line past />
          <span className="fk-m" style={place(TURN)}>{s.changed}</span>
          <span className="fk-m fk-x" style={place(STOP)}>{s.stopped}</span>
          <span className="fk-d" aria-hidden="true"><i>{s.day}&nbsp;<b>{moments[OPEN].day}</b></i></span>
        </div>
        <div className="fk-n" role="group" aria-label={s.oneMachineOneMonth}>
          {moments.map((m, i) => (
            <button key={m.day} type="button" data-day={m.day} className={i === OPEN ? 'on' : undefined} aria-pressed={i === OPEN} style={place(m.day)}><span>{s.day} </span>{m.day}</button>
          ))}
        </div>
      </div>
      <Lane twin />
    </div>
  );
}
