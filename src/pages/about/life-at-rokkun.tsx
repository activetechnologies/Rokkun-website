import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/life-at-rokkun';
import { plan } from '@/components/pages/life-at-rokkun/plan';
import { parts as desktop } from '@/components/pages/life-at-rokkun/Desktop';
import { parts as mobile } from '@/components/pages/life-at-rokkun/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="life-at-rokkun" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
