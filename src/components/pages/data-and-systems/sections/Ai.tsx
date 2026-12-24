/* data-and-systems · built for AI: a platform for reports beside one for AI, line by line. */
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import { builtForAi as c } from '@/content/pages/data-and-systems';

export default function Ai({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="ai" {...c.head}>
      <div className="cmpt" role="table" aria-label={c.label}>
        <div role="row">
          <span role="columnheader" />
          <span role="columnheader">{c.reports}</span>
          <span role="columnheader">{c.ai}</span>
        </div>
        {c.rows.map(([name, reports, ai]) => (
          <div role="row" key={name}>
            <b role="rowheader">{name}</b>
            <span role="cell" data-l={c.reports}>{reports}</span>
            <span role="cell" data-l={c.ai}>{ai}</span>
          </div>
        ))}
      </div>
    </StudioSection>
  );
}
