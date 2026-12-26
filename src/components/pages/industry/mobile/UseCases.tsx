/* What we can build for you, phone and tablet: a player. The screen on top plays the sample of the use case picked in the
   list below; "See how it works" opens the whole use case in a drawer. The samples live in the drawer, the script copies them up. */
import { Up } from '@/components/shared/Up';
import { caseAnchor } from '@/content/industries';
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import type { IndustryGraphics } from '@/components/graphics/industries/types';
import LinkedText from '@/components/shared/LinkedText';
import { Drawer } from '@/components/shared/AboutDock';
import SampleScreen from '../SampleScreen';
import { Head, linkHref, MoreLink, Sep, Tick } from '../parts';

const s = shared.useCases;
const t = shared.phone;

export default function UseCases({ c }: { c: IndustryContent['useCases'] }) {
  return (
    <section className="sec st-core" id="use-cases">
      <Sep />
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={c.heading} intro={c.intro} />
        <div className="pl" id="pl">
          <div className="pl-t" role="tablist" aria-label={s.tabs}>
            {c.teams.map((x, g) => <button key={x.team} type="button" role="tab" id={`plt${g}`} aria-controls={`plq${g}`} aria-selected={g === 0} tabIndex={g === 0 ? 0 : -1}>{x.team}</button>)}
          </div>
          <div className="pl-c">
            <div className="pl-m">
              <div className="pl-s"><div className="pl-v" aria-hidden="true" /></div>
              <div className="pl-x">
                <h3 />
                <p />
              </div>
              <div className="pl-a">
                <button type="button" className="pl-o" aria-haspopup="dialog"><span>{t.open}</span> <Up /></button>
                <button type="button" className="pl-p" aria-label={t.pause} data-play={t.play} data-pause={t.pause}><i /></button>
              </div>
            </div>
            <div className="pl-r">
              {c.teams.map((x, g) => (
                <div key={x.team} className={g === 0 ? 'pl-q on' : 'pl-q'} id={`plq${g}`} role="tabpanel" aria-labelledby={`plt${g}`}>
                  <ol>{x.items.map((u, i) => <li key={u.name}><button type="button" data-use={caseAnchor(u.name)}><small>0{i + 1}</small><span>{u.name}</span><i aria-hidden="true" /></button></li>)}</ol>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Every use case in full. One is shown at a time. */
export function CaseDrawer({ c, drawings }: { c: IndustryContent['useCases']; drawings: IndustryGraphics['drawings'] }) {
  const step = (cls: string, label: string) => <button type="button" className={cls}><small>{label}</small><span /></button>;
  return (
    <Drawer id="cs" title="" foot={<>{step('cs-p', t.previous)}{step('cs-n', t.next)}</>}>
      {c.teams.flatMap((x) => x.items).map((u) => (
        <article key={u.name} className="cs" id={caseAnchor(u.name)} data-name={u.name} hidden>
          <h3>{u.headline}</h3>
          <p className="im-l">{t.today}</p>
          <p>{u.today}</p>
          <div className="cs-w">
            <p className="cs-b">{s.build} {u.build}</p>
            <ul>{u.steps.map((y) => <li key={y}><Tick /><span>{y}</span></li>)}</ul>
          </div>
          <div className="cs-s"><SampleScreen sample={u.sample} drawings={drawings} /></div>
          {u.fact && <p className="cs-f"><b>{u.fact.label}.</b> <LinkedText className="hc-in src" text={u.fact.text} /></p>}
          {u.more && <p className="cs-f"><MoreLink to={linkHref(u.more)}>{u.more.label}</MoreLink></p>}
        </article>
      ))}
    </Drawer>
  );
}
