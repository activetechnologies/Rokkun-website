/* One page per guide of src/content/guides/index.ts. The digital twin cost guide has its own file next to this one. */
import type { GetStaticPaths, GetStaticProps } from 'next';
import PageShell from '@/components/site/PageShell';
import Guide, { chaptersOf } from '@/components/pages/guides/Guide';
import { enquiryOf } from '@/components/pages/guides/Enquiry';
import { plan } from '@/components/pages/guides/plan';
import { guides } from '@/content/guides';
import { authorOf } from '@/content/guides/authors';
import { aboutPhone } from '@/content/site/about-phone';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export const getStaticPaths: GetStaticPaths = () => ({ paths: Object.keys(guides).map((guide) => ({ params: { guide } })), fallback: false });
export const getStaticProps: GetStaticProps<{ slug: string }> = ({ params }) => ({ props: { slug: params!.guide as string } });

export default function Page({ slug }: { slug: string }) {
  const c = guides[slug]!;
  return <PageShell routeId={`guide-${slug}`} meta={c.meta} plan={plan} single={[() => <Guide c={c} author={authorOf[`guide-${slug}`]} />]} chapters={chaptersOf(c)} dock={{ href: '#enquiry', label: aboutPhone.getInTouch }} enquiry={enquiryOf(c.enquiry, c.hero.title, c.need)} />;
}
