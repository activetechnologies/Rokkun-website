/* data-and-systems · how it runs: the four steps, then what the client brings and what other stages cover. */
import Phases, { Sample } from '@/components/shared/Phases';
import type { Layout } from '@/components/shared/StudioSection';
import { run as c } from '@/content/pages/data-and-systems';

const samples = c.samples.map((s) => <Sample key={s.title} tag={c.tag} {...s} />);

function Notes() {
  return <div className="rnt">{c.notes.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}</div>;
}

export default function Run({ v }: { v: Layout }) {
  const phases = (lead: React.ReactNode) => (
    <Phases id={`run-${v}`} label={c.headline} phases={c.phases} outputLabel={c.outputLabel} nextLabel={c.nextLabel} last={c.last} lead={lead} samples={samples} />
  );
  if (v === 'd') {
    return (
      <section className="sec" id="run">
        <span className="sep" aria-hidden="true" />
        <div className="wrap">
          <p className="eb" data-rv="">{c.eyebrow}</p>
          <h2 className="h2 phz-h">{c.headline}</h2>
          <div data-rv="">{phases(<p className="rk-lead">{c.lead}</p>)}</div>
          <Notes />
        </div>
      </section>
    );
  }
  return (
    <section className="s wh" id="run" data-ch={c.eyebrow}>
      <div className="w">
        <span className="eb rv">{c.eyebrow}</span>
        <h2 className="h2 phz-h">{c.headline}</h2>
        {phases(<div className="hd"><p className="ld">{c.lead}</p></div>)}
        <Notes />
      </div>
    </section>
  );
}
