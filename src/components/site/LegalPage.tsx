/**
 * The one layout for the legal pages: title, "In short", a contents list that follows the reader, and numbered sections.
 * Words live in src/content/legal/. On staging a tag says that the text still needs legal review (facts.legalText).
 */
import { Fragment, type ReactNode } from 'react';
import PageShell from './PageShell';
import type { PagePlan } from './plan-types';
import type { LegalBlock, LegalDoc } from '@/content/legal/types';
import { labels as L } from '@/content/legal/labels';
import { offices } from '@/content/pages/contact';
import { company, facts } from '@/content/site/company';
import { href } from '@/lib/href';
import { IS_PRODUCTION } from '@/lib/env';

const plan: PagePlan = {
  theme: 'studio',
  head: [
    { kind: 'preconnect', href: 'https://fonts.googleapis.com' },
    { kind: 'ext-css', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@300..700&display=swap' },
    { kind: 'css', src: 'ds/rokkun-ds.css', id: 'rokkun-ds' },
    { kind: 'css', src: 'ds/rk-nav-css.css', id: 'rk-nav-css' },
    { kind: 'css', src: 'ds/rk-foot.css', id: 'rk-foot' },
    { kind: 'css', src: 'ds/rk-about.v-8ee84523.css', id: 'rk-about' },
    { kind: 'css', src: 'css/site/legal.css', id: 'rk-legal' },
  ],
  body: [
    { kind: 'header', fixed: true },
    { kind: 'content', part: 0 },
    { kind: 'footer' },
    { kind: 'js', src: 'js/site/legal.js' },
    { kind: 'js', src: 'ds/rk-about.js', id: 'rk-about-js' },
    { kind: 'js', src: 'ds/rk-nav.js', id: 'rk-nav-js' },
    { kind: 'css', src: 'ds/btn-hover-6f4a.css', id: 'btn-hover-6f4a' },
    { kind: 'js', src: 'ds/btn-hover-6f4a.js', id: 'btn-hover-6f4a-js' },
    { kind: 'js', src: 'ds/st-mosaic.js' },
    { kind: 'css', src: 'ds/st-drift.css' },
    { kind: 'css', src: 'ds/st-about.css' },
    { kind: 'css', src: 'ds/st-lead.css' },
  ],
};

/** Turns **bold** and [label](route id or https address) into elements. */
function rich(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return link[2].startsWith('https://')
        ? <a key={i} href={link[2]} target="_blank" rel="noopener">{link[1]}</a>
        : <a key={i} href={href(link[2])}>{link[1]}</a>;
    }
    return part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>;
  });
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') return <p>{rich(block)}</p>;
  if ('list' in block) return <ul>{block.list.map((t) => <li key={t}>{rich(t)}</li>)}</ul>;
  if ('rows' in block) {
    return (
      <div className="lg-rows">
        {block.rows.map((r) => (
          <div key={r.title} className="lg-row">
            <h3>{r.title}</h3>
            <dl>
              <div><dt>{L.what}</dt><dd>{r.what}</dd></div>
              <div><dt>{L.why}</dt><dd>{r.why}</dd></div>
              <div><dt>{L.keep}</dt><dd>{r.keep}</dd></div>
            </dl>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="lg-offices">
      {offices.filter((o) => o.lines.length > 0).map((o) => (
        <address key={o.id}><b>{o.country}</b>{o.lines.map((l) => <span key={l}>{l}</span>)}</address>
      ))}
    </div>
  );
}

export default function LegalPage({ routeId, doc }: { routeId: string; doc: LegalDoc }) {
  const date = new Date(`${doc.updated}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const contents = doc.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>);
  const Body = () => (
    <main id="main" className="lg">
      <section className="ab-hero lg-hero" id="top">
        <div className="st-drift" aria-hidden="true" />
        <div className="ab-w">
          <span className="ab-k eb">{L.kicker}</span>
          <h1>{doc.title}</h1>
          <p className="ab-lead st-lead">{doc.lead}</p>
          <p className="lg-meta">
            <span>{L.updated} <time dateTime={doc.updated}>{date}</time></span>
            {!IS_PRODUCTION && facts.legalText.open && <span className="lg-draft">{L.draft}</span>}
          </p>
        </div>
      </section>
      <div className="ab-w lg-grid">
        <nav className="lg-nav" aria-label={L.contents}>
          <b>{L.contents}</b>
          <ol>{contents}</ol>
        </nav>
        <details className="lg-fold">
          <summary>{L.contents}<i className="rk-ctl" aria-hidden="true" /></summary>
          <ol>{contents}</ol>
        </details>
        <div className="lg-body">
          <section className="lg-short" aria-labelledby="in-short">
            <h2 id="in-short">{L.short}</h2>
            <ul>{doc.short.map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="lg-sec">
              <h2><span>{i + 1}.</span> {s.title}</h2>
              {s.blocks.map((b, k) => <Block key={k} block={b} />)}
            </section>
          ))}
        </div>
      </div>
      <section className="ab-close lg-end" id="contact">
        <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
        <div className="ab-w nx-c">
          <div>
            <span className="ab-k eb">{L.contactKicker}</span>
            <h2>{doc.contact.title}</h2>
          </div>
          <div className="lg-act">
            <p className="ab-intro st-lead">{doc.contact.text}</p>
            <a href={href('contact')} className="btn">
              <span className="btn-lb">{L.contactButton}</span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </i>
            </a>
            <p className="ab-note">{L.call} <a href={`tel:${company.contactPhone}`}>{company.contactPhoneDisplay}</a></p>
          </div>
        </div>
      </section>
    </main>
  );
  return <PageShell routeId={routeId} meta={doc.meta} plan={plan} single={[Body]} />;
}
