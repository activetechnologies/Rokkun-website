import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/ai-strategy';
import { plan } from '@/components/pages/ai-strategy/plan';
import { parts as desktop } from '@/components/pages/ai-strategy/Desktop';
import { parts as mobile } from '@/components/pages/ai-strategy/Mobile';
import { parts as phone } from '@/components/pages/ai-strategy/Phone';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="ai-strategy" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} phone={phone} />;
}
