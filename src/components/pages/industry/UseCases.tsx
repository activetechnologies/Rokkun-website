/* What we can build for you: the kinds of use case beside the use cases of the chosen kind. Each one opens in full in the shared
   pop-up, which is a drawer on phones and tablets. There the kinds are one row of names and the use cases are cards to swipe. The same markup on every screen; behaviour: assets/js/pages/industries/use-cases.js, look: studio-use-cases.css. */
import { Up } from '@/components/shared/Up';
import LinkedText from '@/components/shared/LinkedText';
import { Drawer } from '@/components/shared/AboutDock';
import type { IndustryGraphics } from '@/components/graphics/industries/types';
import { caseAnchor } from '@/content/industries';
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import SampleScreen from './SampleScreen';
import { Arrow, BtnArrow, Head, linkHref, MoreLink, Sep, Tick } from './parts';

const s = shared.useCases;
type Words = IndustryContent['useCases'];

/** Five use cases leave one place open in the grid: it asks for the reader's own idea. */
const open = (n: number) => n === 5;

export default function UseCases({ c, ask }: { c: Words; ask: string }) {
  return (
    <section className="sec st-core" id="use-cases">
      <Sep />
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={c.heading} intro={s.intro} />
        <div className="ug">
          <div className="ug-t" role="tablist" aria-label={s.tabs}>
            {c.groups.map((x, g) => (
              <button key={x.name} type="button" role="tab" id={`ugt${g}`} aria-controls={`ugp${g}`} aria-selected={g === 0} tabIndex={g === 0 ? 0 : -1}>
                <b>{x.name}</b><small>{x.items.length}</small><span>{x.text}</span>
              </button>
            ))}
          </div>
          <div className="ug-g">
            {c.groups.map((x, g) => (
              <div key={x.name} className={g === 0 ? 'ug-p on' : 'ug-p'} id={`ugp${g}`} role="tabpanel" aria-labelledby={`ugt${g}`} data-n={x.items.length + Number(open(x.items.length))}>
                {x.items.map((u) => (
                  <button key={u.name} type="button" className="ug-c" data-use={caseAnchor(u.name)} aria-haspopup="dialog">
                    <span className="ug-v" aria-hidden="true" />
                    <span className="ug-w"><b>{u.name}</b><span>{u.headline}</span><span className="ug-m">{s.build} {u.build}</span></span>
                    <Up />
                    <span className="lk ug-o"><span>{s.open}</span> <Arrow /></span>
                  </button>
                ))}
                {open(x.items.length) && <a className="ug-c ug-a" href={ask}><span className="ug-w"><b>{s.own.title}</b><span>{s.own.text}</span></span><span className="lk"><span>{s.own.link}</span> <Arrow /></span></a>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Every use case in full. One is shown at a time. */
export function CasePop({ c, drawings, ask }: { c: Words; drawings: IndustryGraphics['drawings']; ask: string }) {
  const step = (cls: string, label: string, d: string) => <button type="button" className={cls}><small>{label}</small><span /><svg viewBox="0 0 16 16" aria-hidden="true"><path d={d} /></svg></button>;
  return (
    <Drawer id="cs" title="" foot={<><span className="cs-t" aria-hidden="true"><small /><b /></span>{step('cs-p', s.previous, 'M10 3L5 8l5 5')}{step('cs-n', s.next, 'M6 3l5 5-5 5')}<a className="btn cs-a" href={ask}><span className="btn-lb">{s.ask}</span><BtnArrow /></a></>}>
      {c.groups.flatMap((x) => x.items).map((u) => (
        <article key={u.name} className="cs" id={caseAnchor(u.name)} data-name={u.name} hidden>
          <h3>{u.headline}</h3>
          <div className="cs-s"><SampleScreen sample={u.sample} drawings={drawings} /></div>
          <div className="cs-w">
            <p className="cs-l">{s.today}</p>
            <p>{u.today}</p>
            <p className="cs-l">{s.withAi}</p>
            <p className="cs-b">{s.build} {u.build}</p>
            <ul>{u.steps.map((y) => <li key={y}><Tick /><span>{y}</span></li>)}</ul>
            <p className="cs-l">{s.get}</p>
            <p>{s.offer}{c.price && ` ${c.price}`}</p>
            {u.fact && <p className="cs-f"><b>{u.fact.label}.</b> <LinkedText className="hc-in src" text={u.fact.text} /></p>}
            {u.more && <p className="cs-f"><MoreLink to={linkHref(u.more)}>{u.more.label}</MoreLink></p>}
          </div>
        </article>
      ))}
    </Drawer>
  );
}
