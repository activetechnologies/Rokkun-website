/**
 * More parts for pages designed for phones, on top of kit.tsx: sections that several pages share (docs/STYLE.md, "Pages designed for phones").
 * Pure markup. Styles: assets/ds/st-phone-more.css. Behaviour: st-phone.js, through the parts of the kit.
 */
import type { ReactNode } from 'react';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';
import { storiesFor } from '@/components/shared/caseStories';
import { Shot } from '@/components/pages/case-studies/Shot';
import { fold } from '@/content/site/fold';
import { href } from '@/lib/href';
import { Cross, Deck, Drawers, Go, Head, Rows, Section, Swap, Swipe, Tick } from './kit';

/** How we work: the steps down the left, the chosen one beside them, what the client owns at its foot. Takes the page's own `howWeWork` words. */
export function Steps(p: HowWeWorkProps) {
  return (
    <Section id={p.id}>
      <Head eyebrow={p.eyebrow} title={p.title} lead={p.intro} />
      <Deck look="side" className="pm-how" label={p.eyebrow} items={p.steps.map((s, i) => ({
        name: s.title,
        tab: <><small>{String(i + 1).padStart(2, '0')}</small>{s.title}</>,
        body: (
          <>
            {s.tag && <p className="pm-tag in">{s.tag}</p>}
            <p className="in">{s.text}</p>
            {s.rows?.map((r) => <div className="pm-kv in" key={r.label}><p className="pk-lb">{r.label}</p><p>{r.text}</p></div>)}
            {s.link && <p className="in"><Go to={s.link.href}>{s.link.label}</Go></p>}
            <div className="pm-own in"><p className="pk-lb">{p.ownLabel}</p><p>{s.own}</p></div>
          </>
        ),
      }))} />
      {p.note && <p className="pk-tx">{p.note}</p>}
    </Section>
  );
}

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
          {x.did.rows.map((r) => <div className="pm-did" key={r.name}><p className="pk-lb">{x.did.label}</p><p><b>{r.name}.</b> {r.how}</p></div>)}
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

/** Questions leaders ask: the fit, the first five questions, and the rest in a drawer. */
export function Questions({ eyebrow, title, lead, fit, items, ask }: {
  eyebrow: string; title: string; lead: string; ask: string;
  fit: readonly (readonly [string, readonly ReactNode[]])[]; items: readonly { q: string; a: ReactNode }[];
}) {
  const first = items.slice(0, items.length > 6 ? 5 : items.length);
  const rest = items.slice(first.length);
  return (
    <Section id="faq">
      <Head eyebrow={eyebrow} title={title} lead={lead} />
      <Deck className="fit" look="seg" label={fit[0][0]} next={false} items={fit.map(([name, list], i) => ({
        name, tab: name, body: <ul className="pk-ul">{list.map((x, k) => <li className="in" key={k}>{i ? <Cross /> : <Tick />}<span>{x}</span></li>)}</ul>,
      }))} />
      <Rows numbers items={first} />
      {rest.length > 0 && <Drawers className="pm-more" items={[{ q: fold.moreQuestions.replace('{n}', String(rest.length)), a: <Rows items={rest} /> }]} />}
      <Go to={href('contact')} className="up">{ask}</Go>
    </Section>
  );
}
