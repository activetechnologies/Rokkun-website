/* ai-strategy · desktop · section "offer". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec sky" id="offer">{" "}
      <div className="wrap">{" "}
        <div className="head">{" "}
          <div style={{ "maxWidth": "720px" }}>
            <p className="eb" data-rv="">{c.offer.whatWeDo}
            </p>
            <h2 className="h2 xl" data-rv="">{c.offer.threeOfferingsTogetherA}
            </h2>
          </div>{" "}
          <p data-rv="" style={{ "color": "var(--ink)", "maxWidth": "360px" }}>{c.offer.mostClientsTakeAll}
          </p>{" "}
        </div>{" "}
        <div className="offers" id="offers" data-stagger="" />{" "}
      </div>{" "}
    </section>
  );
}
