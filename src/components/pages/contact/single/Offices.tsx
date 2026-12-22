/* contact · section "offices": the three offices on a dot map, with addresses and local times below. */
import { content, offices } from '@/content/pages/contact';
import { company } from '@/content/site/company';

const c = content.sections.offices;
const map = (lines: string[]) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lines.join(', '))}`;
/** Same frame as the dots in assets/js/pages/contact/04-page.js: 130W to 154E, 64N to 40S. */
const place = ([lat, lon]: number[]) => ({ left: `${(((lon + 130) / 284) * 100).toFixed(2)}%`, top: `${(((64 - lat) / 104) * 100).toFixed(2)}%` });

export default function Offices() {
  return (
    <section className="ab-band" id="offices">
      <div className="ab-w">
        <div className="ab-head" data-rv="">
          <div>
            <span className="ab-k">{c.eyebrow}</span>
            <h2 className="ab-h2">{c.title}</h2>
          </div>
          <p className="ab-intro">{c.lead}</p>
        </div>
        <div className="ab-soft ct-map" aria-hidden="true">
          <div>
            <canvas id="ctMap" />
            {offices.map((o) => <span key={o.id} className={o.hq ? 'ct-pin hq' : 'ct-pin'} style={place(o.at)}><b>{o.city || o.country}</b></span>)}
          </div>
        </div>
        <ul className="ct-ofs" data-st="">
          {offices.map((o) => (
            <li key={o.id} className="ct-of" data-tz={o.tz}>
              <p className="ct-oc">{o.hq ? `${o.country} · ${c.hq}` : o.city ? o.country : o.zone}</p>
              <h3>{o.city || o.country}</h3>
              <address className="ct-ad">{o.lines.map((l) => <span key={l}>{l}</span>)}</address>
              {o.hq && <a className="ab-lk ct-ph" href={`tel:${company.contactPhone}`}><span>{company.contactPhoneDisplay}</span></a>}
              <p className="ct-tm">{c.time} <b>--:--</b></p>
              {o.lines.length > 0 && <a className="ab-lk" href={map(o.lines)} target="_blank" rel="noopener"><span>{c.map}</span><b aria-hidden="true">→</b><span className="vh"> ({o.city})</span></a>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
