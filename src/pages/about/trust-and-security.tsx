import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/trust-and-security';
import { plan } from '@/components/pages/trust-and-security/plan';
import { parts as desktop } from '@/components/pages/trust-and-security/Desktop';
import { parts as mobile } from '@/components/pages/trust-and-security/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="trust-and-security" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
