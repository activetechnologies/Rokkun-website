/**
 * Sections the For tech startups pages share on phones and upright tablets (docs/STYLE.md, "The For tech startups pages on phones").
 * Pure markup on the parts of kit.tsx. Styles: the end of assets/ds/st-phone.css. The sample screens are drawn by ds/st-bento.js.
 */
import type { ReactNode } from 'react';
import boxes from '@/generated/build-boxes.json';
import type { StartupOfferContent, StartupSample, ToolArea } from '@/content/types';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';
import { phoneWords as w } from '@/content/site/phone';
import { href } from '@/lib/href';
import { Deck, Drawers, Go, Head, Offer, Section, Sheet, Sheets, Swap, Tick, Ticks, Up } from './kit';

/** Four situations: the reader picks the one they know, and it leads to where the work starts. */
export function Situations({ eyebrow, title, lead, items, start, end }: {
  eyebrow: string; title: string; lead: string; start: string; end: string;
  items: readonly (readonly [name: string, text: string, link: string, to: string])[];
}) {
  return (
    <Section id="problem">
      <Head eyebrow={eyebrow} title={title} lead={lead} />
      <Deck look="rows" className="ps-st" next={false} label={eyebrow} items={items.map(([name, text, link, to]) => ({
        name, tab: name,
        body: <><p className="in">{text}</p><div className="pk-out in"><p className="pk-lb">{start}</p><Go to={to}>{link}</Go></div></>,
      }))} />
      <p className="pk-ink">{end}</p>
    </Section>
  );
}

/** A small sample screen in its finished state. */
function Sample({ s }: { s: StartupSample }) {
  return (
    <figure className={`ph-sm flat ps-sa ${s.kind}`} role="img" aria-label={s.label}>
      <p className="pk-cap"><b>{s.name}</b><span>{s.to}</span></p>
      <ul>
        {s.kind === 'progress' && s.rows.map((r, i) => <li key={r.name}><span>{r.name}</span><b>{r.value}%</b><i><i className="pk-gr" style={{ '--i': i * 2, width: `${r.value}%` }} /></i></li>)}
        {s.kind === 'change' && s.rows.map((r) => <li key={r.name}><span>{r.name}</span><s>{r.before}</s><b>{r.after}</b></li>)}
        {s.kind === 'sorted' && s.rows.map((r) => <li key={r.name} className={r.tone}><span>{r.step && <small>{r.step}</small>}{r.name}</span><b>{r.tag}</b></li>)}
      </ul>
      {s.foot && <p className="ps-f">{s.foot}</p>}
    </figure>
  );
}

/** What we do: three sheets on the sky, each with its sample, then one line and the ways on. */
export function StartupOffer({ offer, ask }: { offer: StartupOfferContent; ask: string }) {
  return (
    <Section id="offer" tone="sky">
      <Head eyebrow={offer.eyebrow} title={offer.title} lead={offer.lead} />
      <Sheets items={offer.tabs.map((t) => ({
        name: t.name, picture: <Sample s={t.sample} />,
        body: (
          <Offer title={t.title} text={t.text} link={ask}>
            <Drawers items={[{ q: offer.pointsLabel, hint: `${offer.youGet}: ${t.youGet.join(' · ')}`, a: <><Ticks items={t.points} /><Chips label={offer.youGet} names={t.youGet} /><Chips label={offer.builtWith} names={t.builtWith} /></> }]} />
          </Offer>
        ),
      }))} />
      <p className="pk-tx"><b>{offer.note.strong}</b> {offer.note.text}</p>
      <ul className="ps-wy">{offer.links.map((l) => <li key={l.to}><span>{l.lead}</span> <Go to={l.to.startsWith('#') ? l.to : href(l.to)}>{l.name}</Go></li>)}</ul>
    </Section>
  );
}

export const Chips = ({ label, names }: { label: string; names: readonly string[] }) => (
  <div className="pk-ch ps-ch"><p className="pk-lb">{label}</p><ul>{names.map((n) => <li key={n}>{n}</li>)}</ul></div>
);

