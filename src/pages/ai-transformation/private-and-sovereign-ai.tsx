import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/private-and-sovereign-ai';
import { plan } from '@/components/pages/private-and-sovereign-ai/plan';
import { parts as desktop } from '@/components/pages/private-and-sovereign-ai/Desktop';
import { parts as mobile } from '@/components/pages/private-and-sovereign-ai/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="private-and-sovereign-ai" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
