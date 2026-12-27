import PageShell from '@/components/site/PageShell';
import Overview from '@/components/pages/guides/Overview';
import { enquiryOf } from '@/components/pages/guides/Enquiry';
import { plan } from '@/components/pages/guides/plan';
import { overview } from '@/content/guides';
import { aboutPhone } from '@/content/site/about-phone';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="guides" meta={overview.meta} plan={plan} single={[Overview]} dock={{ href: '#enquiry', label: aboutPhone.getInTouch }} touch enquiry={enquiryOf(overview.enquiry, overview.hero.eyebrow, '', true)} />;
}
