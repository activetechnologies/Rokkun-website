/* ai-strategy · mobile · section "offer". Words live in src/content/pages/ai-strategy.ts. */
import OfferTabs from '../OfferTabs';
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s st-core" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threeOfferingsTogetherA}
          </h2>
          <p className="ld rv st-lead">{c.offer.mostClientsTakeAll2}
          </p>
        </div>{" "}
      </div>{" "}
      <OfferTabs />{" "}
      <div className="w">{" "}
        <p className="wl-n rv">
          <b>{c.offer.furtherAlong}
          </b>{" "}{c.offer.youMayNeedOne}{" "}
          <a className="tl" href="#start">
            <span>{c.top.findYourStartingPoint}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
