import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/modernise-existing-systems';
import { plan } from '@/components/pages/modernise-existing-systems/plan';
import { parts as desktop } from '@/components/pages/modernise-existing-systems/Desktop';
import { parts as mobile } from '@/components/pages/modernise-existing-systems/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="modernise-existing-systems" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
