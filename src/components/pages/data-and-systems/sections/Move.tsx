/* data-and-systems · where this page sits in Rokkun MOVE. */
import MoveSteps from '@/components/shared/MoveSteps';
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import { move as c } from '@/content/pages/data-and-systems';
import { href } from '@/lib/href';

const PAGES = [href('ai-strategy'), '#run', href('put-ai-to-work'), href('run-and-scale')];

export default function Move({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="move" {...c.head}>
      <MoveSteps here={1} steps={c.steps.map((s, i) => ({ ...s, href: PAGES[i] }))} />
    </StudioSection>
  );
}
