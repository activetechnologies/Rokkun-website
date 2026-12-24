/* ai-strategy · mobile · section "engagement". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;
const questions = [c.how.whereWillAICreate, c.how.areOurDataAnd, c.how.whatArchitectureLetsUs, c.how.whatShouldWeFund];
const nots = [
  [c.how.aStrategyDeck, c.how.everyRecommendationIsCosted],
  [c.how.vendorLedAdvice, c.how.weRecommendWhatFits],
  [c.how.aBuildInDisguise, c.how.engineeringStartsOnlyWhen],
];

export default function Engagement() {
  return (
    <section className="s" id="engagement" data-ch="The engagement">
      <div className="w">
        <div className="hd">
          <span className="eb rv">{c.engagement.theEngagement}</span>
          <h2 className="h2 kt">{c.engagement.aFixedScopeEngagement}</h2>
          <p className="ld rv st-lead">{c.engagement.aIStrategyTypicallyRuns}</p>
          <p className="en-t rv">{c.engagement.ledBy}</p>
        </div>
        <div className="en-q rv">
          <p>{c.engagement.togetherWithYourLeadership}</p>
          <ol>{questions.map((q, i) => <li key={q}><small>{`0${i + 1}`}</small><span>{q}</span></li>)}</ol>
          <p>{c.engagement.theOutputIsNot} <b>{c.engagement.anInvestmentCaseA}</b></p>
        </div>
        <div className="nt" id="nt">
          <span className="lab rv">{c.engagement.whatItIsNot}</span>
          {nots.map(([name, text]) => (
            <div className="ni" key={name}>
              <span className="x" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M3.5 3.5l5 5M8.5 3.5l-5 5" /></svg></span>
              <p className="nw"><s>{name}</s></p>
              <p className="nd">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
