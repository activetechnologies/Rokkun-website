/* How we would start, phone and tablet: the four letters of MOVE light up as the reader comes down the line. */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { href } from '@/lib/href';
import { Head, MoreLink, Sep } from '../parts';

export default function Start({ c }: { c: IndustryContent['start'] }) {
  const s = shared.start;
  return (
    <section className="sec" id="start">
      <Sep />
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} intro={c.intro} />
        <div className="mv" id="mv">
          <div className="rk-sw" role="tablist" aria-label={s.tabs}>
            {c.options.map((o, k) => <button key={o.name} type="button" role="tab" id={`mvt${k}`} aria-controls="mvp" aria-selected={k === 0} tabIndex={k === 0 ? 0 : -1}>{o.name}</button>)}
          </div>
          <div id="mvp" role="tabpanel" aria-labelledby="mvt0">
            <p className="mv-e">{c.options.map((o, k) => <span key={o.name} data-o={k} hidden={k > 0}>{o.example}</span>)}</p>
            <ol>
              {c.steps.map((x) => (
                <li key={x.title}>
                  <b aria-hidden="true">{x.title[0]}</b>
                  <div><h3>{x.title}</h3>{x.text.map((y, k) => <p key={y} data-o={k} hidden={k > 0}>{y}</p>)}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mv-f"><p>{c.note}</p><MoreLink to={href('how-we-work')}>{s.more}</MoreLink></div>
      </div>
    </section>
  );
}
