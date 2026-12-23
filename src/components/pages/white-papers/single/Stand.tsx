/* The stand: every paper face out on shelves. Each cover is a link to #<paper id>, which opens that paper (assets/js/pages/white-papers/01-stand.js). */
import { content, papers } from '@/content/pages/white-papers';
import Cover from './Cover';

const c = content.sections.stand;

export default function Stand() {
  return (
    <section className="wp-stand" id="top">
      <div className="ab-w">
        <div className="wp-hd">
          <div>
            <span className="ab-k">{c.eyebrow}</span>
            <h1>{c.title} <span>{c.titleEnd}</span></h1>
          </div>
          <p className="rk-lead">{c.lead}</p>
        </div>
        <ul className="wp-shelves">
          {papers.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} aria-haspopup="dialog">
                <Cover paper={p} />
                <span className="wp-lip">
                  <span>{p.topic}</span>
                  <span className="ab-lk" aria-hidden="true"><span>{c.open}</span> <b>→</b></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
