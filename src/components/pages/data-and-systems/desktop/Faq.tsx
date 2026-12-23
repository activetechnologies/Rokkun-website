/* data-and-systems · desktop · section "faq". Words live in src/content/pages/data-and-systems.ts. */
import PaperLink from '@/components/shared/PaperLink';
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Faq() {
  return (
    <section className="sec grey" id="faq">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap fq-grid">{" "}
        <div className="fq-left">{" "}
          <p className="eb" data-rv="">{c.faq.questionsLeadersAsk}
          </p>
          <h2 className="h2" data-rv="">{c.faq.beforeYouStart}
          </h2>{" "}
          <p className="rk-lead fq-intro" data-rv="">{c.faq.straightAnswersToWhat}
          </p>{" "}
          <div className="fq-card" data-rv="">{" "}
            <div>
              <p className="fq-lbl">{c.faq.theRightFitWhen}
              </p>
              <ul className="fq-ul">
                <li>{c.faq.aFirstAIUse}
                </li>
                <li>{c.faq.dataOwnersCanGive}
                </li>
                <li>{c.faq.someoneCanDecideOn}
                </li>
              </ul>
            </div>{" "}
            <div className="fq-n">
              <p className="fq-lbl">{c.faq.startWith}{" "}
                <a className="fq-il" href="/ai-transformation/ai-strategy">{c.faq.aIStrategy}
                </a>{" "}{c.faq.when}
              </p>
              <ul className="fq-ul">
                <li>{c.faq.theFirstAIUse}
                </li>
                <li>{c.faq.youWantAData}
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
      <PaperLink page="data-and-systems" />
    </section>
  );
}
