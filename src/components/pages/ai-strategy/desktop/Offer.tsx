/* ai-strategy · desktop · section "offer". Words live in src/content/pages/ai-strategy.ts. */
import OfferTabs from '../OfferTabs';
import { href } from '@/lib/href';
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec st-core" id="offer">{" "}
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
        <OfferTabs />
        <p className="stb-n">
          <span><b>{c.offer.notSureWhereYou}</b> {c.offer.theTwoMinuteSelf}</span>
          <a className="stb-l" href="#ways"><span>{c.offer.takeTheSelfCheck}</span> <b aria-hidden="true">→</b></a>
          <a className="stb-l" href={href('data-and-systems')}><span>{c.offer.nextStage}</span> <b aria-hidden="true">→</b></a>
        </p>
      </div>{" "}
    </section>
  );
}
