/* For founders, phone and tablet: five things founders tell us, as a pile of cards. Swipe one away and the next comes up.
   Movement: assets/js/pages/industries/industry-m.js. */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { founderArt } from '@/components/graphics/industries/founders';
import { Head, linkHref, MoreLink, Sep } from '../parts';

const Chevron = ({ d }: { d: string }) => <svg viewBox="0 0 16 16" aria-hidden="true"><path d={d} /></svg>;

export default function Founders({ c }: { c: NonNullable<IndustryContent['founders']> }) {
  const s = shared.founders;
  return (
    <section className="sec grey" id="founders">
      <Sep />
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={c.heading} intro={c.intro} />
        <div className="fk" id="fk" role="group" aria-labelledby="fkT">
          <div className="fk-t">
            <h3 id="fkT">{s.ask}</h3>
            <div className="fk-c">
              <button type="button" className="fk-p" aria-label={shared.phone.previous}><Chevron d="M10 3L5 8l5 5" /></button>
              <p aria-live="polite"><b>1</b> {s.of} {c.needs.length}</p>
              <button type="button" className="fk-x" aria-label={shared.phone.next}><Chevron d="M6 3l5 5-5 5" /></button>
            </div>
          </div>
          <ol>
            {c.needs.map((n) => (
              <li key={n.need}>
                <svg viewBox="0 0 280 140" aria-hidden="true">{founderArt[n.kind]}</svg>
                <h4>{`“${n.need}”`}</h4>
                <p>{n.answer}</p>
                <MoreLink to={linkHref(n.link)}>{n.link.label}</MoreLink>
              </li>
            ))}
          </ol>
        </div>
        <p className="fk-f">{c.proof} {s.yours}</p>
      </div>
    </section>
  );
}
