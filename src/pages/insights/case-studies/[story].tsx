/* One page per case study of src/content/pages/case-stories.ts. A new entry in that list gets its page here by itself. */
import type { GetStaticPaths, GetStaticProps } from 'next';
import PageShell from '@/components/site/PageShell';
import Story from '@/components/pages/case-studies/Story';
import { plan } from '@/components/pages/case-studies/plan';
import { stories, storyRoute } from '@/content/pages/case-stories';

/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */
export const config = { unstable_runtimeJS: false };

export const getStaticPaths: GetStaticPaths = () => ({ paths: stories.map((s) => ({ params: { story: s.slug } })), fallback: false });
export const getStaticProps: GetStaticProps<{ slug: string }> = ({ params }) => ({ props: { slug: params!.story as string } });

export default function Page({ slug }: { slug: string }) {
  const s = stories.find((x) => x.slug === slug)!, Body = () => <Story s={s} />;
  const name = `${s.line1} ${s.line2}`.replace(/\.$/, '');
  return <PageShell routeId={storyRoute(s.id)} meta={{ title: `${name} | Rokkun case study`, description: s.lead }} plan={plan} single={[Body]} />;
}
