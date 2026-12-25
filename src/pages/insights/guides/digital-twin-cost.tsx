import PageShell from '@/components/site/PageShell';
import { chapters, content } from '@/content/pages/guide-digital-twin-cost';
import { plan } from '@/components/pages/guides/plan';
import DigitalTwinCost from '@/components/pages/guides/DigitalTwinCost';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="guide-digital-twin-cost" meta={content.meta} plan={plan} single={[DigitalTwinCost]} chapters={chapters} />;
}
