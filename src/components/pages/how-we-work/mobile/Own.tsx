/* how-we-work · mobile · section "own": your team's share of the knowledge as five rising steps; pick one to see what moves across then.
   Words live in src/content/pages/how-we-work.ts. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/how-we-work';
import { Head, Onward } from './Kit';

const o = content.sections.own;

const moments = [
  [content.sections.rhythm.week1, o.repositoriesInYourAccounts, o.codePromptsAndTest],
  [o.everySprint, o.documentsAsWeGo, o.architectureNotesADecision],
  [o.everyReview, o.yourEngineersInThe, o.yourEngineersReviewOur],
  [o.beforeGoLive, o.runbooksAndMonitoring, o.howToRunWatch],
  [o.atHandover, o.accessAndTraining, o.adminAccessMovedTo],
];

export default function Own() {
  return (
    <section className="ab-band" id="own">
      <div className="ab-w">
        <Head label={o.yourCodeYourIP} title={o.handoverStartsInWeek} intro={o.codeAndIPAre} />
        <div className="hm-ow" id="hmN">
          <p className="k">{o.yourTeamsShareOf}</p>
          <div className="up" role="tablist" aria-label={o.yourTeamsShareOf}>
            {moments.map(([when], i) => (
              <button key={when} type="button" role="tab" id={`hmN${i}`} aria-controls={`hmNp${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} style={{ '--h': [0.22, 0.4, 0.58, 0.79, 1][i], '--i': i } as CSSProperties}>
                <i aria-hidden="true" /><span>{when.replace('-', '\u2011')}</span>
              </button>
            ))}
          </div>
          <div className="pn">
            {moments.map(([when, name, text], i) => (
              <div key={when} role="tabpanel" id={`hmNp${i}`} aria-labelledby={`hmN${i}`} className={i === 0 ? 'on' : undefined}>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="hm-nt" data-rv="">{o.supportAfterwardsIsOptional}</p>
        <Onward lead={o.whatHappensAfterLaunch} href="#faq-11">{o.readAboutSupportAfter}</Onward>
      </div>
    </section>
  );
}
