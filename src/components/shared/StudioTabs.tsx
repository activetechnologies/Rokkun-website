/**
 * Studio theme: What we do on inner pages (docs/STYLE.md, "Startup tabs"). A row of joined tabs over one white panel; on phones and
 * tablets the tabs become rows that open. Left: headline, one sentence, three points, a link. Right: the page's own picture.
 * Styles: assets/ds/st-tabs.css. Behaviour: assets/ds/st-tabs.js. A link to #offer-2 opens the second tab.
 */
import type { ReactNode } from 'react';

export type StudioTab = { name: string; title: string; text: string; points: readonly string[]; picture: ReactNode;
  /** Optional link at the foot of the words. */
  link?: string; href?: string;
  /** Optional small sample under the words. */
  sample?: ReactNode;
  /** Optional labelled lines under the points, e.g. "You get". A list of names, e.g. "Built with", is drawn as chips. */
  gets?: readonly (readonly [string, string | readonly string[]])[];
  /** Optional small label above the points, e.g. "We deliver". */
  pointsLabel?: string;
};

export default function StudioTabs({ tabs }: { tabs: StudioTab[] }) {
  return (
    <div className="stb" style={{ '--n': tabs.length } as React.CSSProperties}>
      {tabs.map((t, i) => {
        const on = i === 0;
        return [
          <h3 className={`stb-t${on ? ' on' : ''}`} key={`t${i}`}>
            <button type="button" id={`offer-${i + 1}`} aria-expanded={on} aria-controls={`offer-panel-${i + 1}`}>
              <span>{t.name}</span>
              <i className="stb-x" aria-hidden="true" />
            </button>
          </h3>,
          <div className={`stb-p${on ? ' on' : ''}`} id={`offer-panel-${i + 1}`} role="region" aria-labelledby={`offer-${i + 1}`} key={`p${i}`}>
            <div className="stb-c">
              <h4>{t.title}</h4>
              <p>{t.text}</p>
              {t.pointsLabel && <p className="stb-pl">{t.pointsLabel}</p>}
              {t.points.length > 0 && <ul>{t.points.map((x) => <li key={x}>{x}</li>)}</ul>}
              {t.gets && <dl>{t.gets.map(([label, text]) => <div key={label}><dt>{label}</dt>{typeof text === 'string' ? <dd>{text}</dd> : text.map((x) => <dd className="stb-k" key={x}>{x}</dd>)}</div>)}</dl>}
              {t.sample}
              {t.link && <a className="stb-l" href={t.href}><span>{t.link}</span> <b aria-hidden="true">→</b></a>}
            </div>
            <div className="stb-v">{t.picture}</div>
          </div>,
        ];
      })}
    </div>
  );
}

/** Picture: names with a value line each, the first one picked out. */
export function Ranking({ caption, rows, pick }: { caption: string; rows: readonly (readonly [string, number])[]; pick: string }) {
  return (
    <figure className="stv stv-r">
      <ul>{rows.map(([name, value], i) => <li key={name}><span>{name}</span><i style={{ '--w': `${value}%` } as React.CSSProperties} />{i === 0 && <em>{pick}</em>}</li>)}</ul>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** Picture: who does what, one row each; one row picked out. */
export function Steps({ caption, rows, pick }: { caption: string; rows: readonly (readonly [string, string])[]; pick: number }) {
  return (
    <figure className="stv stv-s">
      <ul>{rows.map(([name, text], i) => <li key={name} className={i === pick ? 'on' : undefined}><b>{name}</b><span>{text}</span></li>)}</ul>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** Picture: boxes standing on one shared base. */
export function Base({ caption, boxes, base, parts }: { caption: string; boxes: readonly string[]; base: string; parts: readonly string[] }) {
  return (
    <figure className="stv stv-b">
      <ul>{boxes.map((x) => <li key={x}>{x}</li>)}</ul>
      <div><b>{base}</b><p>{parts.map((x) => <span key={x}>{x}</span>)}</p></div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
