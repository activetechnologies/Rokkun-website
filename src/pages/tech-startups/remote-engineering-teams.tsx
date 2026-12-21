import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/remote-teams';
import { plan } from '@/components/pages/remote-teams/plan';
import { parts as desktop } from '@/components/pages/remote-teams/Desktop';
import { parts as mobile } from '@/components/pages/remote-teams/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="remote-teams" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
