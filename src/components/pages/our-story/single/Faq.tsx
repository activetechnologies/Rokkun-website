/* our-story · single · section "faq". Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';

const c = content.sections;

export default function Faq() {
  return (
    <section className="sec rk-faq ab-faq os-band" id="faq">{" "}
      <div className="wrap fq-grid">{" "}
        <div className="fq-left" data-rv="">{" "}
          <span className="ab-k">{c.faq.questionsAboutRokkun}
          </span>
          <h2 className="ab-h2">{c.faq.beforeWeMeet}
          </h2>{" "}
          <p className="fq-intro">{c.faq.straightAnswersToWhat}
          </p>{" "}
          <a className="ab-lk fq-ask" href="mailto:hello@rokkun.io?subject=A%20question%20about%20Rokkun">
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
