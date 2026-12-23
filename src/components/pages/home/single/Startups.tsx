/* home · single · section "startups". Words live in src/content/pages/home.ts. */
import { Fragment } from 'react';
import { content, startupTabs } from '@/content/pages/home';
import { asset } from '@/lib/assets';
import { href } from '@/lib/href';
import LineLink from './LineLink';
import { ProductSample, RolloutSample, TeamSample } from './StartupSamples';

const c = content.sections.startups;
const samples = [ProductSample, TeamSample, RolloutSample];
const cover = [
  ['ai-engineering', c.aIEngineering],
  ['product-engineering', c.productAndSoftware],
  ['data-engineering', c.data],
  ['devops-cloud-engineering', c.devOpsAndCloud],
  ['qa-engineering', c.qA],
  ['cybersecurity-ai-security', c.security],
];

export default function Startups() {
  return (
    <section id="startups" className="es" aria-labelledby="stp-h">
      <div className="es-sx">
        <div>
          <p className="es-k">{c.forTechStartups}</p>
          <h2 id="stp-h">{c.headline}</h2>
        </div>
        <p className="es-lead">{c.lead}</p>
      </div>
      <div className="es-tb">
        {startupTabs.map((t, i) => {
          const Sample = samples[i];
          const on = i === 0 ? ' on' : '';
          return (
            <Fragment key={t.name}>
              <h3 className={`es-tq${on}`}>
                <button type="button" id={`stp-t${i}`} aria-expanded={i === 0} aria-controls={`stp-p${i}`}>
                  <span><b>{t.name}</b></span><i className="es-pm" aria-hidden="true" />
                </button>
              </h3>
              <div className={`es-tp${on}`} id={`stp-p${i}`} role="region" aria-labelledby={`stp-t${i}`}>
                <div className="es-tc">
                  <h4>{t.title}</h4>
                  <p>{t.text}</p>
                  <ul>
                    {t.points.map((point) => (
                      <li key={point}>
                        <svg className="es-ck" viewBox="-3.6 -3.6 19.2 19.2" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a className="es-lk" href={href(t.route)}><span>{t.link}</span><b aria-hidden="true">{'→'}</b></a>
                </div>
                <div className="es-sn go" role="group" aria-label={`${c.sample}: ${t.name}`}>
                  <Sample />
                  <p className="es-smp">{c.sample}<button type="button" className="es-hold" data-play={c.play} data-pause={c.pause} hidden>{c.pause}</button></p>
                </div>
              </div>
            </Fragment>
          );
        })}
      </div>
      <nav className="es-tl" aria-label={c.ourEngineersCover}>
        <p>{c.ourEngineersCover}</p>
        {cover.map(([route, name]) => <LineLink key={route} href={href(route)}>{name}</LineLink>)}
      </nav>
      <script src={asset('js/pages/home/enterprise-startups.js')} />
    </section>
  );
}
