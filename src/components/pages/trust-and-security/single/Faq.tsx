/* trust-and-security · single · section "faq". Words live in src/content/pages/trust-and-security.ts. */
import { content } from '@/content/pages/trust-and-security';

const c = content.sections;

export default function Faq() {
  return (
    <section className="sec rk-faq ab-faq" id="faq">{" "}
      <div className="wrap fq-grid">{" "}
        <div className="fq-left" data-rv="">{" "}
          <span className="ab-k">{c.faq.questionsBuyersAsk}
          </span>
          <h2 className="ab-h2">{c.faq.beforeYouShareYour}
          </h2>{" "}
          <p className="fq-intro">{c.faq.straightAnswersToWhat}
          </p>{" "}
          <a className="ab-lk fq-ask" href="mailto:hello@rokkun.io?subject=Security%20question">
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
