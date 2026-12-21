import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/digital-twin-operations';
import { plan } from '@/components/pages/digital-twin-operations/plan';
import { parts as desktop } from '@/components/pages/digital-twin-operations/Desktop';
import { parts as mobile } from '@/components/pages/digital-twin-operations/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="digital-twin-operations" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
