/* Your systems, phone and tablet: six systems around the assistant. The picked one sends its data in; its words show below. */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import type { IndustryGraphics } from '@/components/graphics/industries/types';
import { href } from '@/lib/href';
import { Head, MoreLink, Sep } from '../parts';

export default function Systems({ c, data, icons }: { c: IndustryContent['systems']; data: IndustryContent['data']; icons: IndustryGraphics['systems'] }) {
  const s = shared.systems;
  return (
    <section className="sec grey" id="systems">
      <Sep />
      <div className="wrap">
        <Head eyebrow={c.eyebrow} heading={s.heading} intro={c.intro} />
        <div className="or" id="or">
          <div className="or-m" role="tablist" aria-label={c.eyebrow}>
            <svg className="or-l" aria-hidden="true" />
            <p className="or-c"><span>{s.assistant}</span></p>
            {c.items.map((x, i) => (
              <button key={x.name} type="button" role="tab" id={`ort${i}`} aria-controls={`orp${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>
                <svg viewBox="0 0 32 32" aria-hidden="true">{icons[i]}</svg><span>{x.name}</span>
              </button>
            ))}
          </div>
          <div className="or-x">
            <div className="or-g">{c.items.map((x, i) => <div key={x.name} className={i === 0 ? 'on' : undefined} role="tabpanel" id={`orp${i}`} aria-labelledby={`ort${i}`}><h3>{x.name}</h3><p>{x.text}</p></div>)}</div>
            <ol>{s.steps.map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
        </div>
        <div className="la" id="data">
          <h3 className="h2">{data.heading}</h3><p className="st-lead">{data.intro}</p>
          <div>
            {data.laws.map((l) => <details key={l.region} name="laws"><summary><span><b>{l.law}</b><small>{l.region}</small></span><i aria-hidden="true" /></summary><p>{l.text}</p></details>)}
          </div>
          <p>{s.note}</p>
          <p className="la-f"><MoreLink to={href('private-and-sovereign-ai')}>{s.sovereign}</MoreLink><MoreLink to={href('trust-and-security')}>{s.trust}</MoreLink></p>
        </div>
      </div>
    </section>
  );
}
