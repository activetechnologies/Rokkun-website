/* digital-twin-physical-assets · Why a twin: without and with a twin, in two ideas for Akshay to choose from, on the preview only.
   Idea 1: the messages in the plant beside the one answer of the twin. Idea 2: four questions; the blue sheet with the twin's answers is pulled across.
   Behaviour: js/pages/digital-twin-physical-assets/asks.js. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/digital-twin-physical-assets';

const { signs: s, top } = content.sections;
const order = (i: number) => ({ '--i': i }) as CSSProperties;

type Message = [who: string, time: string, words: string];
const talks: { name: string; question: string; messages: Message[]; at: string; answer: string; reads: string }[] = [
  { name: s.breakdowns, question: s.willAnyMachineStop, at: '06:00', answer: s.twinBearing, reads: s.readsVibrationSensorRun,
    messages: [[s.operator, '09:12', s.hasStopped], [s.shiftLead, '09:20', s.whyStopped], [s.maintenance, '11:45', s.noSpare]] },
  { name: s.risingCosts, question: s.whyIsOurCost, at: '06:00', answer: s.twinPower, reads: s.readsEnergyMeterProduction,
    messages: [[s.finance, '10:05', s.billUp], [s.production, '10:40', s.notUs], [s.maintenance, '14:15', s.runFine]] },
  { name: s.newOrders, question: s.canThisLineTake, at: '09:31', answer: s.twinSetting, reads: s.readsHowPastRuns,
    messages: [[s.sales, '09:30', s.needsYes], [s.production, '09:50', s.tryOnLine], [s.quality, '16:20', s.trialScrap]] },
  { name: s.knowHow, question: s.whatHappensWhenOur, at: '06:11', answer: s.twinRule, reads: s.readsChecksWrittenDown,
    messages: [[s.operator, '06:10', s.rattles], [s.shiftLead, '06:25', s.whoKnows], [s.operator, '06:30', s.retiredInMarch]] },
];

const Talks = () => (
  <div className="pt" data-talks="">
    <div className="pt-n" role="group" aria-label={s.whyATwin}>
      {talks.map((t, i) => <button key={t.name} type="button" className={i ? undefined : 'on'} aria-pressed={!i}>{t.name}</button>)}
    </div>
    <div className="pt-b" aria-live="polite">
      {talks.map((t, i) => (
        <div key={t.name} className={`pt-p${i ? '' : ' on'}`} aria-hidden={i > 0}>
          <h3>{t.question}</h3>
          <div className="pt-l">
            <p className="pt-k">{s.withoutATwin} <span>{top.sample}</span></p>
            <ul>
              {t.messages.map(([who, time, words], m) => (
                <li key={time} style={order(m)}><small>{who} <time>{time}</time></small><p>{words}</p></li>
              ))}
            </ul>
          </div>
          <div className="pt-r st-on-blue" style={order(3)}>
            <p className="pt-k">{s.withATwin}</p>
            <div><small>{s.machineTwin} <time>{t.at}</time></small><b>{t.answer}</b></div>
            <p className="pt-s">{t.reads}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const pairs = [[s.qStop, s.aBreaks, s.aSunday], [s.qCost, s.aThree, s.aPower], [s.qProduct, s.aTry, s.aSetting], [s.qRattle, s.aRetired, s.aBelt]];

const Sheet = ({ twin = false }) => (
  <dl className={twin ? 'pq-b st-on-blue' : 'pq-a'}>
    {pairs.map(([question, now, then]) => <div key={question}><dt>{question}</dt><dd>{twin ? then : now}</dd></div>)}
  </dl>
);

const Pull = () => (
  <div className="pq shut" data-pull="">
    <div className="pq-n" role="group" aria-label={s.whyATwin}>
      <button type="button" className="on" aria-pressed="true">{s.withoutATwin}</button>
      <button type="button" aria-pressed="false">{s.withATwin}</button>
    </div>
    <div className="pq-s">
      <Sheet /><Sheet twin />
      <span className="pq-g" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg></span>
    </div>
    <p className="pq-f">{s.dragAcross} <span>{top.sample}</span></p>
  </div>
);

export default function Asks() {
  return (
    <div className="wtw">
      <p className="wtw-l">{s.idea1}</p>
      <Talks />
      <p className="wtw-l">{s.idea2}</p>
      <Pull />
    </div>
  );
}
