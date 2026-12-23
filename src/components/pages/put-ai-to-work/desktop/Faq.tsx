/* put-ai-to-work · desktop · section "faq". Words live in src/content/pages/put-ai-to-work.ts. */
import PaperLink from '@/components/shared/PaperLink';
import { content } from '@/content/pages/put-ai-to-work';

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
                <li>{c.faq.theDataAndSystems}
                </li>
                <li>{c.faq.aBusinessOwnerAnd}
                </li>
                <li>{c.faq.someoneCanSetApproval}
                </li>
              </ul>
            </div>{" "}
            <div className="fq-n">
              <p className="fq-lbl">{c.faq.notTheRightFit}
              </p>
              <ul className="fq-ul n">
                <li>{c.faq.youWantADemo}
                </li>
                <li>{c.faq.theDataIsntReady}{" "}
                  <a className="fq-il" href="/ai-transformation/prepare-your-data-and-systems">{c.faq.prepareYourDataAnd}
                  </a>{")"}
                </li>
                <li>{c.faq.theresNoUseCase}{" "}
                  <a className="fq-il" href="/ai-transformation/ai-strategy">{c.faq.aIStrategy}
                  </a>{")"}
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
      <PaperLink page="put-ai-to-work" />
    </section>
  );
}
