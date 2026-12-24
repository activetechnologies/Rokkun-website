/* ai-strategy: where this page sits in Rokkun MOVE, for desktop, tablet and phone. Words live in src/content/pages/ai-strategy.ts. */
import { movePath as c } from '@/content/pages/ai-strategy';
import MoveSteps from '@/components/shared/MoveSteps';
import { href } from '@/lib/href';

const PAGES = ['', href('data-and-systems'), href('put-ai-to-work'), href('run-and-scale')];

export default function MovePath({ first }: { first: string }) {
  return <MoveSteps here={0} steps={c.steps.map((s, i) => ({ ...s, href: i ? PAGES[i] : first }))} />;
}
