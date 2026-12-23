/* qa-engineering · desktop · section "faq". Words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';

const c = content.sections;

export default function Faq() {
  return (
    <section className="sec grey" id="faq">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap fq-grid">{" "}
        <div className="fq-left">{" "}
          <p className="eb" data-rv="">{c.faq.questionsLeadersAsk}
          </p>
          <h2 className="h2" data-rv="">{c.faq.beforeYouBringIn}
          </h2>{" "}
          <p className="rk-lead fq-intro" data-rv="">{c.faq.straightAnswersToWhat}
          </p>{" "}
          <div className="fq-card" data-rv="">{" "}
            <div>
              <p className="fq-lbl">{c.faq.theRightFitWhen}
              </p>
              <ul className="fq-ul">
                <li>{c.faq.customersFindBugsBefore}
                </li>
                <li>{c.faq.releasesWaitOnA}
                </li>
                <li>{c.faq.youShipAIFeatures}
                </li>
              </ul>
            </div>{" "}
            <div className="fq-n">
              <p className="fq-lbl">{c.faq.notTheRightFit}
              </p>
              <ul className="fq-ul n">
                <li>{c.faq.youWantAOne}
                </li>
                <li>{c.faq.youNeedTheProduct}{" "}
                  <a className="fq-il" href="/tech-startups/product-and-software-engineering">{c.offer.productAndSoftwareEngineering}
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
        <div className="fq-list" id="faqList" />{" "}
      </div>{" "}
    </section>
  );
}
