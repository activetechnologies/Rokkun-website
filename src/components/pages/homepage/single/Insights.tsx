/* homepage · single · section "insights". Words live in src/content/pages/homepage.ts. */
import { href } from '@/lib/href';
import { content } from '@/content/pages/homepage';
import SvgGraphica179c45f from '@/components/graphics/SvgGraphica179c45f';

const c = content.sections;

export default function Insights() {
  return (
    <section className="ins" id="insights" aria-labelledby="ih">
      <div className="w top">
        <div>
          <p className="k">{c.insights.insights}
          </p>
          <h2 id="ih">{c.insights.worthReadingBefore}{" "}
            <br />{c.insights.yourNextAIDecision}
          </h2>
        </div>
        <div className="st-side">
          <p className="lead st-lead">{c.insights.shortPapersOnWhat}
          </p>
          <div className="lk-row">
            <a className="lk" href={href('white-papers')}>
              <span>{c.insights.allWhitePapers}
              </span>
              <b aria-hidden="true">{"→"}
              </b>
            </a>
            <a className="lk" href={href('guides')}>
              <span>{c.insights.allGuides}
              </span>
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </div>
        </div>
      </div>{" "}
      <div className="inp">
        <a href={href('white-papers', 'cost-per-outcome')}>
          <div className="int">
            <p className="inm">
              <span>{c.insights.whitePaper}
              </span>
              <span>{c.insights.return}
              </span>
            </p>
            <h3>{c.insights.measuringAIByCost}
            </h3>
            <p className="inl">{c.insights.aBetterNumberThan}
            </p>
          </div>
          <div className="ina ia0" aria-hidden="true">
            <svg viewBox="0 0 360 280" preserveAspectRatio="xMidYMax slice">
              <defs>
                <linearGradient id="ia" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1D4CD0" />
                  <stop offset="1" stopColor="#7FA9FF" />
                </linearGradient>
              </defs>
              <rect className="m" style={{ "--i": "0" }} x="0" y="44" width="60.5" height="296" fill="url(#ia)" opacity="1.00" />
              <rect className="m" style={{ "--i": "1" }} x="60" y="76" width="60.5" height="264" fill="url(#ia)" opacity="0.87" />
              <rect className="m" style={{ "--i": "2" }} x="120" y="110" width="60.5" height="230" fill="url(#ia)" opacity="0.74" />
              <rect className="m" style={{ "--i": "3" }} x="180" y="144" width="60.5" height="196" fill="url(#ia)" opacity="0.61" />
              <rect className="m" style={{ "--i": "4" }} x="240" y="178" width="60.5" height="162" fill="url(#ia)" opacity="0.48" />
              <rect className="m" style={{ "--i": "5" }} x="300" y="214" width="60.0" height="126" fill="#FFD27A" opacity="1.00" />
            </svg>
          </div>
          <p className="inr">
            <span>{c.insights.forCEOsAndCFOs}
            </span>
            <b>{c.insights.read}{" "}
              <i aria-hidden="true" style={{ "fontStyle": "normal" }}>{"→"}
              </i>
            </b>
          </p>
        </a>
        <a href={href('white-papers', 'data-ready-for-ai')}>
          <div className="int">
            <p className="inm">
              <span>{c.insights.whitePaper}
              </span>
              <span>{c.insights.data}
              </span>
            </p>
            <h3>{c.insights.isYourDataReady}
            </h3>
            <p className="inl">{c.insights.whatReadyMeansOne}
            </p>
          </div>
          <div className="ina ia1" aria-hidden="true">
            <SvgGraphica179c45f />
          </div>
          <p className="inr">
            <span>{c.insights.forCIOsAndData}
            </span>
            <b>{c.insights.read}{" "}
              <i aria-hidden="true" style={{ "fontStyle": "normal" }}>{"→"}
              </i>
            </b>
          </p>
        </a>
        <a href={href('white-papers', 'pre-ai-to-ai-first')}>
          <div className="int">
            <p className="inm">
              <span>{c.insights.whitePaper}
              </span>
              <span>{c.insights.modernisation}
              </span>
            </p>
            <h3>{c.insights.fromPreAITo}
            </h3>
            <p className="inl">{c.insights.modernisingTheSoftwareThat}
            </p>
          </div>
          <div className="ina ia2" aria-hidden="true">
            <svg viewBox="0 0 360 280" preserveAspectRatio="xMidYMax slice">
              <rect className="m" style={{ "--i": "0" }} x="0" y="26" width="318" height="256" fill="#D6E3FF" />
              <rect className="m" style={{ "--i": "1" }} x="0" y="77" width="254" height="205" fill="#ADC7FF" />
              <rect className="m" style={{ "--i": "2" }} x="0" y="128" width="190" height="154" fill="#7BA5FF" />
              <rect className="m" style={{ "--i": "3" }} x="0" y="179" width="126" height="103" fill="#3F74F0" />
              <rect className="m" style={{ "--i": "4" }} x="0" y="230" width="62" height="52" fill="#1D4CD0" />
            </svg>
          </div>
          <p className="inr">
            <span>{c.insights.forTechnologyHeads}
            </span>
            <b>{c.insights.read}{" "}
              <i aria-hidden="true" style={{ "fontStyle": "normal" }}>{"→"}
              </i>
            </b>
          </p>
        </a>
      </div>
    </section>
  );
}
