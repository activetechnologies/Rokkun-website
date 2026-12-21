import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/home';
import { plan } from '@/components/pages/home/plan';
import { parts as single } from '@/components/pages/home/Single';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="home" meta={content.meta} plan={plan} single={single} />;
}
