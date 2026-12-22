import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/contact';
import { plan } from '@/components/pages/contact/plan';
import { parts as single } from '@/components/pages/contact/Single';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="contact" meta={content.meta} plan={plan} single={single} />;
}
