import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/cybersecurity-ai-security';
import { plan } from '@/components/pages/cybersecurity-ai-security/plan';
import { parts as desktop } from '@/components/pages/cybersecurity-ai-security/Desktop';
import { parts as mobile } from '@/components/pages/cybersecurity-ai-security/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="cybersecurity-ai-security" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
