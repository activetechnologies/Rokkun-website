import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/case-studies';
import { plan } from '@/components/pages/case-studies/plan';
import Story from '@/components/pages/case-studies/Overview';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="case-studies" meta={content.meta} plan={plan} single={[Story]} touch />;
}
