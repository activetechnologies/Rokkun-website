import PageShell from '@/components/site/PageShell';
import Overview from '@/components/pages/industries/Overview';
import { overviewPlan } from '@/components/pages/industry/plan';
import { industriesChapters } from '@/content/site/fold';
import { content } from '@/content/pages/industries';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="industries" meta={content.meta} plan={overviewPlan} single={[Overview]} chapters={industriesChapters} />;
}
