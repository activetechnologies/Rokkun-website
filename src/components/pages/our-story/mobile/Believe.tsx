/* our-story · mobile · section "believe": six cards that stack as you scroll, each leaving its title showing. Words live in src/content/pages/our-story.ts. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/our-story';

const b = content.sections.believe;

const beliefs = [
  [b.aIFirstFromDay, b.weDesignEveryProduct], [b.theProblemBeforeThe, b.weAgreeOnThe], [b.readyDataFirst, b.mostAIProjectsFail],
  [b.runningCostByDesign, b.weDesignForAccuracy], [b.controlsFromTheFirst, b.guardrailsApprovalsAuditTrails], [b.honestAdviceAlways, b.wellTellYouWhat],
];

export default function Believe() {
  return (
    <section className="ab-band os-band" id="believe">
      <div className="ab-w">
        <span className="ab-k" data-rv="">{b.whatWeBelieve}</span>
        <p className="os-st">{b.weTakeResponsibilityFor} <span>{b.yourAIOutcome}</span></p>
        <p className="ab-intro os-sti" data-rv="">{b.notForHoursBilled}</p>
        <ol className="sm-bl">
          {beliefs.map(([title, text], i) => (
            <li key={title} style={{ '--i': i } as CSSProperties}>
              <h3><small aria-hidden="true">{`0${i + 1}`}</small>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
