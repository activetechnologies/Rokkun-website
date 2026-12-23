/* put-ai-to-work · desktop · section "proof". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Proof() {
  return (
    <section className="sec grey" id="proof">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="pr3-head">
          <p className="eb" data-rv="">{c.proof.inPractice}
          </p>
          <h2 className="h2" data-rv="">{c.proof.onePilotFromBaseline}
          </h2>
        </div>{" "}
        <div className="pr3 card" id="pr3" data-rv="">{" "}
          <div className="pr3-m">{" "}
            <div className="pr3-h">
              <span className="ph w1" />
              <span className="ph w2" />
              <span className="ph w3" />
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
          </div>{" "}
          <div className="pr3-r">{" "}
            <div>
              <small>{c.proof.measuredResult}
              </small>
              <b className="ph-n">{c.proof.s00}
              </b>
            </div>{" "}
            <div>
              <small>{c.score.costPerCorrectOutcome}
              </small>
              <b className="ph-n">{c.proof.s00}
              </b>
            </div>{" "}
            <p className="pr3-q">
              <span className="ph-t">{c.proof.aShortQuoteFrom}
              </span>
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <p className="pr3-l" data-rv="">
          <a href="/contact" className="lk">
            <span>{c.proof.askAboutAProject}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </p>{" "}
        <div id="proofStrip" hidden />{" "}
      </div>{" "}
    </section>
  );
}
