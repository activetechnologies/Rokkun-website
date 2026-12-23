/**
 * Holding page for routes that are linked but not designed yet. Uses the About kit (hero, kicker, lead) and the shared
 * header and footer, so it looks like part of the site. Words live in src/content/site/placeholders.ts.
 */
import PageShell from './PageShell';
import type { PagePlan } from './plan-types';
import { placeholders, placeholderContact } from '@/content/site/placeholders';
import { company } from '@/content/site/company';
import { href } from '@/lib/href';

const plan: PagePlan = {
  head: [
    { kind: 'preconnect', href: 'https://fonts.googleapis.com' },
    { kind: 'ext-css', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@300..700&display=swap' },
    { kind: 'css', src: 'ds/rokkun-ds.css', id: 'rokkun-ds' },
    { kind: 'css', src: 'ds/rk-nav-css.css', id: 'rk-nav-css' },
    { kind: 'css', src: 'ds/rk-foot.css', id: 'rk-foot' },
    { kind: 'css', src: 'ds/rk-about.v-8ee84523.css', id: 'rk-about' },
    { kind: 'css', src: 'css/site/placeholder.css', id: 'rk-placeholder' },
  ],
  body: [
    { kind: 'header', fixed: true },
    { kind: 'content', part: 0 },
    { kind: 'footer' },
    { kind: 'js', src: 'ds/rokkun-ds.js' },
    { kind: 'js', src: 'ds/rk-about.js', id: 'rk-about-js' },
    { kind: 'js', src: 'ds/rk-nav.js', id: 'rk-nav-js' },
    { kind: 'css', src: 'ds/btn-hover-6f4a.css', id: 'btn-hover-6f4a' },
    { kind: 'js', src: 'ds/btn-hover-6f4a.js', id: 'btn-hover-6f4a-js' },
  ],
};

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
        <div className="ab-w">
          <div>
            <span className="ab-k">{p.kicker}</span>
            <h1>{p.title}</h1>
            <p className="ab-lead">{p.lead}</p>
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
        <div className="ab-w">
          <div>
            <span className="ab-k">{placeholderContact.kicker}</span>
            <h2>{placeholderContact.title}</h2>
          </div>
          <p className="ab-intro">
            <a href={href('contact')}>Contact us</a> · <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
          </p>
        </div>
      </section>
    </main>
  );
  return <PageShell routeId={routeId} meta={{ title: `${p.title} | Rokkun`, description: p.lead }} plan={plan} single={[Body]} />;
}
