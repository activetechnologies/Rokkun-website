/* digital-twin-physical-assets · Why a twin as a bento: four questions of a plant. One switch, without or with a twin, turns every answer and its picture.
   Behaviour: js/pages/digital-twin-physical-assets/asks.js. */
import type { CSSProperties, ReactNode } from 'react';
import { content } from '@/content/pages/digital-twin-physical-assets';
import { after, before, without } from './line';

const { signs: s, top } = content.sections;

const Box = ({ n, question, now, twin, children }: { n: number; question: string; now: string; twin: string; children: ReactNode }) => (
  <article className={`twb-c twb-c${n}`}>
    <p className="twb-q">{question}{n === 1 && <span>{top.sample}</span>}</p>
    <p className="twb-a" aria-live="polite"><b className="twb-w">{now}</b><b className="twb-t">{twin}</b></p>
    <div className="twb-v" aria-hidden="true">{children}</div>
  </article>
);

const power = [0.42, 0.7, 0.76, 0.82, 0.88, 0.95, 1];
const Week = ({ twin = false }) => (
  <div className={`twb-d ${twin ? 'twb-t' : 'twb-w'}`}>
    {s.weekdays.split(' ').map((day, i) => <span key={i} className={i ? 'hi' : undefined}><i style={{ '--h': power[i] } as CSSProperties} />{day}</span>)}
  </div>
);

const results = [s.more, s.faster, s.slow];
const Settings = ({ twin = false }) => (
  <div className={`twb-s ${twin ? 'twb-t' : 'twb-w'}`}>
    {s.settings.split(' ').map((name, i) => <span key={name} className={twin && i === 1 ? 'hi' : undefined}><b>{name}</b>{twin ? results[i] : '?'}</span>)}
  </div>
);

const Rules = ({ twin = false }) => (
  <div className={`twb-r ${twin ? 'twb-t' : 'twb-w'}`}>
    {[[s.rattleStart, s.belt], [s.hotMotor, s.filter]].map(([sign, check]) => <span key={sign}>{sign}<b>{twin ? check : null}</b></span>)}
  </div>
);

export default function Bento() {
  return (
    <div className="twb with" data-turn="">
      <div className="twb-n" role="group" aria-label={s.whyATwin}>
        <button type="button" aria-pressed="false">{s.withoutATwin}</button>
        <button type="button" className="on" aria-pressed="true">{s.withATwin}</button>
      </div>
      <div className="twb-g">
        <Box n={1} question={s.qStop} now={s.aBreaks} twin={s.aSunday}>
          <svg className="twb-w" viewBox="0 0 1000 100" preserveAspectRatio="none"><path d={before} /><path d={without} /></svg>
          <svg className="twb-t" viewBox="0 0 1000 100" preserveAspectRatio="none"><path className="fk-o" d={without} /><path d={before} /><path d={after} /></svg>
          <span className="twb-m twb-w">{s.stopped}</span><span className="twb-m twb-t">{s.changed}</span>
        </Box>
        <Box n={2} question={s.qCost} now={s.aThree} twin={s.aPower}><Week /><Week twin /></Box>
        <Box n={3} question={s.qProduct} now={s.aTry} twin={s.aSetting}><Settings /><Settings twin /></Box>
        <Box n={4} question={s.qRattle} now={s.aRetired} twin={s.aBelt}><Rules /><Rules twin /></Box>
      </div>
    </div>
  );
}
