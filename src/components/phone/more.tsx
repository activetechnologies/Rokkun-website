/**
 * More parts for pages designed for phones, on top of kit.tsx: sections that several pages share (docs/STYLE.md, "Pages designed for phones").
 * Pure markup. Styles: assets/ds/st-phone-more.css. Behaviour: st-phone.js, through the parts of the kit.
 */
import type { ReactNode } from 'react';
import { storiesFor } from '@/components/shared/caseStories';
import Shot from '@/components/pages/case-studies/Shot';
import { Cross, Deck, Go, Head, Section, Swap, Swipe, Tick } from './kit';

/** Case studies as cards to swipe: the product, the result, what we engineered. The projects come from case-picks.ts. */
export function Cases({ page, eyebrow, title, lead, id = 'proof' }: { page: string; eyebrow: string; title: string; lead: ReactNode; id?: string }) {
  return (
    <Section id={id}>
      <Head eyebrow={eyebrow} title={title} lead={lead} />
      <Swipe label={eyebrow} items={storiesFor(page).map((x) => (
        <article key={x.title} className="pm-cs">
          <div className="pm-shot" aria-hidden="true"><Shot id={x.shot!} /></div>
          <p className="pm-res"><b>{x.result!.value}</b><span>{x.result!.label}</span></p>
          <p className="pk-lb">{x.name} · {x.status}</p>
          <h3>{x.title}</h3>
          <p>{x.text}</p>
          {x.did!.rows.map((r) => <div className="pm-did" key={r.name}><p className="pk-lb">{x.did!.label}</p><p><b>{r.name}.</b> {r.how}</p></div>)}
          <Go to={x.more!.href}>{x.more!.label}</Go>
        </article>
      ))} />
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
