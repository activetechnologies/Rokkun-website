import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/white-papers';
import { plan } from '@/components/pages/white-papers/plan';
import { parts as single } from '@/components/pages/white-papers/Single';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="white-papers" meta={content.meta} plan={plan} single={single} touch />;
}
