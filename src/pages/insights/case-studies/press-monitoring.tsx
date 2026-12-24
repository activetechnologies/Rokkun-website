import PageShell from '@/components/site/PageShell';
import { caseChapters } from '@/content/site/fold';
import { content } from '@/content/pages/case-press-monitoring';
import { plan } from '@/components/pages/case-studies/plan';
import Story from '@/components/pages/case-studies/PressStory';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="case-press-monitoring" meta={content.meta} plan={plan} chapters={caseChapters('project', 'result', 'how', 'control', 'offerings', 'technologies', 'rollout', 'next')} single={[Story]} />;
}
