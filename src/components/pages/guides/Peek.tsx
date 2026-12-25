/* The picture beside a guide on the Guides page: the start of one block of that guide, drawn from its own content, so that it never goes out of date. Read, not used: hidden from screen readers.
   Look: css/pages/guides/studio-cover.css. */
import { calcWords, type Bars, type Calc, type Check, type Flow, type Stats, type Table } from '@/content/guides/types';
import { currencies } from '@/content/guides/currencies';
import { guides } from '@/content/guides';
import { content as cost } from '@/content/pages/guide-digital-twin-cost';

function find(slug: string, id: string) {
  const b = guides[slug]?.blocks.find((x) => x.id === id);
  if (b) return b;
  if (slug === 'digital-twin-cost' && id === 'price') return { ...cost.price, type: 'bars' } as unknown as Bars;
  throw new Error(`Guides page: ${slug} has no block "${id}" to show`);
}

export default function Peek({ slug, id }: { slug: string; id: string }) {
  const b = find(slug, id) as Bars | Calc | Check | Table | Stats | Flow;
  return (
    <div className={`gp gp-${b.type}`}>
      <p className="gp-k">{b.eyebrow}</p>
      {b.type === 'bars' && b.rows.slice(0, 3).map((r) => <div key={r.name}><b>{r.name}</b><strong>{r.price}</strong><i><u style={{ marginLeft: `${(r.from / b.max) * 100}%`, width: `${((r.to - r.from) / b.max) * 100}%` }} /></i></div>)}
      {b.type === 'calc' && <>{b.fields.slice(0, 3).map((f) => <div key={f.id}><b>{f.label.replace('{cur}', currencies[b.currency].sign)}</b><span>{f.value.toLocaleString(b.currency === 'INR' ? 'en-IN' : 'en-GB')}</span></div>)}<p className="gp-o"><span>{calcWords.label}</span><strong>{b.example.big}</strong></p></>}
      {b.type === 'check' && b.items.slice(0, 5).map((x, i) => <div key={x.text} className={i < 3 ? 'on' : undefined}><b>{x.text}</b></div>)}
      {b.type === 'table' && b.rows.slice(0, 4).map((r) => <div key={r.cells[0]}><b>{r.cells[0]}</b><span>{r.cells[1]}</span></div>)}
      {b.type === 'stats' && b.items.slice(0, 3).map((x) => <div key={x.value}><strong>{x.value}</strong><span>{x.text}</span></div>)}
      {b.type === 'flow' && b.items.slice(0, 4).map((x) => <div key={x.name}><b>{x.name}</b><span>{x.text}</span></div>)}
    </div>
  );
}
