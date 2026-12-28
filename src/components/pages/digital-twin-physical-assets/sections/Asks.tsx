/* digital-twin-physical-assets · Why a twin: without and with a twin, in two looks for Akshay to choose from, on the preview only.
   Look 1: two sheets side by side, a row for each topic. Look 2: the same month twice; one switch moves its events to where the twin puts them.
   Behaviour: js/pages/digital-twin-physical-assets/asks.js. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/digital-twin-physical-assets';

const { signs: s, top } = content.sections;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** In the month: week and weekday from 0, days, words. */
type Event = [number, number, number, string];
const topics: { name: string; now: [string, string]; twin: [string, string]; month: [Event, Event] }[] = [
  { name: s.breakdowns, now: [s.machineDecides, s.aWornBearing], twin: [s.youDecide, s.bearingChanged], month: [[1, 2, 3, s.monthBreaksDown], [0, 6, 1, s.monthBearing]] },
  { name: s.risingCosts, now: [s.seenOnTheBill, s.costIsUp], twin: [s.seeTheDay, s.morePowerSince], month: [[3, 4, 1, s.monthBill], [0, 1, 1, s.monthPower]] },
  { name: s.newOrders, now: [s.findOutOnTheLine, s.everySettingCosts], twin: [s.knowBefore, s.settingBKeeps], month: [[2, 0, 4, s.monthTrials], [2, 0, 1, s.monthStarts]] },
  { name: s.knowHow, now: [s.retiresWith, s.whatTheyKnow], twin: [s.staysWith, s.checksLiveOn], month: [[3, 0, 2, s.monthExpert], [3, 0, 1, s.monthRules]] },
];

const Turn = () => (
  <div className="wm-n" role="group" aria-label={s.whyATwin}>
    <button type="button" className="on" aria-pressed="true">{s.withoutATwin}</button>
    <button type="button" aria-pressed="false">{s.withATwin}</button>
  </div>
);

const Sheet = ({ v }: { v: 'now' | 'twin' }) => (
  <div className={v === 'twin' ? 'ws-b st-on-blue' : 'ws-a'}>
    <h3>{v === 'twin' ? s.withATwin : s.withoutATwin}</h3>
    <ul>
      {topics.map((t, i) => (
        <li key={t.name} style={vars({ '--i': i })}>
          <small>{t.name}</small>
          <b>{t[v][0]}</b>
          <p>{t[v][1]}</p>
        </li>
      ))}
    </ul>
  </div>
);

const Month = () => (
  <div className="wm" data-turn="">
    <div className="wm-h">
      <Turn />
      <p>{s.theSameMonth} <span>{top.sample}</span></p>
    </div>
    <div className="wm-c">
      <div className="wm-d" aria-hidden="true">{s.weekdays.split(' ').map((d) => <span key={d}>{d}</span>)}</div>
      <div className="wm-g">
        {Array.from({ length: 28 }, (_, i) => <i key={i} className={i % 7 > 4 ? 'end' : undefined} />)}
        {topics.map((t, i) => t.month.map(([week, day, days, words], side) => {
          const [toWeek, toDay] = t.month[1 - side];
          return (
            <p key={words} className={`wm-e${side ? ' twin' : ' on'}${day > 3 ? ' end' : ''}`} aria-hidden={side === 1}
              style={vars({ '--i': i, '--k': week, '--d': day, '--n': days, '--dk': toWeek - week, '--dd': toDay - day })}><span>{words}</span></p>
          );
        }))}
      </div>
    </div>
  </div>
);

export default function Asks() {
  return (
    <div className="wtw">
      <p className="wtw-l">{s.look1}</p>
      <div className="ws" data-turn=""><Turn /><Sheet v="now" /><Sheet v="twin" /></div>
      <p className="wtw-l">{s.look2}</p>
      <Month />
    </div>
  );
}
