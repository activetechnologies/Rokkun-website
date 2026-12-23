/* What we can build for you: a tab per team, its use cases as a list beside the open one. Behaviour: assets/js/pages/industries/industry.js. */
import type { CSSProperties } from 'react';
import { caseAnchor } from '@/content/industries';
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import type { IndustryGraphics } from '@/components/graphics/industries/types';
import SampleScreen from './SampleScreen';
import LinkedText from '@/components/shared/LinkedText';
import { Head, linkHref, MoreLink, Sep, Tick } from './parts';

export default function UseCases({ c, drawings }: { c: IndustryContent['useCases']; drawings: IndustryGraphics['drawings'] }) {
  const s = shared.useCases;
  return (
    <section className="sec sky" id="use-cases">
      <Sep />
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={c.heading} intro={s.intro} />
        <div className="ucx">
          <div className="uc-t rk-jt" role="tablist" aria-label={s.tabs}>
            {c.teams.map((t, g) => <button key={t.team} type="button" role="tab" id={`uct${g}`} aria-controls={`ucg${g}`} aria-selected={g === 0} tabIndex={g === 0 ? 0 : -1}><span>{t.team}</span></button>)}
          </div>
          <div className="uc-gs">
            {c.teams.map((t, g) => (
              <div key={t.team} className={g === 0 ? 'uc-g on' : 'uc-g'} id={`ucg${g}`} role="tabpanel" aria-labelledby={`uct${g}`} style={{ '--n': t.items.length } as CSSProperties}>
                {t.items.map((u, i) => (
                  <div key={u.name} className={i === 0 ? 'uc-i on' : 'uc-i'} id={caseAnchor(u.name)}>
                    <button type="button" className="uc-b" aria-expanded={i === 0} aria-controls={`ucp${g}${i}`}><small>0{i + 1}</small><span>{u.name}</span><i aria-hidden="true" /></button>
                    <div className="uc-p" id={`ucp${g}${i}`}>
                      <div className="uc-v"><h3>{u.headline}</h3><p>{u.today}</p></div>
                      <div className="uc-w"><p className="uc-l">{s.build} {u.build}</p><ul>{u.steps.map((x) => <li key={x}><Tick /><span>{x}</span></li>)}</ul></div>
                      <div className="uc-s"><SampleScreen sample={u.sample} drawings={drawings} /></div>
                      {u.fact && <p className="uc-c"><b>{u.fact.label}.</b> <LinkedText className="hc-in src" text={u.fact.text} /></p>}
                      {u.more && <p className="uc-c"><MoreLink to={linkHref(u.more)}>{u.more.label}</MoreLink></p>}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
