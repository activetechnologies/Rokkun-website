/**
 * The chapter bar on the phone and tablet layouts of the About pages: a small bar at the bottom that shows how far
 * you are, and opens the list of chapters in a drawer. Looks and behaves like the one on the For enterprises pages.
 * Styles and behaviour: assets/ds/rk-about-m.css and rk-about-m.js; the drawer is the shared pop-up (rk-pop).
 */
import type { ReactNode } from 'react';
import { aboutPhone as t } from '@/content/site/about-phone';

export interface Chapter {
  /** Section id on the page. */
  id: string;
  label: string;
}

const ARROW = <path d="M3 8h10M9 4l4 4-4 4" />;

export default function AboutDock({ chapters, action }: { chapters: Chapter[]; action?: { href: string; label: string } }) {
  const go = action ?? { href: '/contact', label: t.getInTouch };
  return (
    <>
      <div className="abd" id="abD" aria-hidden="true">
        <button className="abd-c" type="button" id="abDc" aria-label={t.openChapters} aria-haspopup="dialog" tabIndex={-1}>
          <span className="abd-r">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <defs>
                <linearGradient id="abDg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#F2C894" />
                  <stop offset=".5" stopColor="#7FD0D8" />
                  <stop offset="1" stopColor="#386AF8" />
                </linearGradient>
              </defs>
              <circle className="tr" cx="20" cy="20" r="18" />
              <circle className="pr" cx="20" cy="20" r="18" />
            </svg>
            <b id="abDn">1</b>
          </span>
          <span className="abd-k">{t.chapters}</span>
          <span className="abd-t">
            <small id="abDs" />
            <span id="abDl">{chapters[0].label}</span>
          </span>
          <i className="abd-u" aria-hidden="true">
            <svg viewBox="0 0 12 12"><path d="M6 10V2M2.5 5.5L6 2l3.5 3.5" /></svg>
          </i>
        </button>
        <a className="btn sm" href={go.href} tabIndex={-1}>
          <span className="btn-lb">{go.label}</span>
          <i aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{ARROW}</svg>
          </i>
        </a>
      </div>
      <Drawer id="abCh" title={t.onThisPage}>
        <ol className="abd-l">
          {chapters.map((ch, i) => (
            <li key={ch.id}>
              <a href={`#${ch.id}`}>
                <small>{i + 1}</small>
                <span>{ch.label}</span>
                <em hidden>{t.here}</em>
              </a>
            </li>
          ))}
        </ol>
      </Drawer>
    </>
  );
}

/** A drawer from the bottom (the shared rk-pop frame) with a title in its bar. */
export function Drawer({ id, title, children, foot }: { id: string; title: string; children?: ReactNode; foot?: ReactNode }) {
  return (
    <div className="rk-pop abm-dr" id={id} aria-hidden="true">
      <div className="rk-pop-s" />
      <div className="rk-pop-p" role="dialog" aria-modal="true" aria-labelledby={`${id}T`}>
        <div className="rk-pop-h">
          <p className="abm-dt" id={`${id}T`}>{title}</p>
          <button type="button" className="rk-pop-x" aria-label={t.close} />
        </div>
        <div className="rk-pop-b">{children}</div>
        {foot && <div className="rk-pop-f">{foot}</div>}
      </div>
    </div>
  );
}
