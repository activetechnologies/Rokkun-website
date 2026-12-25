/* Case studies, the overview: banner, then the filters (client, industry, offering), then the projects. Filters and layout: assets/js/pages/case-studies/studio.js. */
import { cases, content, first, sectors } from '@/content/pages/case-studies';
import { offerGroups } from '@/content/pages/case-offers';
import { href } from '@/lib/href';
import Arrow from '@/components/pages/contact/single/Arrow';
import { Contact, Head, Project, offerName } from './parts';

const c = content.sections;

const named = (id: string) => ({ id, name: offerName(id) });

/** One filter: the choice on its button, the options in a panel below. The script counts the options and leaves out the ones without a project. */
function Pick({ id, name, all, groups }: { id: string; name: string; all: string; groups: { title?: string; options: { id: string; name: string }[] }[] }) {
  const option = (o: { id: string; name: string }) => <li key={o.id}><button type="button" data-v={o.id} aria-pressed={!o.id}><b>{o.name}</b><small /></button></li>;
  return (
    <div className="ks-pick" data-pick={id}>
      <button type="button" className="ks-pick-b" aria-expanded="false" aria-controls={`ks-${id}`}><small>{name}</small><b data-all={all}>{all}</b><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" /></svg></button>
      <div className="ks-pick-p" id={`ks-${id}`} hidden>
        <ul>{option({ id: '', name: all })}</ul>
        {groups.map((g) => <div key={g.title ?? id}>{g.title && <p>{g.title}</p>}<ul>{g.options.map(option)}</ul></div>)}
      </div>
    </div>
  );
}

export default function Overview() {
  const l = c.list;
  return (
    <main id="main" className="ks">
      <section className="ks-top ks-cover" id="top">
        <div className="st-drift" />
        <div className="ks-w ks-top-w">
          <p className="eb">{c.top.eyebrow}</p>
          <h1>{c.top.line1} <span>{c.top.line2}</span></h1>
          <p className="rk-lead st-lead">{c.top.lead}</p>
          <a href={href('contact')} className="btn"><span className="btn-lb">{c.top.button}</span><Arrow /></a>
        </div>
      </section>
      <section className="ks-list" id="projects">
        <div className="ks-w">
          <Head eyebrow={l.eyebrow} title={l.title} />
          <div className="ks-fil" role="group" aria-label={l.filter}>
            <Pick id="client" name={l.client} all={l.allClients} groups={[{ options: [{ id: 'enterprise', name: l.enterprises }, { id: 'startup', name: l.startupsOnly }] }]} />
            <Pick id="industry" name={l.industry} all={l.allIndustries} groups={[{ options: [...sectors] }]} />
            <Pick id="offering" name={l.offering} all={l.allOfferings} groups={[{ title: l.engineering, options: offerGroups.engineering.map(named) }, { title: l.enterprise, options: offerGroups.enterprise.map(named) }, { title: l.startups, options: offerGroups.startups.map(named) }]} />
          </div>
          <div className="ks-now"><p role="status" id="ks-count" data-many={l.shown} data-one={l.one}>{l.shown.replace('{n}', String(cases.length))}</p><button type="button" className="ks-l" id="ks-clear" hidden><span>{l.clear}</span></button></div>
        </div>
        <div className="ks-w ks-g">{cases.map((x, i) => <Project key={x.id} x={x} odd={i % 2 === 1} late={i >= first} />)}</div>
        <div className="ks-w ks-more"><button type="button" id="ks-more" hidden><span>{l.more.replace('{n}', String(cases.length - first))}</span></button></div>
      </section>
      <Contact t={c.contact} />
    </main>
  );
}
