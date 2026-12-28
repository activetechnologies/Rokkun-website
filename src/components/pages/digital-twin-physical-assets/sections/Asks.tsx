/* digital-twin-physical-assets · Why a twin: two concepts for Akshay to choose from, on the preview only.
   A: four sheets; the chosen one slides open and says its answer in one large word. B: one switch turns the four cells from today to a plant with a twin.
   Behaviour: js/pages/digital-twin-physical-assets/asks.js. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/digital-twin-physical-assets';

const { signs: s, top } = content.sections;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** A drawing of 240 by 96: [path, look]. Looks: blue, pale, warn (yellow), fill, fillPale, fillWarn, mark (a thin upright line). */
type Draw = [string, string][];
const bar = (x: number, h: number, w = 12) => `M${x} 92v${-h}h${w}v${h}z`;
const many = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
const square = (x: number, y: number) => `M${x} ${y}h10v10h-10z`;
const wave = 'M0 60L12 56L24 62L36 55L48 62L60 53L72 63L84 50L96 65L108 46L120 68L132 40L144 72';
const rises = [34, 36, 33, 35, 34, 36, 35, 46, 54, 62, 70, 78];
const list = (i: number) => `M44 ${14 + i * 17}h${[150, 116, 170, 132, 158][i]}`;

const items: { name: string; ask: string; word: string; answer: string; by: string; now: [string, string, Draw]; twin: [string, string, Draw] }[] = [
  {
    name: s.breakdowns, ask: s.willAnyMachineStop, word: s.wordSunday, answer: s.machine3sBearingIs, by: s.predict,
    now: [s.machineDecides, s.aWornBearing, [[wave, 'blue'], ['M144 72L152 14L160 92H240', 'warn']]],
    twin: [s.youDecide, s.bearingChanged, [['M150 6h28v86h-28z', 'fillPale'], [`${wave}L150 60V91H178V60H240`, 'blue']]],
  },
  {
    name: s.risingCosts, ask: s.whyIsOurCost, word: s.wordTuesday, answer: s.machine3HasUsed, by: s.mirror,
    now: [s.seenOnTheBill, s.costIsUp, [[many(12, (i) => bar(2 + i * 20, rises[i])), 'fillPale']]],
    twin: [s.seeTheDay, s.morePowerSince, [[many(7, (i) => bar(2 + i * 20, rises[i])), 'fillPale'], [many(5, (i) => bar(142 + i * 20, rises[i + 7])), 'fillWarn'], ['M138 4V92', 'mark']]],
  },
  {
    name: s.newOrders, ask: s.canThisLineTake, word: s.wordYes, answer: s.atSettingB, by: s.test,
    now: [s.findOutOnTheLine, s.everySettingCosts, [[many(36, (i) => ([3, 7, 8, 13, 17, 18, 22, 27, 29, 34].includes(i) ? '' : square(4 + (i % 12) * 20, 26 + Math.floor(i / 12) * 24))), 'fillPale'], [[3, 7, 8, 13, 17, 18, 22, 27, 29, 34].map((i) => square(4 + (i % 12) * 20, 26 + Math.floor(i / 12) * 24)).join(''), 'fillWarn']]],
    twin: [s.knowBefore, s.settingBKeeps, [[bar(4, 48, 68) + bar(168, 34, 68), 'fillPale'], [bar(86, 82, 68), 'fill']]],
  },
  {
    name: s.knowHow, ask: s.whatHappensWhenOur, word: s.wordStays, answer: s.theirChecksLiveOn, by: s.suggest,
    now: [s.retiresWith, s.whatTheyKnow, [[list(0), 'blue'], [list(1), 'blue f1'], [list(2), 'blue f2'], [list(3), 'blue f3'], [list(4), 'blue f4']]],
    twin: [s.staysWith, s.checksLiveOn, [[many(5, list), 'blue'], [many(5, (i) => `M10 ${14 + i * 17}l6 5l10 -11`), 'blue']]],
  },
];

const Drawing = ({ d }: { d: Draw }) => (
  <svg className="wtw-dr" viewBox="0 0 240 96" preserveAspectRatio="none" aria-hidden="true">
    {d.map(([path, look]) => <path key={path + look} d={path} className={look} />)}
  </svg>
);

const Sheets = () => (
  <div className="wtw-a" data-sheets="">
    {items.map((q, i) => (
      <div key={q.name} className={`wa${i ? '' : ' on'}`} style={vars({ '--i': i, '--x': i ? i - 1 : 0, '--w': i ? 1 : 0 })}>
        <h3><button type="button" aria-expanded={!i} aria-controls={`wa-${i + 1}`}><small>{q.name}</small><span>{q.ask}</span></button></h3>
        <div className="wa-p" id={`wa-${i + 1}`}><div className="wa-c">
          <div className="wa-t">
            <p className="wa-k">{q.name}</p>
            <p className="wa-q">{q.ask}</p>
            <p className="wa-w">{q.word}</p>
            <p className="wa-s">{q.answer}</p>
            <a className="wtw-by" href="#twin" data-job={q.by}><span>{s.answeredBy} {q.by}</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </a>
          </div>
          <div className="wa-d"><Drawing d={q.twin[2]} /><small>{top.sample}</small></div>
        </div></div>
      </div>
    ))}
  </div>
);

const Side = ({ v, on }: { v: [string, string, Draw]; on?: boolean }) => (
  <div className={`wb-s${on ? ' on' : ''}`} aria-hidden={!on}>
    <Drawing d={v[2]} />
    <p className="wb-h">{v[0]}</p>
    <p className="wb-x">{v[1]}</p>
  </div>
);

const Switch = () => (
  <div className="wtw-b" data-turn="">
    <div className="wb-n" role="group" aria-label={s.whyATwin}>
      <button type="button" className="on" aria-pressed="true">{s.withoutATwin}</button>
      <button type="button" aria-pressed="false">{s.withATwin}</button>
    </div>
    <ul className="wb-g">
      {items.map((q, i) => (
        <li key={q.name} style={vars({ '--i': i })}>
          <h3>{q.name}</h3>
          <div className="wb-v"><Side v={q.now} on /><Side v={q.twin} /></div>
        </li>
      ))}
    </ul>
  </div>
);

export default function Asks() {
  return (
    <div className="wtw">
      <p className="wtw-l">{s.conceptA}</p><Sheets />
      <p className="wtw-l">{s.conceptB}</p><Switch />
    </div>
  );
}
