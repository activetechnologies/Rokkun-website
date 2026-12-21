/* careers · single · section "join". Words live in src/content/pages/careers.ts. */
import { content } from '@/content/pages/careers';

const c = content.sections;

export default function Join() {
  return (
    <section className="ab-band ab-paper" id="join">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head" data-rv="">
          <div>
            <span className="ab-k">{c.join.benefits}
            </span>
            <h2 className="ab-h2">{c.join.whatYouGetWhen}
            </h2>
          </div>{" "}
          <p className="ab-intro">{c.join.careForYouAnd}
          </p>
        </div>{" "}
        <div className="cr-pn" id="crPn" data-rv="" />{" "}
      </div>{" "}
    </section>
  );
}
