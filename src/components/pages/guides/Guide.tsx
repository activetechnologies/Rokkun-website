/* A guide or an overview service page: draws the blocks of its content file in their order, then questions, sources and the enquiry form.
   Shapes: src/content/guides/types.ts. The digital twin cost guide has a page of its own (DigitalTwinCost.tsx) and shares these sections. */
import type { ReactNode } from 'react';
import Questions from '@/components/shared/Faq';
import Arrow from '@/components/pages/contact/single/Arrow';
import type { Ask as AskBlock, Bars as BarsBlock, Block, Flow, GuideContent, Links, Stats, Table } from '@/content/guides/types';
import type { Question } from '@/content/types';
import { byline, writtenBy, type Author } from '@/content/guides/authors';
import { href } from '@/lib/href';
import Check from './Check';
import Enquiry from './Enquiry';
import Payback from './Payback';
import { Head, Src, Words } from './parts';

interface Heading { eyebrow: string; title: string; lead?: string; leadSource?: number }

function Sec({ c, sep, children }: { c: Heading & { id: string }; sep?: boolean; children: ReactNode }) {
  return <section className="sec" id={c.id}>{sep && <div className="sep" />}<div className="ab-w"><Head c={c} />{children}</div></section>;
}

export function Hero({ c, author }: { c: GuideContent['hero']; author?: Author }) {
  return (
    <section className="gd-hero" id="top">
      <div className="st-drift" />
      <div className="ab-w">
        <p className="eb">{c.eyebrow}</p>
        <h1>{c.title}</h1>
        <p className="rk-lead st-lead">{c.lead}{c.leadSource && <Src n={c.leadSource} />}</p>
        <a href="#enquiry" className="btn"><span className="btn-lb">{c.button}</span><Arrow /></a>
        <ul>{author && <li>{byline(author)}</li>}{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
    </section>
  );
}

export function Bars({ c, sep }: { c: Omit<BarsBlock, 'type' | 'chapter'>; sep?: boolean }) {
  const at = (n: number) => `${(n / c.max) * 100}%`;
  return (
    <Sec c={c} sep={sep}>
      <ul className="gd-sizes">
        {c.rows.map((r) => (
          <li key={r.name} className="st-cell">
            <div><h3>{r.name}</h3><p>{r.text}</p></div>
            <div className="gd-rng">
              <p><b>{r.price}</b>{r.source && <Src n={r.source} />}{r.time && <span>{r.time}</span>}</p>
              <div className="gd-bar" aria-hidden="true"><i style={{ left: at(r.from), width: at(r.to - r.from) }} /></div>
            </div>
          </li>
        ))}
        <li className="gd-axis" aria-hidden="true"><div>{c.ticks.map((t) => <span key={t} style={{ left: at(t) }}>{t}</span>)}<small>{c.unit}</small></div></li>
      </ul>
      {c.notes && <div className="gd-two">{c.notes.map((n) => <div key={n.title}><h3>{n.title}</h3><p><Words t={n.text} />{n.source && <Src n={n.source} />}</p></div>)}</div>}
    </Sec>
  );
}

function Rows({ c, sep }: { c: Table; sep?: boolean }) {
  const kind = c.even ? 'gd-even' : `gd-c${c.head.length}`;
  return (
    <Sec c={c} sep={sep}>
      <table className={`gd-t ${kind}`}>
        <thead><tr>{c.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {c.rows.map(({ cells: [name, ...rest], sources }) => (
            <tr key={name}>
              <th scope="row" data-h={c.even ? c.head[0] : undefined}><div>{name}</div></th>
              {rest.map((t, i) => (
                <td key={c.head[i + 1]} data-h={c.head[i + 1]}>
                  <div>
                    {c.strong === i + 1 ? <strong>{t}</strong> : t}
                    {i === rest.length - 1 && sources?.map((n) => <Src key={n} n={n} />)}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {c.note && <p className="gd-note"><Words t={c.note} />{c.noteSource && <Src n={c.noteSource} />}</p>}
    </Sec>
  );
}

function Steps({ c, sep }: { c: Flow; sep?: boolean }) {
  return (
    <Sec c={c} sep={sep}>
      <ol className="gd-flow" data-n={c.items.length}>{c.items.map((x) => <li key={x.name}><h3>{x.name}</h3><p>{x.text}</p>{x.time && <p className="gd-n">{x.time}</p>}</li>)}</ol>
      {c.note && <p className="gd-note"><Words t={c.note} /></p>}
    </Sec>
  );
}

export function Ask({ c, sep }: { c: Omit<AskBlock, 'type' | 'chapter'>; sep?: boolean }) {
  return <Sec c={c} sep={sep}><ol className="gd-ask">{c.items.map((x) => <li key={x.q} className="st-cell"><h3>{x.q}</h3><p>{x.why}</p></li>)}</ol></Sec>;
}

function Figures({ c, sep }: { c: Stats; sep?: boolean }) {
  return <Sec c={c} sep={sep}><dl className="gd-stats">{c.items.map((x) => <div key={x.value}><dt>{x.value}</dt><dd>{x.text}</dd></div>)}</dl></Sec>;
}

function Next({ c, sep }: { c: Links; sep?: boolean }) {
  return (
    <Sec c={c} sep={sep}>
      <ul className="gd-links">{c.items.map((x) => <li key={x.to}><a className="st-cell" href={href(...(x.to.split('#') as [string, string?]))}><h3>{x.name}</h3><p>{x.text}</p><b aria-hidden="true">→</b></a></li>)}</ul>
    </Sec>
  );
}

export const Faq = ({ c, items }: { c: Heading; items: readonly Question[] }) => <Questions eyebrow={c.eyebrow} title={c.title} items={items} />;

/** Photo, role and experience of the author, at the end of the sources. */
function By({ a }: { a: Author }) {
  return (
    <div className="gd-by">
      <img src={`/images/pages/our-story/people/${a.photo}.jpg`} alt={a.name} width="640" height="800" loading="lazy" decoding="async" />
      <div><p className="gd-n">{writtenBy}</p><h3>{a.name}</h3><p>{a.role}</p></div>
      <p>{a.about}</p>
    </div>
  );
}

export function Sources({ c, author }: { c: NonNullable<GuideContent['sources']>; author?: Author }) {
  return (
    <section className="sec gd-sources" id="sources">
      <div className="sep" />
      <div className="ab-w">
        <Head c={c} />
        <ol>{c.items.map((x, i) => <li key={x.what} id={`source-${i + 1}`}><b>{x.by}</b><p>{x.what}</p></li>)}</ol>
        {author && <By a={author} />}
      </div>
    </section>
  );
}

function Draw({ c, sep }: { c: Block; sep: boolean }) {
  switch (c.type) {
    case 'bars': return <Bars c={c} sep={sep} />;
    case 'table': return <Rows c={c} sep={sep} />;
    case 'flow': return <Steps c={c} sep={sep} />;
    case 'ask': return <Ask c={c} sep={sep} />;
    case 'stats': return <Figures c={c} sep={sep} />;
    case 'links': return <Next c={c} sep={sep} />;
    case 'calc': return <Payback c={c} />;
    case 'check': return <Check c={c} />;
  }
}

/** Tools stand on a tinted section of their own, so no line is drawn before or after them. */
const tool = (b?: Block) => b?.type === 'calc' || b?.type === 'check';

export default function Guide({ c, author, service }: { c: GuideContent; author?: Author; /** A service page, which the enquiry email should not call a guide. */ service?: boolean }) {
  return (
    <main id="main">
      <Hero c={c.hero} author={author} />
      {c.blocks.map((b, i) => <Draw key={b.id} c={b} sep={i > 0 && !tool(c.blocks[i - 1])} />)}
      <Faq c={c.faq} items={c.faq.items} />
      {c.sources && <Sources c={c.sources} author={author} />}
      <Enquiry c={c.enquiry} guide={c.hero.title} need={c.need} service={service} />
    </main>
  );
}

/** The list of sections that the phone bar opens. */
export const chaptersOf = (c: GuideContent) => [
  ...c.blocks.filter((b) => b.type !== 'links').map((b) => ({ id: b.id, label: b.chapter })),
  { id: 'faq', label: 'Common questions' },
];
