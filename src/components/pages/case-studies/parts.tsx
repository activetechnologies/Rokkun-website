/* Pieces the overview and the stories share: the covered client name, the name request, the facts bar, the way to the next story and the next step. */
import type { ReactNode } from 'react';
import { caseById, content, type ArtId, type CaseItem, type Sector } from '@/content/pages/case-studies';
import { offers, offersOf } from '@/content/pages/case-offers';
import { texts, textLabels } from '@/content/pages/case-texts';
import { routes } from '@/config/routes';
import { href } from '@/lib/href';
import Arrow from '@/components/pages/contact/single/Arrow';
import Shot from './Shot';

const c = content.sections;
export const offerName = (id: string) => routes.find((r) => r.id === id)!.title;

export function Go({ to, children }: { to: string; children: ReactNode }) {
  return <a className="ks-l" href={to}><span>{children}</span> <b aria-hidden="true">→</b></a>;
}

/** The client's name, covered. Pressing it opens the name request for that project. */
export function AskWho({ item }: { item: CaseItem }) {
  return (
    <button type="button" className="ks-ask" data-ask={item.id} aria-haspopup="dialog" aria-label={`${c.list.ask}. ${c.list.askLabel} ${item.title}`}>
      <span className="ks-bar" aria-hidden="true"><i /><i /></span>
      <span className="ks-ask-t">{c.list.ask}</span>
    </button>
  );
}

/** The colour a product stands on, one for each industry: the four of the White papers page (docs/CASE-STUDIES.md, "Projects"). */
const GROUND: Record<Sector, 'blue' | 'green' | 'peach' | 'aqua'> = {
  manufacturing: 'blue', recruitment: 'blue', education: 'blue', 'real-estate': 'green', retail: 'green', hospitality: 'green', other: 'green',
  fintech: 'peach', media: 'peach', energy: 'peach', healthcare: 'aqua', transport: 'aqua', sport: 'aqua',
};

/** One project across the page: its product on one side, on the other what it is, the result, what we engineered and the way to its story. */
export function Project({ x, odd, late }: { x: CaseItem; odd: boolean; late: boolean }) {
  const l = c.list;
  return (
    <article className={odd ? 'ks-c flip' : 'ks-c'} data-client={x.client} data-industry={x.sectors.join(' ')} data-offering={offersOf(x.id).join(' ')} data-late={late ? '' : undefined}>
      <a className="ks-pic" data-ground={GROUND[x.sectors[0]]} href={href(x.route!)} tabIndex={-1} aria-hidden="true"><Shot id={x.id} /></a>
      <div className="ks-b">
        <p className="ks-m">{x.industry}<span>{x.client === 'enterprise' ? l.forEnterprise : l.forStartup}</span></p>
        <h3><a href={href(x.route!)}>{x.title}</a></h3>
        <p className="ks-t">{x.text}</p>
        <div className="ks-r"><b>{x.result}</b><p>{x.resultText}</p></div>
        <div className="ks-e"><small>{l.engineered}</small><ul>{offers[x.id].slice(0, 3).map(([, name]) => <li key={name}>{name}</li>)}</ul></div>
        <Go to={href(x.route!)}>{l.read}</Go>
      </div>
    </article>
  );
}

/** Banner of a story: the words, and beside them the project's record with the client's name covered. */
export function Banner({ t, f, item }: { t: Record<'eyebrow' | 'line1' | 'line2' | 'lead' | 'button', string>; f: Record<string, string>; item: CaseItem }) {
  return (
    <section className="ks-top ks-story" id="top">
      <div className="st-drift" />
      <div className="ks-w ks-top-w">
        <div>
          <p className="eb"><a href={href('case-studies')}>{t.eyebrow}</a></p>
          <h1>{t.line1} <span>{t.line2}</span></h1>
          <p className="rk-lead st-lead">{t.lead}</p>
          <a href={href('contact')} className="btn"><span className="btn-lb">{t.button}</span><Arrow /></a>
        </div>
        <div className="ks-id">
          <p>{f.client}</p>
          <AskWho item={item} />
          <dl>{[1, 2, 3, 4, 5].filter((i) => f[`n${i}`]).map((i) => <div key={i}><dt>{f[`n${i}`]}</dt><dd>{f[`t${i}`]}</dd></div>)}<div><dt>{c.offers.row}</dt><dd><ul>{offersOf(item.id).map((r) => <li key={r}>{offerName(r)}</li>)}</ul></dd></div></dl>
        </div>
      </div>
    </section>
  );
}

export function Head({ eyebrow, title, lead, id }: { eyebrow: string; title: string; lead?: string; id?: string }) {
  return (
    <div className="rk-sh st-head">
      <p className="eb">{eyebrow}</p>
      <h2 className="h2" id={id}>{title}</h2>
      {lead && <p className="st-lead">{lead}</p>}
    </div>
  );
}

/** The project in short: what it was about and the idea behind it. The rest of the story waits in three rows that open. */
export function About({ id }: { id: ArtId }) {
  const t = texts[id];
  return (
    <section className="sec" id="project">
      <div className="ks-w">
        <Head eyebrow={textLabels.eyebrow} title={t.title} />
        <div className="ks-txt">
          <p className="ks-txt-o">{t.open}</p>
          <ul className="ks-rows">
            {t.parts.map(([n, x], i) => (
              <li key={n}>
                <h3><button type="button" aria-expanded="false" aria-controls={`ks-p${i}`}><span>{n}</span><i className="ks-rows-x" aria-hidden="true" /></button></h3>
                <div id={`ks-p${i}`}><p>{x}</p></div>
              </li>
            ))}
          </ul>
          <p className="ks-txt-i"><small>{textLabels.idea}</small>{t.idea}</p>
        </div>
      </div>
    </section>
  );
}

