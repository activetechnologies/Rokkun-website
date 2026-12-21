import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/ai-engineering';
import { plan } from '@/components/pages/ai-engineering/plan';
import { parts as desktop } from '@/components/pages/ai-engineering/Desktop';
import { parts as mobile } from '@/components/pages/ai-engineering/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="ai-engineering" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
