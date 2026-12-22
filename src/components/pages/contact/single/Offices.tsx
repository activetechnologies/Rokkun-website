/* contact · section "offices": three offices beside a globe that turns to the selected one. */
import { content, offices } from '@/content/pages/contact';
import { href } from '@/lib/href';

const c = content.sections.offices;

export default function Offices() {
  return (
    <section className="ab-band ab-paper" id="offices">
      <div className="ab-w ct-ofw">
        <div>
          <div data-rv="">
            <span className="ab-k">{c.eyebrow}</span>
            <h2 className="ab-h2">{c.title}</h2>
          </div>
          <div className="ct-ofs" role="group" aria-label={c.eyebrow}>
            {offices.map((o, i) => (
              <button key={o.id} type="button" className="ct-of" data-o={o.id} aria-pressed={i === 0}>
                <span className="ct-on">{o.country}</span>
                {o.hq && <span className="ct-hq">{c.hq}</span>}
                <span className="ct-ad">{o.lines.map((l) => <span key={l}>{l}</span>)}</span>
                {o.tz && <span className="ct-tm">{c.now} <b data-tz={o.tz}>--:--</b></span>}
              </button>
            ))}
          </div>
          <p className="ct-jobs">{c.jobs} <a className="ab-lk" href={href('careers', 'roles')}><span>{c.jobsLink}</span><b aria-hidden="true">→</b></a></p>
        </div>
        <figure className="ct-gl">
          <canvas id="ctGlobe" role="img" aria-label={content.sections.hero.canvas} />
          <figcaption className="ab-note">{c.hint}</figcaption>
        </figure>
      </div>
    </section>
  );
}
