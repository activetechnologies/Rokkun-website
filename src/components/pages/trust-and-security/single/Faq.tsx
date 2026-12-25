/* trust-and-security · single · section "faq". Words live in src/content/pages/trust-and-security.ts. */
import { content, questions } from '@/content/pages/trust-and-security';
import FaqList from '@/components/shared/FaqList';

const c = content.sections;

export default function Faq() {
  return (
    <section className="sec rk-faq ab-faq" id="faq">{" "}
      <div className="wrap fq-grid">{" "}
        <div className="fq-left" data-rv="">{" "}
          <span className="ab-k eb">{c.faq.questionsBuyersAsk}
          </span>
          <h2 className="ab-h2 h2">{c.faq.beforeYouShareYour}
          </h2>{" "}
          <p className="fq-intro st-lead">{c.faq.straightAnswersToWhat}
          </p>{" "}
          <a className="ab-lk fq-ask" href="/contact">
            <span>{c.faq.stillHaveAQuestion}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>{" "}
        </div>{" "}
        <FaqList items={questions} />{" "}
      </div>{" "}
    </section>
  );
}
