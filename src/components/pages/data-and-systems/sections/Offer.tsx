/* data-and-systems · What we do. */
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import StudioTabs, { Base, Steps } from '@/components/shared/StudioTabs';
import { offer as c } from '@/content/pages/data-and-systems';
import { href } from '@/lib/href';

const p = c.pictures;
const pictures = [
  <Base key="b" {...p.platform} />,
  <Steps key="n" pick={1} {...p.number} />,
  <Steps key="l" pick={2} {...p.log} />,
];

export default function Offer({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="offer" core {...c.head}>
      <StudioTabs tabs={c.tabs.map((t, i) => ({ ...t, href: '/contact', picture: pictures[i] }))} />
      <p className="stb-n">
        <span><b>{c.neutral}</b> {c.neutralText}</span>
        <a className="stb-l" href={href('build-ai-first-software')}><span>{c.build}</span> <b aria-hidden="true">→</b></a>
        <a className="stb-l" href={href('modernise-existing-systems')}><span>{c.modernise}</span> <b aria-hidden="true">→</b></a>
      </p>
    </StudioSection>
  );
}
