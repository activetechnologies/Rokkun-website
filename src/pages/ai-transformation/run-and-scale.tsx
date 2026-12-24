import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/run-and-scale';
import { plan } from '@/components/pages/run-and-scale/plan';
import { parts as desktop } from '@/components/pages/run-and-scale/Desktop';
import { parts as mobile } from '@/components/pages/run-and-scale/Mobile';
import { parts as phone } from '@/components/pages/run-and-scale/Phone';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="run-and-scale" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} phone={phone} />;
}
