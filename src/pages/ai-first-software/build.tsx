import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/build-ai-first-software';
import { plan } from '@/components/pages/build-ai-first-software/plan';
import { parts as desktop } from '@/components/pages/build-ai-first-software/Desktop';
import { parts as phone } from '@/components/pages/build-ai-first-software/Phone';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="build-ai-first-software" meta={content.meta} plan={plan} desktop={desktop} phone={phone} />;
}
