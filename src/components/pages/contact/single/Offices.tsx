/* contact · section "offices": each office under its own sky, with the sun or moon where it is there right now. */
import { content, offices } from '@/content/pages/contact';
import { href } from '@/lib/href';

const c = content.sections.offices;
const map = (lines: string[]) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lines.join(', '))}`;

export default function Offices() {
  return (
    <section className="ab-band ab-paper" id="offices">
      <div className="ab-w">
        <div data-rv="">
          <span className="ab-k">{c.eyebrow}</span>
          <h2 className="ab-h2">{c.title}</h2>
        </div>
        <ul className="ct-ofs" data-st="">
          {offices.map((o) => (
            <li key={o.id} className={o.hq ? 'ct-of hq' : 'ct-of'} data-tz={o.tz}>
              <div className="ct-osky">
                <canvas aria-hidden="true" />
                <p className="ct-time"><b>--:--</b> <span>{o.zone}</span></p>
              </div>
              <div className="ct-ob">
                <h3>{o.city || o.country}</h3>
                <p className="ct-oc">{o.hq ? `${o.country}, ${c.hq.toLowerCase()}` : o.city && o.country}</p>
                <address className="ct-ad">{o.lines.map((l) => <span key={l}>{l}</span>)}</address>
                {o.lines.length > 0 && <a className="ab-lk" href={map(o.lines)} target="_blank" rel="noopener"><span>{c.map}</span><b aria-hidden="true">→</b><span className="vh"> ({o.city})</span></a>}
              </div>
            </li>
          ))}
        </ul>
        <p className="ct-jobs">{c.jobs} <a className="ab-lk" href={href('careers', 'roles')}><span>{c.jobsLink}</span><b aria-hidden="true">→</b></a></p>
      </div>
    </section>
  );
}
