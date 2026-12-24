/**
 * The phone layout of the MOVE pages (640px and below), designed for phones on 24 Dec 2026: docs/STYLE.md, "The MOVE pages on phones".
 * Pure markup. Styles: assets/ds/st-phone.css. Behaviour: assets/ds/st-phone.js. Words come from the page or src/content/site/phone.ts.
 */
import type { ReactNode } from 'react';
import { phoneWords as w } from '@/content/site/phone';
import { href } from '@/lib/href';

export const Tick = () => <i className="pk-tk" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></i>;
export const Cross = () => <i className="pk-tk no" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M3.4 3.4l5.2 5.2M8.6 3.4l-5.2 5.2" /></svg></i>;

export function Go({ to, children, className = '', step }: { to: string; children: ReactNode; className?: string; /** opens this item of the deck it points to */ step?: number }) {
  return <a className={`pk-go ${className}`} href={to} data-step-to={step}><span>{children}</span> <b aria-hidden="true">{to.startsWith('#') ? '↓' : '→'}</b></a>;
}

export function Button({ children }: { children: ReactNode }) {
  return (
    <a className="btn" href={href('contact')}>
      <span className="btn-lb">{children}</span>
      <i aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>
    </a>
  );
}

export function Section({ id, tone, children }: { id: string; tone?: 'sky' | 'pale'; children: ReactNode }) {
  return <section className={`pk${tone ? ` pk-${tone}` : ''}`} id={id}><div className="pk-w">{children}</div></section>;
}

/** Small title, headline and lead line. */
export function Head({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: ReactNode }) {
  return (
    <div className="pk-hd">
      <p className="eb">{eyebrow}</p>
      <h2>{title}</h2>
      {lead && <p className="st-lead">{lead}</p>}
    </div>
  );
}

/* the letters of the homepage's MOVE panels */
const LETTERS = [
  ['0 0 319.5 314.8', 'M0.0 308.8V6.1H96.9L156.1 273.8H163.4L222.6 6.1H319.5V308.8H269.1V43.5H261.8L202.9 308.8H116.5L57.7 43.5H50.4V308.8Z'],
  ['351.1 0 246.2 314.8', 'M474.2 314.8Q417.8 314.8 384.5 283.5Q351.1 252.1 351.1 193.3V121.5Q351.1 62.7 384.5 31.4Q417.8 0.0 474.2 0.0Q530.6 0.0 564.0 31.4Q597.3 62.7 597.3 121.5V193.3Q597.3 252.1 564.0 283.5Q530.6 314.8 474.2 314.8ZM474.2 268.3Q508.0 268.3 526.7 248.5Q545.4 228.7 545.4 194.9V119.9Q545.4 86.1 526.7 66.3Q508.0 46.5 474.2 46.5Q440.8 46.5 421.9 66.3Q403.0 86.1 403.0 119.9V194.9Q403.0 228.7 421.9 248.5Q440.8 268.3 474.2 268.3Z'],
  ['608.8 0 250.3 314.8', 'M689.3 308.8 608.8 6.1H662.4L731.0 275.6H736.9L805.5 6.1H859.1L778.6 308.8Z'],
  ['885.0 0 195.0 314.8', 'M885.0 308.8V6.1H1077.6V53.3H936.9V132.7H1065.4V179.9H936.9V261.6H1080.0V308.8Z'],
] as const;

