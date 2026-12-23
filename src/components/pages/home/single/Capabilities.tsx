/* home · single · section "capabilities". Words live in src/content/pages/home.ts. */
import { content, moveSteps } from '@/content/pages/home';
import { asset } from '@/lib/assets';
import { href } from '@/lib/href';

const c = content.sections;

export default function Capabilities() {
  return (
    <section id="capabilities" className="sk">
      <div className="wrap">{" "}
        <div className="sk-head">{" "}
          <div className="eyebrow">{c.capabilities.aITransformationForEnterprises}
          </div>{" "}
          <h2 className="sk-h2">{c.capabilities.fromFirstAIUse}{" "}
            <span style={{ "whiteSpace": "nowrap" }}>{c.capabilities.aIFirst}
            </span>{" "}{c.capabilities.enterprise}
          </h2>{" "}
          <p className="rk-lead sk-sub mv-in"><b>{c.capabilities.moveLead}</b>{" "}{c.capabilities.moveIntro}
          </p>{" "}
          <p className="mv-how">
            <a className="mv-k" href={href('how-we-work', 'move')}>
              <span>{c.capabilities.moveHow}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </a>
          </p>{" "}
        </div>{" "}
        <link rel="stylesheet" href={asset("css/pages/home/move-rows.css")} />
        <div className="mv" id="mvRows">
          {moveSteps.map((s, i) => (
            <div className={i === 0 ? 'mv-i open' : 'mv-i'} key={s.letter}>
              <h3 className="mv-h">
                <button type="button" className="mv-b" id={`mvb${i}`} aria-expanded={i === 0} aria-controls={`mvp${i}`}>
                  <span className="mv-l" aria-hidden="true">{s.letter}</span>
                  <span className="mv-n">
                    <span className="mv-t">{s.title}</span>
                    <span className="mv-s">{s.gain}</span>
                  </span>
                  <span className="mv-w">{s.time}</span>
                  <span className="mv-x" aria-hidden="true" />
                </button>
              </h3>
              <div className="mv-p" id={`mvp${i}`} role="region" aria-labelledby={`mvb${i}`}>
                <div className="mv-o">
                  <div className="mv-g">
                    <div className="mv-a">
                      <p className="mv-q">“{s.problem}”</p>
                      <p className="mv-d">{s.text}</p>
                      <a className="mv-k" href={href(s.route)}>
                        <span>{s.link}</span>
                        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                      </a>
                    </div>
                    <div className="mv-c">
                      <p className="mv-m">{c.capabilities.moveYouGet}</p>
                      <ul>
                        {s.get.map((g) => (
                          <li key={g}><svg viewBox="-3.6 -3.6 19.2 19.2" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg>{g}</li>
                        ))}
                      </ul>
                      <p className="mv-e"><span>{c.capabilities.moveYouDecide}</span>{s.decide}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mv-r">
          <div className="mv-ra">
            <h3>{c.capabilities.movePriceTitle}</h3>
            <a className="mv-k" href={href('how-we-work', 'obp')}>
              <span>{c.capabilities.movePriceLink}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </a>
          </div>
          <ul className="mv-u">
            {[c.capabilities.movePriceEnd, c.capabilities.movePriceCheck].map((t) => (
              <li key={t}><svg viewBox="-3.6 -3.6 19.2 19.2" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg>{t}</li>
            ))}
          </ul>
        </div>
        <script src={asset("js/pages/home/move-rows.js")} />{" "}
        <link rel="stylesheet" href={asset("css/pages/home/92-inline-single-6.css")} />{" "}
        <div className="ey-ind ey-also">
          <span>{c.capabilities.alsoForEnterprises}
          </span>
          <a href={href('digital-twin-physical-assets')}>{c.capabilities.twinsPhysicalAssets}
            <i>{"→"}
            </i>
          </a>
          <a href={href('digital-twin-operations')}>{c.capabilities.twinsOperations}
            <i>{"→"}
            </i>
          </a>
          <a href={href('private-and-sovereign-ai')}>{c.capabilities.privateSovereignAI}
            <i>{"→"}
            </i>
          </a>
        </div>{" "}
        <div className="ey-ind" id="industries-we-know">
          <span>{c.capabilities.industriesWeKnowWell}
          </span>
          <a href={href('industries', 'manufacturing')}>{c.capabilities.manufacturing}
            <i>{"→"}
            </i>
          </a>
          <a href={href('industries', 'healthcare')}>{c.capabilities.healthcare}
            <i>{"→"}
            </i>
          </a>
          <a href={href('industries', 'fintech')}>{c.capabilities.fintech}
            <i>{"→"}
            </i>
          </a>
          <a href={href('industries', 'real-estate')}>{c.capabilities.realEstate}
            <i>{"→"}
            </i>
          </a>
          <a href={href('industries', 'legal')}>{c.capabilities.legal}
            <i>{"→"}
            </i>
          </a>
          <a href={href('industries', 'recruitment')}>{c.capabilities.recruitment}
            <i>{"→"}
            </i>
          </a>
        </div>{" "}
        <div className="ey-foot">
          <span>{c.capabilities.trustedByGrowingBusinesses}{" "}
            <b>{c.capabilities.includingITCPG}
            </b>
          </span>
        </div>{" "}
      </div>
    </section>
  );
}
