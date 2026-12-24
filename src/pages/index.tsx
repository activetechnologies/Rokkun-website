import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/homepage';
import { homeChapters } from '@/content/site/fold';
import { plan } from '@/components/pages/homepage/plan';
import { parts as single } from '@/components/pages/homepage/Single';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="home" meta={content.meta} plan={plan} single={single} chapters={homeChapters} />;
}
