/* our-story · mobile · section "story": the screen stays still while you scroll; each chapter adds its layer to the stack.
   On short screens it does not hold the page: the two arrows move through the chapters. Words live in src/content/pages/our-story.ts. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/our-story';
import { aboutPhone as t } from '@/content/site/about-phone';

const s = content.sections.story;
const n = content.sections.numbers;

const chapters = [
  { layer: s.webProducts, when: n.s2008, title: s.aStudioOfEngineers, text: s.rokkunStartedAsA, tags: [s.webApps, s.eCommerce, s.agileDelivery] },
  { layer: s.mobileAndCloud, when: s.next, title: s.productsMovedToPhones, text: s.weBuiltMobileApps, tags: [s.iOSAndAndroid, s.aWSGoogleCloudAzure, s.devOps] },
  { layer: s.dataAndAnalytics, when: s.then, title: s.numbersClientsCouldTrust, text: s.clientsNeededOneVersion, tags: [s.pipelines, s.warehouses, s.bIAndDashboards] },
  { layer: s.teamsAndDeployment, when: s.alongTheWay, title: s.thePartnerBayArea, text: s.foundersFromBootstrappedBuilders, tags: [s.remoteTeams, s.productEngineering, s.forwardDeployment] },
  { layer: s.aIAndML, when: s.asAIMatured, title: s.aPracticeForAI, text: s.weGrewADedicated, tags: [s.agentsAndRAG, s.fineTuning, s.lLMOps] },
  { layer: s.appliedAI, when: n.today, title: s.appliedAIEngineeringFor, text: s.rokkunMOVEDecidesWhat, tags: [s.rokkunMOVE, s.rokkunONICX, s.outcomeLayer] },
];

const CHEVRON = { back: 'M10 3.5L5.5 8l4.5 4.5', next: 'M6 3.5L10.5 8 6 12.5' };

export default function Story() {
  return (
    <section className="ab-band os-band st-quiet" id="story">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{s.howWeGotHere}</span>
            <h2 className="ab-h2 h2">{s.everyChapterAddedA}</h2>
          </div>
          <p className="ab-intro st-lead">{s.eachStageOfOur}</p>
        </div>
        <div className="sm-tr" id="smT">
          <div className="sm-sg">
            <p className="sm-k">{s.whatWeBuildOn}</p>
            <ol className="sm-ly" aria-hidden="true">
              {chapters.map((c, i) => <li key={c.layer} style={{ '--i': i } as CSSProperties}><span>{c.layer}</span><small>{c.when}</small></li>)}
            </ol>
            <div className="sm-cs">
              {chapters.map((c, i) => (
                <article key={c.layer} className={i === 0 ? 'on' : undefined}>
                  <p className="sm-y"><span>{`0${i + 1}`}</span>{c.when}</p>
                  <h3>{c.title}</h3>
                  <p className="sm-d">{c.text}</p>
                  <p className="sm-tg">{c.tags.map((x) => <span key={x} className="ab-tag">{x}</span>)}</p>
                </article>
              ))}
            </div>
            <div className="sm-pg">
              <span className="sm-sq" aria-hidden="true">{chapters.map((c) => <i key={c.layer} />)}</span>
              <button type="button" className="ab-rb" id="smB0" aria-label={t.previous}><svg viewBox="0 0 16 16" aria-hidden="true"><path d={CHEVRON.back} /></svg></button>
              <button type="button" className="ab-rb" id="smB1" aria-label={t.next}><svg viewBox="0 0 16 16" aria-hidden="true"><path d={CHEVRON.next} /></svg></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
