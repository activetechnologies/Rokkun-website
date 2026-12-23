/* home · single · section "results". Words live in src/content/pages/home.ts. */
import { href } from '@/lib/href';
import { content } from '@/content/pages/home';
import { asset } from '@/lib/assets';

const c = content.sections;

export default function Results() {
  return (
    <section id="results" className="tm" aria-labelledby="tm-h">{" "}
      <link rel="stylesheet" href={asset("css/pages/home/104-inline-single-18.css")} />{" "}
      <div className="tm-w">{" "}
        <div className="ta-hd">
          <div>
            <div className="tm-eb">{c.results.results}
              <span className="tm-smp">{c.results.sampleTextRealQuotes}
              </span>
            </div>
            <h2 className="tm-h" id="tm-h">{c.results.whatChangedAfterWe}
            </h2>
          </div>
          <div className="ta-pz">
            <button id="taPv" aria-label={c.startups.previous}>{"←"}
            </button>
            <button id="taPP" aria-label={c.startups.pause}>
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path id="taPPi" d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" />
              </svg>
            </button>
            <button id="taNx" aria-label={c.startups.next}>{"→"}
            </button>
          </div>
        </div>{" "}
        <div className="ta-st" id="taS">
          <div>
            <p className="ta-q" id="taQ" aria-live="polite" />
            <p className="ta-by" id="taB" />
          </div>
          <div className="ta-r" id="taR">
            <small id="taK" />
            <b id="taN" />
            <p id="taL" />
          </div>
        </div>{" "}
        <div className="ta-tabs" id="taT" role="tablist" />{" "}
        <div className="tm-foot">
          <a href={href('case-studies')}>
            <span className="lt">{c.results.readTheCaseStudies}
            </span>
            <i aria-hidden="true">{"→"}
            </i>
          </a>
        </div>{" "}
      </div>{" "}
      <script src={asset("js/pages/home/105-inline-single-19.js")} />{" "}
    </section>
  );
}
