import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/how-we-work';
import { plan } from '@/components/pages/how-we-work/plan';
import { parts as desktop } from '@/components/pages/how-we-work/Desktop';
import { parts as mobile } from '@/components/pages/how-we-work/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="how-we-work" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
