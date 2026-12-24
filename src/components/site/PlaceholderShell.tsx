/**
 * Holding page for routes that are linked but not designed yet. Uses the About kit (hero, kicker, lead) and the shared
 * header and footer, so it looks like part of the site. Words live in src/content/site/placeholders.ts.
 */
import PageShell from './PageShell';
import { plan } from './placeholder.plan';
import { placeholders, placeholderContact } from '@/content/site/placeholders';
import { href } from '@/lib/href';

const Arrow = () => (
  <i aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  </i>
);

export default function PlaceholderShell({ routeId }: { routeId: string }) {
  const p = placeholders[routeId];
  const Body = () => (
    <main id="main" className="rk-ph">
      <section className="ab-hero" id="top">
        <div className="st-drift" aria-hidden="true" />
        <div className="ab-w">
          <div>
            <span className="ab-k eb">{p.kicker}</span>
            <h1>{p.title}</h1>
            <p className="ab-lead st-lead">{p.lead}</p>
            <div className="ab-hb">
              <a href={p.cta.href} className="btn"><span className="btn-lb">{p.cta.label}</span><Arrow /></a>
            </div>
          </div>
        </div>
      </section>
      {p.blocks.length > 0 && (
        <section className="rk-ph-list" aria-label={p.title}>
          <div className="ab-w">
            {p.blocks.map((b) => (
              <article key={b.id} id={b.id} className="rk-ph-item">
                <h2>{b.title}</h2>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="ab-close" id="contact">
        <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
        <div className="ab-w nx-c">
          <div>
            <span className="ab-k eb">{placeholderContact.kicker}</span>
            <h2>{placeholderContact.title}</h2>
          </div>
          <div>
            <p className="ab-intro st-lead">{placeholderContact.text}</p>
            <a href={href('contact')} className="btn"><span className="btn-lb">{placeholderContact.button}</span><Arrow /></a>
          </div>
        </div>
      </section>
    </main>
  );
  return <PageShell routeId={routeId} meta={{ title: `${p.title} | Rokkun`, description: p.lead }} plan={plan} single={[Body]} />;
}