type Box = [key: string, name: string, text: string, points: string[], when: string, tools: string, link: [string, string] | null];
/** What we build: one live sample screen at a time; what is inside stands in a drawer. */
export function Build({ page, id, eyebrow, title, lead }: { page: keyof typeof boxes; id: string; eyebrow: string; title: string; lead: ReactNode }) {
  const b = boxes[page] as unknown as { ai: string; ask: [string, string]; items: Box[]; short: Record<string, string> };
  return (
    <Section id={id}>
      <Head eyebrow={eyebrow} title={title} lead={lead} />
      <Deck look="scroll" className="ps-bd" label={w.whatWeBuild} items={b.items.map(([key, name, text, points, when, tools, link]) => ({
        name, tab: name,
        body: (
          <>
            <div className="ps-v" data-sample={key} aria-hidden="true" />
            <h3 className="in">{b.short[key]}</h3>
            <p className="in">{text}</p>
            <div className="ps-in"><Drawers items={[{ q: w.seeInside, title: name, a: (
              <>
                <p className="pk-lb ps-dl">{w.whatWeBuild}</p>
                <Ticks items={points} />
                <div className="ps-wn"><p className="pk-lb">{b.ai}</p><p>{when}</p></div>
                <Chips label={w.oftenBuiltWith} names={tools.split(' · ')} />
                <Go to={(link ?? b.ask)[0]}>{(link ?? b.ask)[1]}</Go>
              </>
            ) }]} /></div>
          </>
        ),
      }))} />
    </Section>
  );
}

/** Technologies: an index of the areas; each opens its tools in a drawer. */
export function Stack({ id = 'tech', eyebrow, title, lead, areas }: { id?: string; eyebrow: string; title: string; lead: string; areas: readonly ToolArea[] }) {
  return (
    <Section id={id} tone="pale">
      <Head eyebrow={eyebrow} title={title} lead={lead} />
      <ul className="ps-tx">
        {areas.map((a, i) => (
          <li key={a.name}>
            <button type="button" data-drawer="" aria-haspopup="dialog"><small>{String(i + 1).padStart(2, '0')}</small><span>{a.name}</span><Up /></button>
            <Sheet title={a.name}>
              <p className="ps-tl">{a.text}</p>
              {a.open.length > 0 && <Chips label={w.openSource} names={a.open} />}
              {a.paid.length > 0 && <Chips label={w.commercial} names={a.paid} />}
            </Sheet>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** How we work: one step at a time. Above the words, what AI speeds up and what our engineer decides change with the step. */
export function How({ of }: { of: HowWeWorkProps }) {
  const lanes = of.steps[0].rows ?? [];
  return (
    <Section id={of.id}>
      <Head eyebrow={of.eyebrow} title={of.title} lead={of.intro} />
      <Deck look="nums" className="ps-hw" label={of.eyebrow}
        top={<ul className="ps-ln">{lanes.map((l, k) => <li key={l.label}><small>{l.label}</small><b><Swap of={of.steps.map((s) => s.rows?.[k].text)} /></b></li>)}</ul>}
        items={of.steps.map((s, i) => ({
          name: s.title, tab: String(i + 1).padStart(2, '0'),
          body: (
            <>
              {s.tag && <p className="ps-tg in">{s.tag}</p>}
              <h3 className="in">{s.title}</h3>
              <p className="in">{s.text}</p>
              {s.link && <Go to={s.link.href}>{s.link.label}</Go>}
              <div className="pk-out ps-ow in"><Tick /><p><small>{of.ownLabel}</small>{s.own}</p></div>
            </>
          ),
        }))} />
      {of.note && <p className="pk-tx">{of.note}</p>}
    </Section>
  );
}

/** Two sides of one job, side by side: what AI or the client does, and what our engineer does. */
export const Lanes = ({ items }: { items: readonly (readonly [label: string, text: ReactNode])[] }) => (
  <ul className="ps-ln ps-lb in">{items.map(([label, text]) => <li key={label}><small>{label}</small><b>{text}</b></li>)}</ul>
);

/** A remark that counts, on a tinted ground. */
export const Note = ({ label, children }: { label: string; children: ReactNode }) => <div className="ps-wn"><p className="pk-lb">{label}</p><p>{children}</p></div>;

/** Numbered steps or roles as a plain list. */
export const Steps = ({ items }: { items: readonly (readonly [name: string, text: string])[] }) => (
  <ol className="ps-sp">{items.map(([name, text], i) => <li key={name}><small>{String(i + 1).padStart(2, '0')}</small><div><b>{name}</b><p>{text}</p></div></li>)}</ol>
);

/** A partner's own logo with a link to them, and what they do in a drawer. */
export const Partner = ({ label, href: to, name, logo, children }: { label: string; href: string; name: string; logo: ReactNode; children: ReactNode }) => (
  <div className="ps-pt"><p><span>{label}</span><a href={to} target="_blank" rel="noopener" aria-label={name}>{logo}</a></p>{children}</div>
);