type TechWords = { eyebrow: string; title: string; layers: { name: string; text: string; is: string[] }[] };
/** What the product is built with, layer by layer, as chips. A tool that is not confirmed yet has a dashed line. */
export function Tech({ t }: { t: TechWords }) {
  return (
    <section className="sec" id="technologies">
      <span className="sep" aria-hidden="true" />
      <div className="ks-w">
        <Head eyebrow={t.eyebrow} title={t.title} />
        <dl className="ks-tech">
          {t.layers.map((l) => (
            <div key={l.name}>
              <dt>{l.name}<small>{l.text}</small></dt>
              <dd><ul>{l.is.map((x) => <li key={x}>{x}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** What we engineered: the kind of engineering, what it did in this project, and the offering it belongs to. */
export function Offers({ item, plain }: { item: CaseItem; plain?: boolean }) {
  const o = c.offers;
  return (
    <section className={plain ? 'sec' : 'sec st-quiet'} id="offerings">
      <div className="ks-w ks-offers">
        <Head eyebrow={o.eyebrow} title={o.title} lead={o.lead} />
        <ul>{offers[item.id].map(([r, name, how]) => <li key={name}><a href={href(r)}><b>{name}</b><span>{how}</span><small>{offerName(r)}</small><i aria-hidden="true">→</i></a></li>)}</ul>
      </div>
    </section>
  );
}

/** After the story: the name request in one line, then a light blue band with a pattern that is the door to the next story, so it never reads as part of this one. */
export function End({ t, item, next }: { t: Record<string, string>; item: CaseItem; next: ArtId }) {
  const n = caseById(next);
  return (
    <>
      <section className="sec ks-who">
        <span className="sep" aria-hidden="true" />
        <div className="ks-w">
          <div><h2>{t.ask}</h2><p>{t.askText}</p></div>
          <AskWho item={item} />
        </div>
      </section>
      <section className="sec ks-door" id="next">
        <i className="ks-door-p" aria-hidden="true" />
        <div className="ks-w">
          <div className="ks-next-h"><p className="eb">{t.next}</p><Go to={href('case-studies')}>{t.all}</Go></div>
          <div className="ks-door-b">
            <p className="ks-m">{n.industry}<span>{n.client === 'enterprise' ? c.list.forEnterprise : c.list.forStartup}</span></p>
            <h3>{n.title}</h3>
            <p className="ks-door-t">{n.text}</p>
            <a href={href(n.route!)} className="btn"><span className="btn-lb">{c.list.read}</span><Arrow /></a>
          </div>
          <div className="ks-pic" aria-hidden="true"><Shot id={n.id} /></div>
        </div>
      </section>
    </>
  );
}

export function Contact({ t }: { t: Record<string, string> }) {
  return (
    <section className="close" id="contact">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <div className="card nxc">
        <div><p className="eb">{t.eyebrow}</p><h2>{t.title}</h2></div>
        <div>
          <p className="nxc-t st-lead">{t.text}</p>
          <a href={href('contact')} className="btn"><span className="btn-lb">{t.button}</span><Arrow /></a>
        </div>
      </div>
    </section>
  );
}

/** The name request. One pop-up for the whole page; the button that opens it says which project it is about. */
export function AskPop({ items }: { items: CaseItem[] }) {
  const a = c.ask;
  return (
    <div className="rk-pop ks-pop" id="ks-pop" aria-hidden="true"
      data-cases={JSON.stringify(Object.fromEntries(items.map((i) => [i.id, [i.title, i.industry]])))}>
      <div className="rk-pop-s" />
      <div className="rk-pop-p" role="dialog" aria-modal="true" aria-labelledby="ks-pop-t">
        <div className="rk-pop-h"><span className="ks-k">{a.eyebrow}</span><button type="button" className="rk-pop-x" aria-label={a.close} /></div>
        <div className="rk-pop-b">
          <h2 id="ks-pop-t">{a.title}</h2>
          <p className="ks-pop-l">{a.text}</p>
          <p className="ks-pop-c"><small>{a.about}</small><b data-title="" /><span data-industry="" /></p>
          <form noValidate data-need={a.need} data-message={a.message} data-bad={a.bad} data-missing={a.missing} data-nomail={a.noMail} data-sending={a.sending} data-done={a.done} data-preview={a.preview} data-failed={a.failed}>
            <p><label htmlFor="ks-n">{a.name}</label><input id="ks-n" name="name" autoComplete="name" required /></p>
            <p><label htmlFor="ks-c">{a.company}</label><input id="ks-c" name="company" autoComplete="organization" /></p>
            <p className="w"><label htmlFor="ks-e">{a.email}</label><input id="ks-e" name="email" type="email" autoComplete="email" required aria-describedby="ks-s" /></p>
            <p className="w"><label htmlFor="ks-q">{a.why}</label><textarea id="ks-q" name="why" rows={3} placeholder={a.whyHint} maxLength={1500} /></p>
            <input className="ks-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="w ks-send">
              <button type="submit" className="btn"><span className="btn-lb">{a.send}</span><Arrow /></button>
              <p className="ks-note">{a.note} <a href={href('privacy')}>{a.privacy}</a></p>
            </div>
            <p className="w ks-s" id="ks-s" role="status" />
          </form>
        </div>
      </div>
    </div>
  );
}
