/* The Guides page: one card per guide, each with a small excerpt of what is inside (its price bars, its calculator or its check), drawn from the guide's own content. */
import { guides, overview as c } from '@/content/guides';
import type { Bars, Calc, Check } from '@/content/guides/types';
import { content as cost } from '@/content/pages/guide-digital-twin-cost';
import { href } from '@/lib/href';
import Enquiry from './Enquiry';

const block = <T extends { type: string }>(slug: string, type: T['type']) => guides[slug]?.blocks.find((b) => b.type === type) as T | undefined;

function Excerpt({ slug, kind }: { slug: string; kind: 'bars' | 'calc' | 'check' }) {
  if (kind === 'bars') {
    const { rows, max } = block<Bars>(slug, 'bars') ?? cost.price;
    return <div className="gd-x gd-x-bars">{rows.slice(0, 3).map((r) => <p key={r.name}><span>{r.price}</span><i style={{ marginLeft: `${(r.from / max) * 100}%`, width: `${((r.to - r.from) / max) * 100}%` }} /></p>)}</div>;
  }
  if (kind === 'calc') {
    const { result, example } = block<Calc>(slug, 'calc')!;
    return <div className="gd-x gd-x-calc"><span>{result.label}</span><b>{example.big}</b></div>;
  }
  return <div className="gd-x gd-x-check">{block<Check>(slug, 'check')!.items.slice(0, 3).map((x, i) => <p key={x.text} className={i < 2 ? 'on' : undefined}>{x.text}</p>)}</div>;
}

export default function Overview() {
  return (
    <main id="main">
      <section className="gd-hero" id="top">
        <div className="st-drift" />
        <div className="ab-w"><p className="eb">{c.hero.eyebrow}</p><h1>{c.hero.title}</h1><p className="rk-lead st-lead">{c.hero.lead}</p></div>
      </section>
      {c.groups.map((g, i) => (
        <section className="sec" id={g.id} key={g.id}>
          {i > 0 && <div className="sep" />}
          <div className="ab-w">
            <div className="gd-h st-head"><p className="eb">{g.eyebrow}</p><h2 className="h2">{g.title}</h2><p className="st-lead">{g.lead}</p></div>
            <ul className="gd-cards">
              {g.items.map((x) => (
                <li key={x.slug}><a href={href(`guide-${x.slug}`)}>
                  <div aria-hidden="true"><Excerpt slug={x.slug} kind={x.pic} /></div>
                  <h3>{x.title}</h3><p>{x.text}</p><p className="gd-has">{x.has} <b aria-hidden="true">→</b></p>
                </a></li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <Enquiry c={c.enquiry} guide={c.hero.eyebrow} need="" service />
    </main>
  );
}
