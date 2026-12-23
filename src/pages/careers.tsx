import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/careers';
import { plan } from '@/components/pages/careers/plan';
import { parts as desktop } from '@/components/pages/careers/Desktop';
import { parts as mobile } from '@/components/pages/careers/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="careers" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
