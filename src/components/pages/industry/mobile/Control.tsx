/* Who stays in control, phone and tablet: AI's finished work waits in an inbox, and the reader hands each piece to the team
   with a slide (or a tap). The last piece never needs approval, so it is done from the start. */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { Head, Sep, Tick } from '../parts';

export default function Control({ c }: { c: IndustryContent['control'] }) {
  const s = shared.control;
  const t = shared.phone;
  return (
    <section className="sec" id="decides">
      <Sep />
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={c.heading ?? s.heading} intro={c.intro} />
        <ul className="ib" id="ib">
          {c.rows.map((r, i) => {
            const alone = i === c.rows.length - 1;
            return (
              <li key={r.work} className={alone ? 'done' : i === 0 ? 'on' : undefined}>
                <h3>
                  <button type="button" className="ib-h" aria-expanded={i === 0} aria-controls={`ib${i}`}>
                    <Tick />
                    <span>{r.work}</span>
                    <small data-done={t.handed}>{alone ? t.alone : t.waits}</small>
                  </button>
                </h3>
                <div className="ib-g" id={`ib${i}`}><div>
                  <dl><dt>{s.ai}</dt><dd>{r.ai}</dd><dt>{s.team}</dt><dd>{r.team}</dd></dl>
                  {!alone && (
                    <button type="button" className="ib-s">
                      <span>{t.slide}</span>
                      <i aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>
                    </button>
                  )}
                </div></div>
              </li>
            );
          })}
        </ul>
        <div className="dn"><p><b>{s.unsure.title}</b>{s.unsure.text}</p><p><b>{s.why.title}</b>{s.why.text}</p></div>
      </div>
    </section>
  );
}
