/* build-ai-first-software · desktop · section "faq". Words live in src/content/pages/build-ai-first-software.ts. */
import PaperLink from '@/components/shared/PaperLink';
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Faq() {
  return (
    <section className="sec grey" id="faq">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap fq-grid">{" "}
        <div className="fq-left">{" "}
          <p className="eb" data-rv="">{c.faq.questionsLeadersAsk}
          </p>
          <h2 className="h2" data-rv="">{c.faq.beforeYouBuild}
          </h2>{" "}
          <p className="rk-lead fq-intro" data-rv="">{c.faq.straightAnswersToWhat}
          </p>{" "}
          <div className="fq-card" data-rv="">{" "}
            <div>
              <p className="fq-lbl">{c.faq.theRightFitWhen}
              </p>
              <ul className="fq-ul">
                <li>{c.faq.aTeamWorksAround}
                </li>
                <li>{c.faq.youPayForSaaS}
                </li>
                <li>{c.faq.youWantAIInside}
                </li>
              </ul>
            </div>{" "}
            <div className="fq-n">
              <p className="fq-lbl">{c.faq.notTheRightFit}
              </p>
              <ul className="fq-ul n">
                <li>{c.faq.aProductOnThe}
                </li>
                <li>{c.faq.youNeedAnOlder}{" "}
                  <a className="fq-il" href="/ai-first-software/modernise">{c.offer.moderniseExistingSystems}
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
      <PaperLink page="build-ai-first-software" />
    </section>
  );
}
