/* run-and-scale · desktop · section "faq". Words live in src/content/pages/run-and-scale.ts. */
import PaperLink from '@/components/shared/PaperLink';
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Faq() {
  return (
    <section className="sec grey" id="faq">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap fq-grid">{" "}
        <div className="fq-left">{" "}
          <p className="eb" data-rv="">{c.faq.questionsLeadersAsk}
          </p>
          <h2 className="h2" data-rv="">{c.faq.beforeYouScale}
          </h2>{" "}
          <p className="rk-lead fq-intro" data-rv="">{c.faq.straightAnswersToWhat}
          </p>{" "}
          <div className="fq-card" data-rv="">{" "}
            <div>
              <p className="fq-lbl">{c.faq.theRightFitWhen}
              </p>
              <ul className="fq-ul">
                <li>{c.faq.atLeastOneUse}
                </li>
                <li>{c.faq.moreTeamsWantAI}
                </li>
                <li>{c.faq.severalAISystemsOr}
                </li>
              </ul>
            </div>{" "}
            <div className="fq-n">
              <p className="fq-lbl">{c.faq.notTheRightFit}
              </p>
              <ul className="fq-ul n">
                <li>{c.faq.noPilotHasProved}{" "}
                  <a className="fq-il" href="/ai-transformation/put-ai-to-work">{c.layer.putAIToWork}
                  </a>{")"}
                </li>
                <li>{c.faq.youWantAPlatform}
                </li>
              </ul>
            </div>{" "}
          </div>{" "}
          <a className="lk fq-ask" href="/contact" data-rv="">
            <span>{c.faq.stillHaveAQuestion}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>{" "}
        </div>{" "}
        <div>
          <div id="ftabs" hidden />
          <div className="fq-list" id="faqList" />
        </div>{" "}
      </div>{" "}
      <PaperLink page="run-and-scale" />
    </section>
  );
}
