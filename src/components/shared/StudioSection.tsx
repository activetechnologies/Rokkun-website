/**
 * Studio theme: the frame of a section on an inner page (docs/STYLE.md), for the desktop layout (`d`) and for the phone and tablet layout
 * (`m`). The lead line stands under the headline (ds/st-lead.css); the section's own part goes in as children.
 */
import type { ReactNode } from 'react';

export type Layout = 'd' | 'm';
type Props = {
  v: Layout;
  id: string;
  /** Name in the phone's list of chapters. */
  chapter: string;
  eyebrow: string;
  title: string;
  lead: string;
  /** The page's one core section, on the sky gradient. */
  core?: boolean;
  children: ReactNode;
};

export default function StudioSection({ v, id, chapter, eyebrow, title, lead, core, children }: Props) {
  if (v === 'd') {
    return (
      <section className={core ? 'sec st-core' : 'sec'} id={id}>
        {!core && <span className="sep" aria-hidden="true" />}
        <div className="wrap">
          <div className="head st-head">
            <div>
              <p className="eb" data-rv="">{eyebrow}</p>
              <h2 className="h2" data-rv="">{title}</h2>
            </div>
            <p className="st-lead" data-rv="">{lead}</p>
          </div>
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className={core ? 's st-core' : 's wh'} id={id} data-ch={chapter}>
      <div className="w">
        <div className="hd">
          <span className="eb rv">{eyebrow}</span>
          <h2 className="h2 kt">{title}</h2>
          <p className="ld rv st-lead">{lead}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
