/* put-ai-to-work · mobile · section "proof". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Proof() {
  return (
    <section className="s gy" id="proof" data-ch="Case study">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.proof.inPractice}
          </span>
          <h2 className="h2 kt">{c.proof.onePilotFromBaseline}
          </h2>
        </div>{" "}
        <div className="pr3 rv" id="pr" data-ph="">{" "}
          <div className="pr3-h">
            <span className="ph w60" />
            <span className="ph w40" />
            <em>{c.proof.caseStudyDetailsTo}
            </em>
          </div>{" "}
          <p className="pr3-t">
            <span className="ph-t">{c.proof.theOutcomeInOne}
            </span>
          </p>{" "}
          <ol className="pr3-s">{" "}
            <li>
              <small>{c.score.baseline}
              </small>
              <span className="ph-t">{c.proof.whereTheWorkStood}
              </span>
            </li>{" "}
            <li>
              <small>{c.score.pilot}
              </small>
              <span className="ph-t">{c.proof.whatAITookOn}
              </span>
            </li>{" "}
            <li>
              <small>{c.proof.live}
              </small>
              <span className="ph-t">{c.proof.whatChangedOnLive}
              </span>
            </li>{" "}
          </ol>{" "}
          <div className="pr3-r">
            <div>
              <small>{c.proof.measuredResult}
              </small>
              <b className="ph-n">{c.proof.s00}
              </b>
            </div>
            <div>
              <small>{c.score.costPerCorrectOutcome}
              </small>
              <b className="ph-n">{c.proof.s00}
              </b>
            </div>
          </div>{" "}
          <p className="pr3-q">
            <span className="ph-t">{c.proof.aShortQuoteFrom}
            </span>
          </p>{" "}
        </div>{" "}
        <a className="tl" href="#contact">
          <span>{c.proof.askAboutAProject}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
      </div>{" "}
    </section>
  );
}
