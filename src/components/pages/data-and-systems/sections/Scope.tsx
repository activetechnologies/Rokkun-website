/* data-and-systems · how we scope it: what the second use case takes over from the first. */
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import { scope as c } from '@/content/pages/data-and-systems';

export default function Scope({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="scope" {...c.head}>
      <div className="scp">
        {c.cases.map((u) => (
          <div key={u.name}>
            <p className="scp-h"><small>{u.label}</small><b>{u.name}</b><span>{u.sum}</span></p>
            <ul>{u.parts.map(([part, how]) => <li key={part} className={how === c.fresh ? 'new' : undefined}><span>{part}</span><small>{how}</small></li>)}</ul>
          </div>
        ))}
      </div>
      <p className="scp-n">{c.note}</p>
    </StudioSection>
  );
}
