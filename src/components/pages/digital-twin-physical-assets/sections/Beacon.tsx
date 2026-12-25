/* digital-twin-physical-assets · Rokkun BEACON: the stack a twin is built on, one letter per layer, from the machine at the top to the decision
   at the foot. The groups say what IoT does and what the twin adds. Read only: no hover. Words left, stack right; on phones below the words. */
import type { Layout } from '@/components/shared/StudioSection';
import { beaconGroups, content } from '@/content/pages/digital-twin-physical-assets';

const b = content.sections.beacon;

function Stack() {
  return (
    <ol className="bcn" aria-label={b.illustrationTheSix}>
      {beaconGroups.map((g) => (
        <li key={g.name}>
          <p className="bcn-g"><b>{g.name}</b> {g.text}</p>
          <ol>
            {g.layers.map(([letter, name, text, tools]) => (
              <li key={letter}>
                <i aria-hidden="true">{letter}</i>
                <div><b>{name}</b><p>{text}</p><small>{tools}</small></div>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

export default function Beacon({ v }: { v: Layout }) {
  if (v === 'd') {
    return (
      <section className="sec" id="beacon">
        <span className="sep" aria-hidden="true" />
        <div className="wrap">
          <div className="ds-g">
            <div className="ds-w">
              <p className="eb" data-rv="">{b.rokkunBEACON}</p>
              <h2 className="h2" data-rv="">{b.oneStackFromThe}</h2>
              <p className="rk-lead st-lead" data-rv="">{b.weBuildYourTwin}</p>
              <p className="st-t" data-rv="">{b.agentsRunOnONICX}</p>
            </div>
            <div className="ds-stage card" data-rv=""><Stack /></div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="s wh" id="beacon" data-ch={b.theStack}>
      <div className="w">
        <div className="hd">
          <span className="eb rv">{b.rokkunBEACON}</span>
          <h2 className="h2 kt">{b.oneStackFromThe}</h2>
          <p className="ld rv st-lead">{b.weBuildYourTwin}</p>
        </div>
        <div className="bcn-c rv"><Stack /></div>
        <p className="bcn-n rv">{b.agentsRunOnONICX}</p>
      </div>
    </section>
  );
}
