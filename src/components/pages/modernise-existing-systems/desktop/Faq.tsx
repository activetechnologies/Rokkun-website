/* modernise-existing-systems · desktop · section "faq". Words live in src/content/pages/modernise-existing-systems.ts. */
import PaperLink from '@/components/shared/PaperLink';
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Faq() {
  return (
    <section className="sec grey" id="faq">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap fq-grid">{" "}
        <div className="fq-left">{" "}
          <p className="eb" data-rv="">{c.faq.questionsLeadersAsk}
          </p>
          <h2 className="h2" data-rv="">{c.faq.beforeYouModernise}
          </h2>{" "}
          <p className="rk-lead fq-intro" data-rv="">{c.faq.straightAnswersToWhat}
          </p>{" "}
          <div className="fq-card" data-rv="">{" "}
            <div>
              <p className="fq-lbl">{c.faq.theRightFitWhen}
              </p>
              <ul className="fq-ul">
                <li>{c.faq.aSystemTheBusiness}
                </li>
                <li>{c.faq.aIOrNewIntegrations}
                </li>
                <li>{c.faq.youNeedItTo}
                </li>
              </ul>
            </div>{" "}
            <div className="fq-n">
              <p className="fq-lbl">{c.faq.notTheRightFit}
              </p>
              <ul className="fq-ul n">
                <li>{c.faq.theSystemRunsOn}
                </li>
                <li>{c.faq.youNeedABrand}{" "}
                  <a className="fq-il" href="/ai-first-software/build">{c.offer.buildAIFirstSoftware}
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
      <PaperLink page="modernise-existing-systems" />
    </section>
  );
}
