/**
 * The technologies of a page behind one link (docs/STYLE.md, "Technologies"): a pop-up on a computer, a drawer on phones and tablets. The tools stand in named
 * groups of three areas at most. Styles: assets/ds/st-stack.css. Script: assets/ds/st-stack.js, on the shared frame RK.pop.
 */
import { Up } from './Up';
import type { ToolStackContent } from '@/content/types';
import { fold } from '@/content/site/fold';

export const StackLink = ({ s }: { s: ToolStackContent }) => (
  <span className="of-q">{s.lead}<button type="button" className="stb-l tls-o" data-stack="" aria-haspopup="dialog"><span>{s.name}</span> <b aria-hidden="true">→</b><Up /></button></span>
);

export function StackPop({ s }: { s: ToolStackContent }) {
  return (
    <div className="rk-pop sf-pop tls" id="stack" aria-hidden="true">
      <div className="rk-pop-s" />
      <div className="rk-pop-p" role="dialog" aria-modal="true" aria-labelledby="stackT">
        <div className="rk-pop-h"><p className="sf-t" id="stackT">{s.name}</p><button type="button" className="rk-pop-x" aria-label={fold.close} /></div>
        <div className="rk-pop-b">
          <p className="tls-t">{s.text}</p>
          {s.groups.map((g) => (
            <section key={g.name} aria-label={g.name}>
              <h3>{g.name}</h3>
              <ul className="tls-g">
                {g.areas.map((a) => <li key={a.name}><h4>{a.name}</h4><p>{a.text}</p><ul>{a.tools.map((t) => <li key={t}>{t}</li>)}</ul></li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
