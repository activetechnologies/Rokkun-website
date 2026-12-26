/**
 * The one "How we work" section, used on every page that shows steps (23 Dec 2026).
 * Desktop: columns under one gradient line. Phone and tablet: one card that shows a step at a time, with a button
 * that names the next step. Without JavaScript the card lists every step.
 * Styles and behaviour: assets/ds/rk-how.css and rk-how.js. A page passes its own words from its content file.
 */
import type { CSSProperties, ReactNode } from 'react';
import { NextButton } from './NextButton';

export interface HowStep {
  title: string;
  text: ReactNode;
  /** Short tag beside the number, e.g. "Start here". */
  tag?: string;
  /** Extra labelled lines, e.g. "AI speeds up". Every step of a page has the same labels in the same order. */
  rows?: { label: string; text: string }[];
  own: string;
  /** The page this step belongs to. */
  link?: { href: string; label: string };
}

export interface HowWeWorkProps {
  /** Section anchor, kept from the page so links to it still work. */
  id: string;
  /** The page loads ds/st-lead.css: give the lead line its shared style. */
  under?: boolean;
  /** Grey band instead of white, so that neighbouring sections alternate. */
  grey?: boolean;
  eyebrow: string;
  title: string;
  /** A headline that Akshay approved shorter than two full lines (docs/STYLE.md, Line breaks). */
  short?: boolean;
  intro: ReactNode;
  ownLabel: string;
  steps: HowStep[];
  /** One line under the steps. */
  note?: ReactNode;
}

const number = (i: number) => String(i + 1).padStart(2, '0');

function Step({ step, i, ownLabel }: { step: HowStep; i: number; ownLabel: string }) {
  return (
    <li>
      <p className="rkh-n">
        <b>{number(i)}</b>
        {step.tag && <em>{step.tag}</em>}
      </p>
      <h3>{step.title}</h3>
      <p className="rkh-t">{step.text}</p>
      {step.rows?.map((row) => (
        <p className="rkh-r" key={row.label}>
          <span>{row.label}</span> {row.text}
        </p>
      ))}
      <p className="rkh-r rkh-o">
        <span>{ownLabel}</span> {step.own}
      </p>
      {step.link && (
        <p className="rkh-k">
          <a href={step.link.href}><span>{step.link.label}</span> <i aria-hidden="true">→</i></a>
        </p>
      )}
    </li>
  );
}

export function HowWeWorkDesktop({ children, ...p }: HowWeWorkProps & { children?: ReactNode }) {
  const rows = 4 + (p.steps[0].rows?.length ?? 0) + (p.steps[0].link ? 1 : 0);
  return (
    <section className={p.grey ? 'sec grey rkh' : 'sec rkh'} id={p.id}>
      <span className="sep" aria-hidden="true" />
      <div className="wrap">
        <div className={p.under ? 'qhead st-head rkh-hd' : 'qhead rkh-hd'} data-short={p.short ? '' : undefined}>
          <div>
            <p className="eb" data-rv="">{p.eyebrow}</p>
            <h2 className="h2" data-rv="">{p.title}</h2>
          </div>
          <p className={p.under ? 'st-lead' : undefined} data-rv="">{p.intro}</p>
        </div>
        <ol className="rkh-l" style={{ '--rkh-c': p.steps.length, '--rkh-rows': rows } as CSSProperties}>
          {p.steps.map((step, i) => <Step key={step.title} step={step} i={i} ownLabel={p.ownLabel} />)}
        </ol>
        {p.note && <p className="rkh-f" data-rv="">{p.note}</p>}
        {children}
      </div>
    </section>
  );
}

const ARROW = { next: 'M3 8h10M9 4l4 4-4 4', back: 'M13 8H3M7 4L3 8l4 4' };

function Arrow({ to }: { to: keyof typeof ARROW }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d={ARROW[to]} />
    </svg>
  );
}

/** One step inside the phone card. */
function CardStep({ step, i, of, ownLabel }: { step: HowStep; i: number; of: number; ownLabel: string }) {
  return (
    <li>
      <p className="rkh-n">
        <b>{`Step ${i + 1} of ${of}`}</b>
        {step.tag && <em>{step.tag}</em>}
      </p>
      <h3>{step.title}</h3>
      <p className="rkh-t">{step.text}</p>
      {step.rows && (
        <div className="rkh-two">
          {step.rows.map((row) => (
            <p key={row.label}>
              <span>{row.label}</span> {row.text}
            </p>
          ))}
        </div>
      )}
      <p className="rkh-own">
        <i aria-hidden="true">
          <svg viewBox="0 0 12 12">
            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
          </svg>
        </i>
        <span>
          <small>{ownLabel}</small> {step.own}
        </span>
      </p>
      {step.link && (
        <p className="rkh-k">
          <a href={step.link.href}><span>{step.link.label}</span> <i aria-hidden="true">→</i></a>
        </p>
      )}
    </li>
  );
}

export function HowWeWorkMobile({ children, ...p }: HowWeWorkProps & { children?: ReactNode }) {
  return (
    <section className={p.grey ? 's gy rkh' : 's wh rkh'} id={p.id} data-ch={p.eyebrow}>
      <div className="w">
        <div className="hd">
          <span className="eb rv">{p.eyebrow}</span>
          <h2 className="h2 kt">{p.title}</h2>
          <p className={p.under ? 'ld rv st-lead' : 'ld rv'}>{p.intro}</p>
        </div>
        <div className="rkh-c" style={{ '--n': p.steps.length } as CSSProperties}>
          <div className="rkh-pg" aria-hidden="true">
            {p.steps.map((step, i) => <i key={step.title} style={{ '--i': i } as CSSProperties} />)}
          </div>
          <ol className="rkh-v" aria-live="polite">
            {p.steps.map((step, i) => <CardStep key={step.title} step={step} i={i} of={p.steps.length} ownLabel={p.ownLabel} />)}
          </ol>
          <div className="rkh-ft">
            <button type="button" className="rkh-bk" aria-label="Previous step"><Arrow to="back" /></button>
            <NextButton className="rkh-nx" words="Next:" name={p.steps[1].title} />
          </div>
        </div>
        {p.note && <p className="rkh-f rv">{p.note}</p>}
        {children}
      </div>
    </section>
  );
}
