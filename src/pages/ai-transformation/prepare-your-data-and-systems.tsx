import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/data-and-systems';
import { plan } from '@/components/pages/data-and-systems/plan';
import { parts as desktop } from '@/components/pages/data-and-systems/Desktop';
import { parts as mobile } from '@/components/pages/data-and-systems/Mobile';
import { parts as phone } from '@/components/pages/data-and-systems/Phone';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="data-and-systems" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} phone={phone} />;
}
