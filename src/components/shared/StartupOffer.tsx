/**
 * Studio theme: What we do on the For tech startups pages (docs/STYLE.md, "For tech startups"). Three tabs on the sky gradient, each with a
 * small sample screen, then one line and two ways on. The words live in the page's content file (`offer`).
 * Styles: assets/ds/st-startups.css. The samples play while they are in view: assets/ds/st-startups.js.
 */
import type { ReactNode } from 'react';
import StudioSection, { type Layout } from './StudioSection';
import StudioTabs from './StudioTabs';
import { StackLink, StackPop } from './ToolStack';
import type { StartupOfferContent, StartupSample } from '@/content/types';
import { href } from '@/lib/href';

function Rows({ s }: { s: StartupSample }): ReactNode {
  if (s.kind === 'progress') {
    return s.rows.map((r) => <li key={r.name}><span>{r.name}</span><i><em style={{ '--w': `${r.value}%` } as React.CSSProperties} /></i><b>{r.value}%</b></li>);
  }
  if (s.kind === 'change') {
    return s.rows.map((r) => <li key={r.name}><span>{r.name}</span><b data-from={r.before} data-to={r.after}>{r.after}</b></li>);
  }
  return s.rows.map((r) => (
    <li key={r.name} className={r.who}>
      {r.who && <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="5.6" r="2.6" /><path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" /></svg>}
      <span>{r.step && <em>{r.step}</em>}{r.name}</span>
      <b className={r.tone}>{r.tag}</b>
    </li>
  ));
}

/** A small sample screen, drawn finished; with motion its rows arrive one after another. */
function Sample({ s }: { s: StartupSample }) {
  return (
    <div className={`sts sts-${s.kind}`} role="img" aria-label={s.label}>
      <p className="sts-h"><span>{s.name}</span><b data-from={s.from} data-to={s.to}>{s.to}</b></p>
      <ul><Rows s={s} /></ul>
      {s.foot && <p className="sts-f">{s.foot}</p>}
    </div>
  );
}

export default function StartupOffer({ v, offer }: { v: Layout; offer: StartupOfferContent }) {
  const tabs = offer.tabs.map((t) => ({
    name: t.name, title: t.title, text: t.text, pointsLabel: offer.pointsLabel, points: t.points,
    gets: [[offer.youGet, t.youGet.join(' · ')], [offer.builtWith, t.builtWith]] as const,
    picture: <Sample s={t.sample} />,
  }));
  return (
    <StudioSection v={v} id="offer" core under chapter={offer.eyebrow} eyebrow={offer.eyebrow} title={offer.title} lead={offer.lead}>
      <StudioTabs tabs={tabs} />
      <p className="stb-n">
        <span><b>{offer.note.strong}</b> {offer.note.text}</span>
        {offer.links.map((l) => (
          <span className="of-q" key={l.to}>{l.lead}<a className="stb-l" href={l.to.startsWith('#') ? l.to : href(l.to)}><span>{l.name}</span> <b aria-hidden="true">→</b></a></span>
        ))}
        {offer.stack && <StackLink s={offer.stack} />}
      </p>
      {offer.stack && <StackPop s={offer.stack} />}
    </StudioSection>
  );
}
