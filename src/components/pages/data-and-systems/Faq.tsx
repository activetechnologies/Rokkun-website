/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';
import Shared from '@/components/shared/Faq';

const f = content.sections.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouStart} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.aFirstAIUse, f.dataOwnersCanGive, f.someoneCanDecideOn] },
        { name: f.startWithAIStrategy, list: [f.theFirstAIUse, f.youWantAData], end: { label: f.seeAIStrategy, to: 'ai-strategy' } },
      ]}
      items={[
        { q: f.canYouConnectAI, a: f.yesWeIntegrateThrough, link: { label: f.seeTheOfferings, to: '#offer' } },
        { q: f.willOurSensitiveData, a: f.sensitiveFieldsAreMasked, link: { label: f.seeWhatReadyMeans, to: '#ready' } },
        { q: f.doWeNeedPerfect, a: f.noDataNeedsTo, link: { label: f.seeTheScope, to: '#scope' } },
        { q: f.doWeNeedTo, a: f.notNecessarilyWeWork, link: { label: f.seeTheOfferings, to: '#offer' } },
        { q: f.howLongDoesIt, a: f.aFocusedScopeTypically, link: { label: f.seeHowItRuns, to: '#run' } },
        { q: f.whoOwnsTheCode, a: f.youDoEverythingIs },
        { q: f.howIsTheWork, a: f.afterTheMapWith, link: { label: f.talkToASpecialist, to: 'contact' } },
      ]}
    />
  );
}
