/* The stand: every paper face out, newest first, with the latest one in front. Each cover is a link to #<paper id>, which opens that paper (assets/js/pages/white-papers/01-stand.js). */
import { Up } from '@/components/shared/Up';
import { content, newestFirst } from '@/content/pages/white-papers';
import Cover from './Cover';

const c = content.sections.stand;

export default function Stand() {
  return (
    <>
      <section className="wp-stand" id="top">
        <div className="st-drift" />
        <div className="ab-w">
          <p className="eb">{c.eyebrow}</p>
          <h1>{c.title} <span>{c.titleEnd}</span></h1>
          <p className="rk-lead st-lead">{c.lead}</p>
        </div>
      </section>
      <section className="sec wp-papers" id="papers">
        <div className="ab-w">
          <ul className="wp-wall">
            {newestFirst.map((p, i) => (
              <li key={p.id} className={i ? undefined : 'wp-new'}>
                <a href={`#${p.id}`} aria-haspopup="dialog">
                  <Cover paper={p} />
                  <span className="wp-cap">
                    <span>{p.readers}</span>
                    <span className="ab-lk" aria-hidden="true"><span>{c.open}</span> <b>→</b></span>
                  </span>
                </a>
                {i === 0 && (
                  <div className="wp-more">
                    <p className="eb">{c.latest}</p>
                    <p className="wp-say st-lead">{p.short}</p>
                    <div className="wp-fig"><b>{p.figure}</b><p>{p.figureText}</p></div>
                    <a className="ab-lk" href={`#${p.id}`} aria-haspopup="dialog"><span>{c.openLatest}</span> <b aria-hidden="true">→</b><Up /></a>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
