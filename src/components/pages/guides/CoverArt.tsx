/* The Guides page: one small drawing per guide, which shows an answer the guide gives. The numbers come from the guide's own content where it holds them as data;
   the rest repeats what the guide says (src/content/guides/<slug>.ts), so change both together. Words: `art` in src/content/guides/index.ts. Look: css/pages/guides/studio-cover.css. */
import { art as w, guides, overview } from '@/content/guides';
import type { Bars } from '@/content/guides/types';
import { content as cost } from '@/content/pages/guide-digital-twin-cost';

const bars = (slug: string) => (guides[slug]?.blocks.find((b) => b.type === 'bars') as Bars | undefined) ?? cost.price;
const times = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Price ranges, drawn to scale. The one the guide'"'"'s `answer` names is strong blue. */
function Prices({ slug }: { slug: string }) {
  const answer = overview.groups.flatMap((g) => g.items).find((x) => x.slug === slug && 'answer' in x)?.answer?.value;
  const { rows, max } = bars(slug);
  return <div className="gv gv-prices">{rows.map((r) => <div key={r.name} className={r.price === answer ? 'on' : undefined}><p><b>{r.name}</b><span>{r.price}</span></p><i><u style={{ marginLeft: `${(r.from / max) * 100}%`, width: `${((r.to - r.from) / max) * 100}%` }} /></i></div>)}</div>;
}

/** Model, shadow, twin: which way data flows by itself. A dashed line is work by hand. */
function Types() {
  const t = w.types;
  return <div className="gv gv-types"><p><span /><span>{t.from}</span><span>{t.to}</span></p>{t.rows.map((r) => <div key={r.name}><b>{r.name}</b><i className={r.out ? 'on' : undefined} /><i className={r.back ? 'on back' : 'back'} /></div>)}</div>;
}

/** How often a reading is needed: a few marks for a stop, a solid band for a bearing. */
function Signals() {
  return <div className="gv gv-signals">{w.signals.map((r, i) => <div key={r.name} data-r={i}><b>{r.name}</b><i /><span>{r.answer}</span></div>)}</div>;
}

/** Half of the project paid by the grant. */
function Grant() {
  const t = w.grant;
  return <div className="gv gv-grant"><p>{t.label}</p><div><i><b>{t.value}</b><span>{t.grant}</span></i><i><b>{t.value}</b><span>{t.you}</span></i></div></div>;
}

/** Wear rises, the warning comes, and there is time before the machine stops. */
function Warning() {
  const t = w.warning;
  return <div className="gv gv-warning"><p>{t.label}</p><div><em>{t.time}</em><svg viewBox="0 0 300 120" preserveAspectRatio="none"><path className="f" d="M0 108C80 106 130 100 165 84S250 34 300 6V120H0Z" /><path className="l" d="M0 108C80 106 130 100 165 84S250 34 300 6" /></svg></div><p><span>{t.warn}</span><span>{t.stop}</span></p></div>;
}

/** Three shares as columns. */
function Shares() {
  const { rows } = bars('ai-in-manufacturing');
  return <div className="gv gv-shares"><p>{w.shares}</p>{rows.map((r) => <div key={r.name}><b>{r.price}</b><i style={{ height: `${r.to * 1.7}px` }} /><span>{r.name}</span></div>)}</div>;
}

/** A hundred trials; the pale ones are dropped. */
function Trials() {
  const row = bars('ai-pilots-to-production').rows[0]!;
  return <div className="gv gv-trials"><p><b>{row.price}</b><span>{w.trials}</span></p><div>{times(100).map((i) => <i key={i} className={i < 100 - row.to ? 'on' : undefined} />)}</div></div>;
}

/** 95% right at each step: what is left after one to ten steps. */
function Steps() {
  const t = w.steps;
  return <div className="gv gv-steps"><p><b>{t.value}</b><span>{t.text}</span></p><div>{times(10).map((i) => <i key={i} style={{ height: `${0.95 ** (i + 1) * 100}%` }} />)}</div><p><span>{t.first}</span><span>{t.last}</span></p></div>;
}

/** Three steps of a project, each as high as its lowest price. */
function Stairs() {
  const { rows } = bars('ai-consulting-australia');
  return <div className="gv gv-stairs">{rows.map((r) => <div key={r.name}><b>{w.from}<br />{r.price.split(' to ')[0]}</b><i style={{ height: `${r.from * 2}px` }} /><span>{r.name}</span></div>)}</div>;
}

/** One fact changes: replace one sheet, or train on all of them again. */
function Sheets() {
  return <div className="gv gv-sheets"><p>{w.sheets.label}</p><div>{w.sheets.sides.map((s, k) => <div key={s.name}><b>{s.name}</b><div>{times(12).map((i) => <i key={i} className={k === 1 || i === 6 ? 'on' : undefined} />)}</div><span>{s.text}</span></div>)}</div></div>;
}

/** How long each role stays with the customer. */
function Roles() {
  const t = w.roles;
  return <div className="gv gv-roles">{t.rows.map((r) => <div key={r.name}><p><b>{r.name}</b></p><i><u style={{ width: `${r.until}%` }} /></i></div>)}<p>{t.marks.map((m) => <span key={m}>{m}</span>)}</p></div>;
}

const ART: Record<string, () => React.JSX.Element> = {
  'digital-twin-cost': () => <Prices slug="digital-twin-cost" />,
  'digital-twin-in-manufacturing': Types,
  'digital-twin-existing-plc-data': Signals,
  'digital-twin-uk-manufacturers': Grant,
  'predictive-maintenance-in-manufacturing': Warning,
  'ai-in-manufacturing': Shares,
  'ai-implementation-cost-india': () => <Prices slug="ai-implementation-cost-india" />,
  'ai-pilots-to-production': Trials,
  'ai-agents-for-business': Steps,
  'ai-consulting-australia': Stairs,
  'rag-vs-fine-tuning': Sheets,
  'forward-deployed-engineer': Roles,
};

export default function CoverArt({ slug }: { slug: string }) {
  const Art = ART[slug];
  return Art ? <div className="gl-art" aria-hidden="true"><Art /></div> : null;
}
