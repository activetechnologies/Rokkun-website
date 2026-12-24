import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { href } from '@/lib/href';
import { MoreLink, Sep } from './parts';

export default function Start({ c }: { c: IndustryContent['start'] }) {
  const s = shared.start;
  return (
    <section className="sec" id="start">
      <Sep />
      <div className="wrap hc-2">
        <div className="hc-l hc-st" data-rv="">
          <p className="eb">{s.eyebrow}</p><h2 className="h2">{s.heading}</h2><p className="ld st-lead">{c.intro}</p><p className="hc-x">{c.note}</p>
          <MoreLink to={href('how-we-work')}>{s.more}</MoreLink>
        </div>
        <div className="hc-card st" data-rv="">
          <div className="sgm rk-sw" role="tablist" aria-label={s.tabs}>
            {c.options.map((o, k) => <button key={o.name} type="button" role="tab" id={`stt${k + 1}`} aria-controls={`stp${k + 1}`} aria-selected={k === 0} tabIndex={k === 0 ? undefined : -1}>{o.name}</button>)}
          </div>
          <div className="st-g">
            {c.options.map((o, k) => (
              <div key={o.name} className={k === 0 ? 'st-p on' : 'st-p'} id={`stp${k + 1}`} role="tabpanel" aria-labelledby={`stt${k + 1}`}>
                <p className="hc-lbl">{o.example}</p>
                <ol>{c.steps.map((x, i) => <li key={x.title}><span>0{i + 1}</span><div><h3>{x.title}</h3><p>{x.text[k]}</p></div></li>)}</ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
