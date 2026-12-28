/* digital-twin-physical-assets · Why a twin: one machine, one month. Its line splits on the day the twin's advice is followed:
   up to the stop without a twin, back to normal with one. Dragging the day changes what the plant knows above and below the line.
   Behaviour: js/pages/digital-twin-physical-assets/asks.js. */
import type { CSSProperties } from 'react';
import Bento from './Bento';
import { after, at, before, DAYS, STOP, TURN, without } from './line';
import { content } from '@/content/pages/digital-twin-physical-assets';

const { signs: s, top } = content.sections;
const OPEN = 1;
const place = (day: number) => ({ '--at': at(day) }) as CSSProperties;

type Known = [words: string, more: string];
const moments: { day: number; without: Known; twin: Known }[] = [
  { day: 1, without: [s.allRun, s.nothingToDo], twin: [s.allRun, s.readsAllDay] },
  { day: 6, without: [s.allRun, s.nobodyNoticed], twin: [s.morePower, s.thanLastWeek] },
  { day: 11, without: [s.whyBill, s.ownIdea], twin: [s.wearing, s.rule] },
  { day: 18, without: [s.canWe, s.tryOnLine], twin: [s.settingB, s.triedFirst] },
  { day: 23, without: [s.hasStopped, s.retired], twin: [s.allRun, s.changedOn14] },
];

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

const Month = () => (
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

/** Two ideas to choose from, on the preview only. */
export default function Asks() {
  return (
    <div className="wtw">
      <p className="wtw-l">{s.ideaBento}</p>
      <Bento />
      <p className="wtw-l">{s.ideaMonth}</p>
      <Month />
    </div>
  );
}
