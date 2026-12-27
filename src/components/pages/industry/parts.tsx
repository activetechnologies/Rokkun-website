/* Small pieces shared by the industry pages and the Industries overview page. */
import type { ReactNode } from 'react';
import { shared } from '@/content/industries/shared';
import type { IndustryLink } from '@/content/industries/types';
import { href } from '@/lib/href';

export const linkHref = (l: IndustryLink) => l.href ?? href(l.route, l.hash);

export const Sep = () => <span className="sep" aria-hidden="true" />;

/** The arrow in its square at the end of a button. */
export const BtnArrow = () => (
  <i aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
  </i>
);

export const Button = () => (
  <a href={href('contact')} className="btn">
    <span className="btn-lb">{shared.cta}</span>
    <BtnArrow />
  </a>
);

export const Arrow = () => <b aria-hidden="true">→</b>;

export const MoreLink = ({ to, children, className = 'lk' }: { to: string; children: ReactNode; className?: string }) => (
  <a className={className} href={to}><span>{children}</span> <Arrow /></a>
);

export const Tick = () => (
  <span className="rk-tick"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></span>
);

/** Section head: eyebrow, heading and, under it on the same left edge, the lead line. */
export const Head = ({ eyebrow, heading, intro }: { eyebrow: string; heading: string; intro?: string }) => (
  <div className="rk-sh st-head" data-rv=""><div><p className="eb">{eyebrow}</p><h2 className="h2">{heading}</h2></div>{intro && <p className="st-lead">{intro}</p>}</div>
);
