import PageShell from '@/components/site/PageShell';
import Guide, { chaptersOf } from '@/components/pages/guides/Guide';
import { enquiryOf } from '@/components/pages/guides/Enquiry';
import { plan } from '@/components/pages/guides/plan';
import { guide as c } from '@/content/guides/ai-transformation-company-india';
import { aboutPhone } from '@/content/site/about-phone';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <PageShell routeId="ai-transformation-india" meta={c.meta} plan={plan} single={[() => <Guide c={c} service />]} chapters={chaptersOf(c)} dock={{ href: '#enquiry', label: aboutPhone.getInTouch }} enquiry={enquiryOf(c.enquiry, c.hero.title, c.need, true)} />;
}
