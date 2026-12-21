import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/digital-twin-physical-assets';
import { plan } from '@/components/pages/digital-twin-physical-assets/plan';
import { parts as desktop } from '@/components/pages/digital-twin-physical-assets/Desktop';
import { parts as mobile } from '@/components/pages/digital-twin-physical-assets/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="digital-twin-physical-assets" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
