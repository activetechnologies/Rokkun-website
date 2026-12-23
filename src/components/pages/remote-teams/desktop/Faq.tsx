/* remote-teams · desktop · section "faq". Words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';

const c = content.sections;

export default function Faq() {
  return (
    <section className="sec grey" id="faq">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap fq-grid">{" "}
        <div className="fq-left">{" "}
          <p className="eb" data-rv="">{c.faq.questionsLeadersAsk}
          </p>
          <h2 className="h2" data-rv="">{c.faq.beforeYouAddEngineers}
          </h2>{" "}
          <p className="rk-lead fq-intro" data-rv="">{c.faq.straightAnswersToWhat}
          </p>{" "}
          <div className="fq-card" data-rv="">{" "}
            <div>
              <p className="fq-lbl">{c.faq.theRightFitWhen}
              </p>
              <ul className="fq-ul">
                <li>{c.faq.yourRoadmapNeedsMore}
                </li>
                <li>{c.faq.youWantEngineersInside}
                </li>
                <li>{c.faq.youWantAIFirst}
                </li>
              </ul>
            </div>{" "}
            <div className="fq-n">
              <p className="fq-lbl">{c.faq.notTheRightFit}
              </p>
              <ul className="fq-ul n">
                <li>{c.faq.youWantAFixed}{" "}
                  <a className="fq-il" href="/tech-startups/product-and-software-engineering">{c.offer.productAndSoftwareEngineering}
                  </a>{")"}
                </li>
                <li>{c.faq.youNeedEngineersAt}{" "}
                  <a className="fq-il" href="/tech-startups/forward-deployment-engineering">{c.offer.forwardDeploymentEngineering}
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
