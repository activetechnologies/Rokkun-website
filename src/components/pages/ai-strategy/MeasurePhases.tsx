/* ai-strategy · Inside Measure, the same on every screen size. Words live in src/content/pages/ai-strategy.ts. */
import type { CSSProperties, ReactNode } from 'react';
import Phases, { Sample } from '@/components/shared/Phases';
import { measurePhases as m } from '@/content/pages/ai-strategy';

const w = (n: number) => ({ '--w': `${n}%` }) as CSSProperties;
const [frame, find, test, fund] = m.samples;

export default function MeasurePhases({ id, lead }: { id: string; lead: ReactNode }) {
  return (
    <Phases id={id} label={m.label} phases={m.phases} outputLabel={m.outputLabel} nextLabel={m.nextLabel} last={m.last} lead={lead} samples={[
      <Sample key="frame" tag={m.tag} {...frame} />,
      <Sample key="find" tag={m.tag} title={find.title} note={find.note}>
        <ol className="phz-rk">{find.ranking.map(([name, value], i) => <li key={name}><small>{i + 1}</small><span>{name}</span><i style={w(value)} /><b>{value}</b></li>)}</ol>
      </Sample>,
      <Sample key="test" tag={m.tag} title={test.title} note={test.note}>
        <div className="phz-ts">
          <p><span /><span className="n">{test.heads[0]}</span><span>{test.heads[1]}</span></p>
          {test.options.map(([name, accuracy, cost]) => <p key={name}><span>{name}</span><b>{accuracy}%</b><i style={w(accuracy)} /><i style={w(cost)} /></p>)}
        </div>
      </Sample>,
      <Sample key="fund" tag={m.tag} {...fund} />,
    ]} />
  );
}
