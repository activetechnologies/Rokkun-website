/* data-and-systems · Rokkun ONICX: the three layers built in this stage, under the ones that come later. */
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import { onicx as c } from '@/content/pages/data-and-systems';

export default function Onicx({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="onicx" {...c.head}>
      <div className="onx">
        {c.bands.map((b) => (
          <div key={b.when} className={b.kind}>
            <p>{b.when}</p>
            <ul>{b.layers.map(([name, text]) => <li key={name}><b>{name}</b>{text && <span>{text}</span>}</li>)}</ul>
          </div>
        ))}
      </div>
    </StudioSection>
  );
}
