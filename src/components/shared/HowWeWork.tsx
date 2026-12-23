/**
 * The one "How we work" section, used on every page that shows steps (23 Dec 2026).
 * Desktop: columns under one gradient line. Phone and tablet: the same steps down a vertical line.
 * Styles and behaviour: assets/ds/rk-how.css and rk-how.js. A page passes its own words from its content file.
 */
import type { CSSProperties, ReactNode } from 'react';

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
  /** Grey band instead of white, so that neighbouring sections alternate. */
  grey?: boolean;
  eyebrow: string;
  title: string;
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
        <div className="qhead rkh-hd">
          <div>
            <p className="eb" data-rv="">{p.eyebrow}</p>
            <h2 className="h2" data-rv="">{p.title}</h2>
          </div>
          <p data-rv="">{p.intro}</p>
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

export function HowWeWorkMobile({ children, ...p }: HowWeWorkProps & { children?: ReactNode }) {
  return (
    <section className={p.grey ? 's gy rkh' : 's wh rkh'} id={p.id} data-ch={p.eyebrow}>
      <div className="w">
        <div className="hd">
          <span className="eb rv">{p.eyebrow}</span>
          <h2 className="h2 kt">{p.title}</h2>
          <p className="ld rv">{p.intro}</p>
        </div>
        <ol className="rkh-v">
          {p.steps.map((step, i) => <Step key={step.title} step={step} i={i} ownLabel={p.ownLabel} />)}
        </ol>
        {p.note && <p className="rkh-f rv">{p.note}</p>}
        {children}
      </div>
    </section>
  );
}