/** The banner: the stage's own letter, large, and the four stages as a row of links along the foot. */
export function Hero({ stage, eyebrow, step, title, lead, button }: { stage: 0 | 1 | 2 | 3; eyebrow: string; step?: string; title: string; lead: string; button: string }) {
  const [box, path] = LETTERS[stage];
  return (
    <section className="pk-hero" id="top">
      <div className="st-drift" aria-hidden="true" />
      <div className="pk-big" aria-hidden="true"><svg viewBox={box}><path d={path} /></svg></div>
      <div className="pk-hx">
        <p className="eb">{eyebrow}{step && <span>{step}</span>}</p>
        <h1>{title}</h1>
        <p className="st-lead">{lead}</p>
        <Button>{button}</Button>
      </div>
      <nav className="pk-mv" aria-label={w.move}>
        {w.stages.map((s, i) => (
          <a key={s.letter} href={href(s.route)} aria-current={i === stage ? 'page' : undefined}>
            <i data-l={s.letter} aria-hidden="true">{s.letter}</i><span>{s.name}</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

export type DeckItem = {
  /** What stands on the choice: a name, a figure, a letter. */ tab: ReactNode;
  /** Its name for the button that leads to it, and for a choice that is only a number. */ name: string;
  body: ReactNode;
};
/**
 * One card with the choices on top, one open at a time, and a button under it that names the next one. All bodies share one place, so
 * a choice never changes the height of the page. Parts with the class `in` arrive one after another.
 */
export function Deck({ label, items, look, tone = 'white', next = true, last, top, children, className = '', id }: {
  label: string; items: readonly DeckItem[];
  /** letters: MOVE. figures: large numbers. names: short words. nums: 01, 02. seg: a switch. scroll: a row of names that moves sideways. rows: a list. */
  look: 'letters' | 'figures' | 'names' | 'nums' | 'seg' | 'scroll' | 'rows';
  tone?: 'white' | 'tint' | 'bare'; next?: boolean;
  /** Replaces "Back to" at the end with a way on. */ last?: { label: string; href: string };
  /** Between the choices and the bodies: a graphic that follows the choice through `data-step`. */ top?: ReactNode;
  children?: ReactNode; className?: string; id?: string;
}) {
  return (
    <div className={`pk-dk ${look} ${tone} ${className}`} id={id} data-deck="" data-step="0" style={{ '--n': items.length }}>
      <div className="pk-ts" role="group" aria-label={label}>
        {items.map((it, i) => (
          <button type="button" className="pk-t" key={i} aria-current={i === 0}>{it.tab}{look === 'nums' && <em className="pk-vh">{it.name}</em>}</button>
        ))}
      </div>
      {top}
      <div className="pk-ps">
        {items.map((it, i) => <div className={i ? 'pk-p' : 'pk-p on'} key={i}>{it.body}</div>)}
      </div>
      {children}
      {next && (
        <button type="button" className="pk-nx" data-next={w.next} data-back={w.backTo} data-names={JSON.stringify(items.map((x) => x.name))} data-last={last && JSON.stringify(last)}>
          <span>{w.next}</span> <b>{items[1].name}</b><i aria-hidden="true">→</i>
        </button>
      )}
    </div>
  );
}

/** One place in a graphic that says something else at every step of its deck. */
export const Swap = ({ of, className = '' }: { of: readonly ReactNode[]; className?: string }) => (
  <span className={`pk-sw ${className}`}>{of.map((x, i) => <span key={i}>{x}</span>)}</span>
);

/** Sheets on top of each other: the chosen one opens in place and the others slide aside. */
export function Sheets({ items }: { items: readonly { name: string; body: ReactNode; picture?: ReactNode }[] }) {
  return (
    <div className="pk-sh" data-sheets="">
      {items.map((s, i) => (
        <div className={i ? 'pk-s' : 'pk-s on'} key={s.name}>
          <h3 className="pk-sn"><button type="button" id={`offer-${i + 1}`} aria-expanded={i === 0}>{s.name}<i aria-hidden="true" /></button></h3>
          <div className="pk-sb">
            <div className="pk-sc">{s.body}</div>
            {s.picture && <div className="pk-sv">{s.picture}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

/** The usual words of a sheet. */
export function Offer({ title, text, label, points, children, chips, link }: {
  title: string; text: string; label?: string; points?: readonly string[]; children?: ReactNode; chips?: readonly (readonly [string, readonly string[]])[]; link: string;
}) {
  return (
    <>
      <h4>{title}</h4>
      <p>{text}</p>
      {label && points && <p className="pk-lb">{label}</p>}
      {points && <Ticks items={points} />}
      {children}
      {chips?.map(([k, names]) => <div className="pk-ch" key={k}><p className="pk-lb">{k}</p><ul>{names.map((n) => <li key={n}>{n}</li>)}</ul></div>)}
      <Go to={href('contact')}>{link}</Go>
    </>
  );
}

export const Ticks = ({ items, className = '' }: { items: readonly ReactNode[]; className?: string }) => (
  <ul className={`pk-ul ${className}`}>{items.map((x, i) => <li key={i}><Tick /><span>{x}</span></li>)}</ul>
);

/** Rows that open where they stand; what is below glides along. */
export function Rows({ items, numbers = false }: { items: readonly { q: string; a: ReactNode }[]; numbers?: boolean }) {
  return (
    <div className={`pk-rs${numbers ? ' num' : ''}`} data-rows="">
      {items.map(({ q, a }, i) => (
        <div className="pk-r" key={q}>
          <h3><button type="button" aria-expanded="false">{numbers && <small>{String(i + 1).padStart(2, '0')}</small>}<span>{q}</span><i aria-hidden="true" /></button></h3>
          <div className="pk-ra" hidden>{a}</div>
        </div>
      ))}
    </div>
  );
}

export const Paragraph = ({ text, link }: { text: ReactNode; link?: readonly [string, string] }) => <><p>{text}</p>{link && <Go to={link[1]}>{link[0]}</Go>}</>;

/** Why Rokkun: the reasons with a marker that follows the scroll, then the record in figures. `c` is the page's own "rokkun" words. */
type WhyWords = Readonly<Record<'whyRokkun' | 's19' | 'yrs' | 'softwareAndDataEngineering' | 's100' | 'engineers40InAI' | 's37' | 'mo' | 'averageEngagement' | 's92' | 's10' | 'ratedByOurClients' | 'iSO900127001' | 'certifiedForQualityAnd', string>>;
export function Why({ c, title, lead, reasons, end, children }: { c: WhyWords; title: string; lead: string; reasons: readonly (readonly [string, string])[]; end: readonly [string, string]; children?: ReactNode }) {
  const facts = [[c.s19, c.yrs, c.softwareAndDataEngineering], [c.s100, '+', c.engineers40InAI], [c.s37, c.mo, c.averageEngagement], [c.s92, c.s10, c.ratedByOurClients]];
  return (
    <Section id="rokkun" tone="pale">
      <Head eyebrow={c.whyRokkun} title={title} lead={lead} />
      <ul className="pk-wy">{reasons.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ul>
      <ul className="pk-fx">
        {facts.map(([n, unit, text]) => <li key={text}><b><span data-n="">{n}</span><small>{unit}</small></b><em>{text}</em></li>)}
        <li className="wide"><b>{c.iSO900127001}</b><em>{c.certifiedForQualityAnd}</em></li>
      </ul>
      <p className="pk-en"><span>{end[0]}</span><b>{end[1]}</b></p>
      {children}
    </Section>
  );
}

type FaqWords = Readonly<Record<'questionsLeadersAsk' | 'straightAnswersToWhat' | 'stillHaveAQuestion', string>>;
export function Faq({ c, title, fit, items }: { c: FaqWords; title: string; fit: readonly (readonly [string, readonly ReactNode[], ReactNode?])[]; items: readonly { q: string; a: ReactNode }[] }) {
  return (
    <Section id="faq">
      <Head eyebrow={c.questionsLeadersAsk} title={title} lead={c.straightAnswersToWhat} />
      <Deck className="fit" look="seg" label={fit[0][0]} next={false} items={fit.map(([name, list, more], i) => ({ tab: name, name, body: <><ul className="pk-ul">{list.map((x, k) => <li className="in" key={k}>{i ? <Cross /> : <Tick />}<span>{x}</span></li>)}</ul>{more}</> }))} />
      <Rows numbers items={items} />
      <Go to={href('contact')} className="up">{c.stillHaveAQuestion}</Go>
    </Section>
  );
}

/** The next step: the card over the data mosaic, and the way to the next stage as its foot. */
export function NextStep({ eyebrow, title, lead, button, note, next }: { eyebrow: string; title: string; lead: string; button: string; note: string; next: { label: string; stage: 0 | 1 | 2 | 3 } }) {
  const s = w.stages[next.stage];
  return (
    <section className="pk-nxt" id="contact">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <div className="nx-c">
        <div className="pk-nc">
          <p className="eb">{eyebrow}</p>
          <h2>{title}</h2>
          <p className="st-lead">{lead}</p>
          <Button>{button}</Button>
          <p className="pk-nt">{note}</p>
        </div>
        <a className="pk-ns" href={href(s.route)}><i aria-hidden="true">{s.letter}</i><span>{next.label}</span><b aria-hidden="true">→</b></a>
      </div>
    </section>
  );
}

/** Rokkun ONICX™: which layers are built, in place, started or still to come (docs/STYLE.md; skill rokkun-onicx-stack-graphic). */
export type Plate = readonly [name: string, line: string, state: 'built' | 'before' | 'start' | 'later'];
export function Onicx({ key4, outcome, groups, rails }: { key4: readonly (readonly [Plate[2], string])[]; outcome: Plate; groups: readonly { name: string; stage: string; plates: readonly Plate[] }[]; rails: { name: string; plates: readonly Plate[] }}) {
  let n = 9;
  const plate = ([name, line, state]: Plate) => <li key={name} className={state} style={{ '--i': n-- }}><b>{name}</b><span>{line}</span></li>;
  return (
    <>
      <ul className="pk-ok">{key4.map(([state, text]) => <li key={text}><i className={state} aria-hidden="true" />{text}</li>)}</ul>
      <figure className="pk-ox pk-card">
        <ul className="pk-op">{plate(outcome)}</ul>
        {groups.map((g) => <div className="pk-og" key={g.name}><p><b>{g.name}</b><span>{g.stage}</span></p><ul className="pk-op">{g.plates.map(plate)}</ul></div>)}
        <div className="pk-og"><p><b>{rails.name}</b></p><ul className="pk-op rail">{rails.plates.map(plate)}</ul></div>
        <i className="pk-rq" aria-hidden="true" />
        <figcaption>{w.onicxNote}</figcaption>
      </figure>
    </>
  );
}
