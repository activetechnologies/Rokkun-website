/* data-and-systems · what ready means: five conditions, each with the evidence the client keeps. They tick themselves off once, when seen. */
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import { ready as c } from '@/content/pages/data-and-systems';

export default function Ready({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="ready" {...c.head}>
      <ol className="rdy">
        {c.conditions.map(([name, text, evidence]) => (
          <li key={name} className="on">
            <i aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></i>
            <h3>{name}</h3>
            <p>{text}</p>
            <p className="rdy-e"><small>{c.evidence}</small>{evidence}</p>
          </li>
        ))}
      </ol>
      <p className="rdy-s"><b><span data-ready="">{c.conditions.length}</span> {c.confirmed}</b> <span className="rdy-t">{c.then}</span></p>
    </StudioSection>
  );
}
