import PageShell from '@/components/site/PageShell';
import { content } from '@/content/pages/product-engineering';
import { plan } from '@/components/pages/product-engineering/plan';
import { parts as desktop } from '@/components/pages/product-engineering/Desktop';
import { parts as mobile } from '@/components/pages/product-engineering/Mobile';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="product-engineering" meta={content.meta} plan={plan} desktop={desktop} mobile={mobile} />;
}
