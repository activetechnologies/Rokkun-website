/**
 * More parts for pages designed for phones, on top of kit.tsx: sections that several pages share (docs/STYLE.md, "Pages designed for phones").
 * Pure markup. Styles: assets/ds/st-phone-more.css. Behaviour: st-phone.js, through the parts of the kit.
 */
import type { ReactNode } from 'react';
import { storiesFor } from '@/components/shared/caseStories';
import Shot from '@/components/pages/case-studies/Shot';
import { Cross, Deck, Go, Head, Section, Swap, Tick } from './kit';

/**
 * Case studies, one at a time: the industries on top, and one card that changes in place (Akshay, 25 Dec 2026: no cards that scroll sideways here).
 * The projects come from case-picks.ts.
 */
export function Cases({ page, eyebrow, title, lead, id = 'proof' }: { page: string; eyebrow: string; title: string; lead: ReactNode; id?: string }) {
  return (
    <Section id={id}>
      <Head eyebrow={eyebrow} title={title} lead={lead} />
      <Deck look="names" className="pm-cd" label={eyebrow} items={storiesFor(page).map((x) => ({
        name: x.name, tab: x.name,
        body: (
          <article className="pm-cs">
            <div className="pm-shot in" aria-hidden="true"><Shot id={x.shot!} /></div>
            <p className="pm-res in"><b>{x.result!.value}</b><span>{x.result!.label}</span></p>
            <h3 className="in">{x.title}</h3>
            <p className="in">{x.text}</p>
            {x.did!.rows.map((r) => <div className="pm-did in" key={r.name}><p className="pk-lb">{x.did!.label}</p><p><b>{r.name}.</b> {r.how}</p></div>)}
            <Go to={x.more!.href}>{x.more!.label}</Go>
          </article>
        ),
      }))} />
    </Section>
  );
}

/** Rokkun beside the alternatives: the left column follows the choice, the right one stays. */
export function Versus({ label, others, us, rows }: {
  label: string; others: readonly { tab: string; name: string }[]; us: string;
  rows: readonly { name: string; them: readonly string[]; us: string }[];
}) {
  return (
    <Deck look="seg" className="cmp pm-vs" next={false} label={label} items={others.map((o) => ({ name: o.name, tab: o.tab, body: null }))}
      top={(
        <div className="pm-vt">
          <div className="hd"><p><Swap of={others.map((o) => o.name)} /></p><p>{us}</p></div>
          {rows.map((r) => (
            <div key={r.name}>
              <h3>{r.name}</h3>
              <p><Cross /><Swap of={r.them} /></p>
              <p><Tick /><span>{r.us}</span></p>
            </div>
          ))}
        </div>
      )} />
  );
}
