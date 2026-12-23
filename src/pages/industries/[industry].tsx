/* One page per industry of src/content/site/industries.ts. A new industry in that list gets its page here by itself. */
import type { GetStaticPaths, GetStaticProps } from 'next';
import PageShell from '@/components/site/PageShell';
import { DesktopIndustry, MobileIndustry } from '@/components/pages/industry/IndustryPage';
import { industryPlan } from '@/components/pages/industry/plan';
import { industryContent } from '@/content/industries';
import { industries, industryRoute, type IndustryId } from '@/content/site/industries';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export const getStaticPaths: GetStaticPaths = () => ({ paths: industries.map(({ id }) => ({ params: { industry: id } })), fallback: false });
export const getStaticProps: GetStaticProps<{ id: IndustryId }> = ({ params }) => ({ props: { id: params!.industry as IndustryId } });

export default function Page({ id }: { id: IndustryId }) {
  const Desktop = () => <DesktopIndustry id={id} />;
  const Mobile = () => <MobileIndustry id={id} />;
  return <PageShell routeId={industryRoute(id)} meta={industryContent[id].meta} plan={industryPlan(id)} desktop={[Desktop]} mobile={[Mobile]} />;
}
