/* how-we-work · mobile: small pieces the sections share. */
import type { ReactNode } from 'react';

export function Head({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div className="ab-head st-head" data-rv="">
      <div>
        <span className="ab-k eb">{label}</span>
        <h2 className="ab-h2 h2">{title}</h2>
      </div>
      {intro && <p className="ab-intro st-lead">{intro}</p>}
    </div>
  );
}

export function More({ href, children }: { href: string; children: ReactNode }) {
  return <a className="ab-lk" href={href}><span>{children}</span> <b aria-hidden="true">{'→'}</b></a>;
}

/** A question with the link that answers it, under a section. */
export function Onward({ lead, href, children }: { lead: string; href: string; children: ReactNode }) {
  return (
    <p className="hm-on"><span>{lead}</span><More href={href}>{children}</More></p>
  );
}

export function Tick() {
  return <i className="abm-tk" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></i>;
}

export function Arrow() {
  return (
    <i aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
    </i>
  );
}

export function Round({ id, label, back }: { id: string; label: string; back?: boolean }) {
  return (
    <button type="button" className="ab-rb" id={id} aria-label={label}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d={back ? 'M10 3.5L5.5 8l4.5 4.5' : 'M6 3.5L10.5 8 6 12.5'} /></svg>
    </button>
  );
}
