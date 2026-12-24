/* ai-strategy · What we do, the same on every screen size. Words live in src/content/pages/ai-strategy.ts. */
import StudioTabs, { Base, Ranking, Steps } from '@/components/shared/StudioTabs';
import { content, offerTabs as t } from '@/content/pages/ai-strategy';

const c = content.sections.offer;
const pictures = [
  <Ranking key="r" caption={c.whereAIPaysBack} pick={c.fundFirst} rows={t.ranking} />,
  <Steps key="s" caption={c.howTheWorkRuns} pick={1} rows={t.steps} />,
  <Base key="b" caption={c.oneFoundationManyAgents} boxes={t.agents} base={c.sharedFoundation} parts={t.foundation} />,
];

export default function OfferTabs() {
  return <StudioTabs tabs={t.tabs.map((tab, i) => ({ ...tab, href: '/contact', picture: pictures[i] }))} />;
}
