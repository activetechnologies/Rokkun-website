import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/put-ai-to-work';
import { plan } from '@/components/pages/put-ai-to-work/plan';
import { parts as desktop } from '@/components/pages/put-ai-to-work/Desktop';
import { parts as mobile } from '@/components/pages/put-ai-to-work/Mobile';
import { parts as phone } from '@/components/pages/put-ai-to-work/Phone';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="put-ai-to-work" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} phone={phone} />;
}
