/* home · single · section "insights". Words live in src/content/pages/home.ts. */
import { content } from '@/content/pages/home';
import { latestPapers } from '@/content/pages/white-papers';
import PaperArt from '@/components/shared/PaperArt';
import { href } from '@/lib/href';

const c = content.sections;
/* The latest three papers, by month of issue: a new paper in src/content/pages/white-papers.ts appears here by itself. */
const latest = latestPapers(3);

export default function Insights() {
  return (
    <section id="insights" className="ix">
      <div className="wrap">{" "}
        <div className="ix-head">{" "}
          <div>
            <div className="eyebrow">{c.insights.researchAndInsights}
            </div>
            <h2 className="ix-h2">{c.insights.whereEngineeringIsHeading}
            </h2>
          </div>{" "}
          <p className="rk-lead ix-sub">{c.insights.researchEmergingTrendsAnd}
          </p>{" "}
        </div>{" "}
        <div className="ix-body">{" "}
          <a className="ix-feat" id="ixFeat" href={href('white-papers')} aria-live="polite" />{" "}
          <div className="ix-col">
            <ol className="ix-list" id="ixList" />
          </div>{" "}
        </div>{" "}
        <div className="hm-m hx2" id="hmIns">{" "}
          <div className="hx2-bar">
            <span className="hx2-ct">
              <b id="hx2N">{"01"}
              </b>{" "}{`/ 0${latest.length}`}
            </span>
            <span className="hx2-hint">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 13V3M4 7l4-4 4 4" />
              </svg>
              <span>{c.insights.swipeUpForThe}
              </span>
            </span>
            <span className="hx2-nv">
              <button type="button" id="hx2Up" aria-label={c.insights.previousPaper}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 13V3M4 7l4-4 4 4" />
                </svg>
              </button>
              <button type="button" id="hx2Dn" aria-label={c.insights.nextPaper}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3v10M4 9l4 4 4-4" />
                </svg>
              </button>
            </span>
          </div>{" "}
          <div className="hx2-wrap">{" "}
            <div className="hx2-deck" id="hx2Deck" tabIndex={0} aria-label={c.insights.whitePapersOneAt}>{" "}
              {latest.map((p, i) => (
                <article key={p.id} className="hx2-c" aria-label={`${i + 1} of ${latest.length}`}>
                  <a href={href('white-papers', p.id)}>
                    <span className="hx2-cov"><PaperArt id={p.id} /></span>
                    <span className="hx2-b">
                      <span className="hx2-m"><em>{p.topic}</em> {c.insights.whitePaper}</span>
                      <b className="hx2-t">{p.title}</b>
                      <span className="hx2-s">{p.summary}</span>
                      <span className="hx2-go">
                        <span>{c.insights.readTheWhitePaper}</span>
                        <i aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                        </i>
                      </span>
                    </span>
                  </a>
                </article>
              ))}
            </div>{" "}
            <div className="hx2-rail" aria-hidden="true">{latest.map((p) => <i key={p.id} />)}</div>{" "}
          </div>{" "}
          <a className="hx2-all" href={href('white-papers')}>
            <span>{c.insights.allInsights}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>{" "}
        </div>{" "}
      </div>
    </section>
  );
}
