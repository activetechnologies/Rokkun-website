/* The Guides page: banner, then three filters and the guides, one per row: words and button left, a piece of the guide right (Peek.tsx). js/pages/guides/03-cover.js filters them
   and shows six at a time; without it every guide stands in the page. */
import { guides, overview as c, type GuideCard } from '@/content/guides';
import Arrow from '@/components/pages/contact/single/Arrow';
import { href } from '@/lib/href';
import Enquiry from './Enquiry';
import Peek from './Peek';

const l = c.list;

/** The tool inside a guide, read from its blocks. The first guide has a page of its own, with a calculator. */
const tools = (slug: string) => (guides[slug] ? c.tools.filter((t) => guides[slug]!.blocks.some((b) => b.type === t.id)).map((t) => t.id).join(' ') : 'calc');

function Pick({ id, name, all, options }: { id: string; name: string; all: string; options: { id: string; name: string }[] }) {
  return (
    <div className="gl-pick" data-pick={id}>
      <button type="button" className="gl-pick-b" aria-expanded="false" aria-haspopup="true" aria-controls={`gl-${id}`}><small>{name}</small><b data-all={all}>{all}</b><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" /></svg></button>
      <ul id={`gl-${id}`} hidden>{[{ id: '', name: all }, ...options].map((o) => <li key={o.id}><button type="button" data-v={o.id} aria-pressed={!o.id}><b>{o.name}</b><small /></button></li>)}</ul>
    </div>
  );
}

function Guide({ x }: { x: GuideCard }) {
  const to = href(`guide-${x.slug}`);
  return (
    <li className="gl-i" data-topic={x.topic} data-tool={tools(x.slug)} data-country={x.country}>
      <div>
        <p className="gl-m">{x.has}</p>
        <h3><a href={to}>{x.title}</a></h3>
        <p className="gl-t">{x.text}</p>
        <a className="btn" href={to} aria-label={`${l.read}: ${x.title}`}><span className="btn-lb">{l.read}</span><Arrow /></a>
      </div>
      <a className="gl-pic" href={to} tabIndex={-1} aria-hidden="true"><Peek slug={x.slug} id={x.peek} /></a>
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
      <section className="sec gl-all" id="all">
        <div className="ab-w">
          <div className="gd-h st-head"><p className="eb">{l.eyebrow}</p><h2 className="h2">{l.title}</h2><p className="st-lead">{l.lead}</p></div>
          <div className="gl-fil" role="group" aria-label={l.filter}>
            <Pick id="topic" name={l.topic} all={l.allTopics} options={c.topics} />
            <Pick id="tool" name={l.tool} all={l.allTools} options={c.tools} />
            <Pick id="country" name={l.country} all={l.allCountries} options={c.countries} />
          </div>
          <div className="gl-now"><p role="status" data-many={l.shown} data-one={l.one}>{l.shown.replace('{n}', String(c.items.length))}</p><button type="button" hidden><span>{l.clear}</span></button></div>
          <ul className="gl-list">{c.items.map((x) => <Guide key={x.slug} x={x} />)}</ul>
          <nav className="gl-pages" aria-label={l.pages} data-previous={l.previous} data-next={l.next} data-page={l.page} data-page-of={l.pageOf} data-range={l.range} data-range-one={l.rangeOne} hidden />
        </div>
      </section>
      <Enquiry c={c.enquiry} guide={c.hero.eyebrow} need="" service />
    </main>
  );
}
