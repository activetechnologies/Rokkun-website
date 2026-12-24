/* data-and-systems · the readiness gap: five signs to tick, and what they add up to. Behaviour: assets/js/pages/data-and-systems/studio.js. */
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import { signs as c } from '@/content/pages/data-and-systems';

export default function Signs({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="signs" {...c.head}>
      <div className="sgn" data-sum={JSON.stringify(c.sums)}>
        <div role="group" aria-label={c.label}>
          {c.signs.map((s) => (
            <button type="button" role="checkbox" aria-checked="false" key={s}>
              <i aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></i>
              <span>{s}</span>
            </button>
          ))}
        </div>
        <div className="sgn-p">
          <small>{c.label}</small>
          <p className="sgn-s" aria-live="polite">{c.sums[0]}</p>
          <p className="sgn-b" aria-hidden="true">{c.signs.map((s) => <i key={s} />)}</p>
          <div className="sgn-f">
            <b>{c.figure}</b>
            <p>{c.figureText} <a className="st-in" href={c.sourceUrl}>{c.source}</a></p>
          </div>
        </div>
      </div>
    </StudioSection>
  );
}
