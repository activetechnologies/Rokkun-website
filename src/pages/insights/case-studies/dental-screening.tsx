import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/case-dental-screening';
import { plan } from '@/components/pages/case-studies/plan';
import Story from '@/components/pages/case-studies/DentalStory';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="case-dental-screening" meta={content.meta} plan={plan} single={[Story]} />;
}
