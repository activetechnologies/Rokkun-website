/* The Guides page. Each group opens with one large guide; the others stand in one joined grid, two and then three in a row. Every guide shows an answer it gives, as a drawing
   (CoverArt.tsx). At 980px and below each guide is a row that opens (ds/st-rows.js moves it, js/pages/guides/03-cover.js opens it). */
import { overview as c } from '@/content/guides';
import { href } from '@/lib/href';
import CoverArt from './CoverArt';
import Enquiry from './Enquiry';

type Item = { slug: string; title: string; text: string; has: string; answer?: { value: string; text: string } };

function Guide({ x, open }: { x: Item; open: boolean }) {
  const to = href(`guide-${x.slug}`), id = `g-${x.slug}`;
  return (
    <li className={open ? 'gl-i gl-lead' : 'gl-i'}>
      <h3><a href={to}>{x.title}</a><button type="button" aria-expanded={open} aria-controls={id}><span>{x.title}</span><i aria-hidden="true" /></button></h3>
      <div className="gl-p" id={id}>
        <p className="gl-t">{x.text}</p>
        {x.answer && <p className="gl-a"><b>{x.answer.value}</b><span>{x.answer.text}</span></p>}
        <CoverArt slug={x.slug} />
        <p className="gl-f"><a href={to} aria-label={`${c.read}: ${x.title}`}><span>{c.read}</span> <b aria-hidden="true">→</b></a><small>{x.has}</small></p>
      </div>
    </li>
  );
}

export default function Overview() {
  return (
    <main id="main">
      <section className="gd-hero gl-hero" id="top">
        <div className="st-drift" />
        <div className="ab-w"><p className="eb">{c.hero.eyebrow}</p><h1>{c.hero.title}</h1><p className="rk-lead st-lead">{c.hero.lead}</p></div>
      </section>
      {c.groups.map((g, i) => (
        <section className="sec" id={g.id} key={g.id}>
          {i > 0 && <div className="sep" />}
          <div className="ab-w">
            <div className="gd-h st-head"><p className="eb">{g.eyebrow}</p><h2 className="h2">{g.title}</h2><p className="st-lead">{g.lead}</p></div>
            <ul className="gl-list">{g.items.map((x, k) => <Guide key={x.slug} x={x} open={k === 0} />)}</ul>
          </div>
        </section>
      ))}
      <Enquiry c={c.enquiry} guide={c.hero.eyebrow} need="" service />
    </main>
  );
}
