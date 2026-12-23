import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/our-story';
import { plan } from '@/components/pages/our-story/plan';
import { parts as desktop } from '@/components/pages/our-story/Desktop';
import { parts as mobile } from '@/components/pages/our-story/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="our-story" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
