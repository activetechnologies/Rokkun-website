/* home · single · section "capabilities", For enterprises. Words live in src/content/pages/home.ts. */
import { content, moveSteps } from '@/content/pages/home';
import { industries, industryRoute } from '@/content/site/industries';
import { asset } from '@/lib/assets';
import { href } from '@/lib/href';
import LineLink from './LineLink';

const c = content.sections.enterprises;

export default function Capabilities() {
  return (
    <section id="capabilities" className="es" aria-labelledby="ent-h">
      <link rel="stylesheet" href={asset('css/pages/home/enterprise-startups.css')} />
      <div className="es-mh">
        <p className="es-k">{c.forEnterprises}</p>
        <h2 id="ent-h"><span>{c.headline}</span> <span>{c.headlineEnd}</span></h2>
        <p className="es-lead"><b>{c.rokkunMove}</b> {c.lead}</p>
      </div>
      <div className="es-mv">
        {moveSteps.map((s, i) => (
          <div className={i === 0 ? 'es-mr on' : 'es-mr'} key={s.letter}>
            <b className="es-ml" aria-hidden="true">{s.letter}</b>
            <div className="es-mb">
              <h3>
                <button type="button" aria-expanded={i === 0} aria-controls={`ent-${i}`}>
                  <span>{s.title}</span><em>{s.means}</em><i className="es-pm" aria-hidden="true" />
                </button>
              </h3>
              <div className="es-mx" id={`ent-${i}`}>
                <p className="es-mval">{s.value}</p>
                <dl>
                  <div><dt>{c.weDo}</dt><dd>{s.weDo}</dd></div>
                  <div><dt>{c.youGet}</dt><dd>{s.youGet}</dd></div>
                  <div><dt>{c.youDecide}</dt><dd>{s.youDecide}</dd></div>
                </dl>
                <a className="es-lk" href={href(s.route)}><span>{s.link}</span><b aria-hidden="true">{'→'}</b></a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="es-mt">
        <nav aria-label={c.alsoForEnterprises}>
          <p>{c.alsoForEnterprises}</p>
          <LineLink href={href('digital-twin-physical-assets')}>{c.twinsPhysicalAssets}</LineLink>
          <LineLink href={href('digital-twin-operations')}>{c.twinsOperations}</LineLink>
          <LineLink href={href('private-and-sovereign-ai')}>{c.privateSovereignAI}</LineLink>
        </nav>
        <nav id="industries-we-know" aria-label={c.industriesWeKnowWell}>
          <p>{c.industriesWeKnowWell}</p>
          {industries.map(({ id, name }) => <LineLink key={id} href={href(industryRoute(id))}>{name}</LineLink>)}
        </nav>
      </div>
    </section>
  );
}
