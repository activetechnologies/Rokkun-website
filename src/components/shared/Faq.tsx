/**
 * The questions of a page: the one FAQ of the whole site, for phones and computers (docs/STYLE.md, "Questions").
 * A page gives only its words. The look is in assets/ds/st-faq.css, the opening and closing in assets/ds/st-faq.js; PageShell loads both.
 * Questions and answers stand in the page itself, so search engines and AI readers get them without scripts.
 */
import type { ReactNode } from 'react';
import type { Question } from '@/content/types';
import { fold } from '@/content/site/fold';
import { href } from '@/lib/href';
import { Up } from './Up';

/** "The right fit when" or "Not the right fit when", with its reasons. `end` is a link under them. */
export interface Fit { name: ReactNode; tab?: string; list: readonly ReactNode[]; end?: { label: string; to: string } }
export interface FaqProps {
  eyebrow: string; title: string; items: readonly Question[];
  /** The link beside the headline; under the rows on phones. */ ask?: { label: string; to: string };
  fit?: readonly [Fit, Fit];
  /** Something under everything else, such as the way to the other industries. */ after?: ReactNode;
}

/** On phones this many rows stand in the page when the list is longer than MOST; the others stand in a drawer (st-faq.js). */
const FEW = 5, MOST = 7;
const to = (t: string) => (/^(#|\/|https:)/.test(t) ? t : href(...(t.split('#') as [string, string?])));
const More = ({ label, to: t }: { label: string; to: string }) => <a className="faq-go" href={to(t)}><span>{label}</span><b aria-hidden="true">→</b></a>;

/** A reason that ends in a link to the page that does fit: "You need a demo (AI strategy)". */
export const FitLink = ({ text, label, to: t }: { text: string; label: string; to: string }) => <>{text} <a className="faq-in" href={to(t)}>{label}</a>)</>;

export default function Faq({ eyebrow, title, items, ask, fit, after }: FaqProps) {
  const rest = items.length > MOST ? items.length - FEW : 0;
  return (
    <section className="faq" id="faq" data-ch="Questions">
      <div className="faq-w">
        {/* the headline stays in view beside the questions; this column ends with them, so it never runs over the "right fit" box below */}
        <div className="faq-s">
          <div className="faq-h">
            <p className="faq-e">{eyebrow}</p>
            <h2>{title}</h2>
            {ask && <p className="faq-k"><More {...ask} /></p>}
          </div>
        </div>
        <div className="faq-l" data-few={rest ? FEW : undefined}>
          {items.map((f, i) => (
            <div className="faq-i" id={`faq-${i + 1}`} key={f.q}>
              <h3><button type="button" aria-expanded="false" aria-controls={`faq-a${i + 1}`}><small aria-hidden="true">{String(i + 1).padStart(2, '0')}</small><span>{f.q}</span><i aria-hidden="true" /></button></h3>
              <div className="faq-a" id={`faq-a${i + 1}`}><p>{f.a}</p>{f.link && <p><More {...f.link} /></p>}</div>
            </div>
          ))}
          {rest > 0 && <div className="faq-m"><button type="button" aria-haspopup="dialog"><span>{fold.moreQuestions.replace('{n}', String(rest))}</span><Up /></button></div>}
        </div>
        {fit && (
          <div className="faq-f">
            <div className="faq-t" role="tablist" aria-label={eyebrow}>
              {fit.map((x, i) => <button type="button" role="tab" id={`faq-t${i}`} aria-controls={`faq-f${i}`} aria-selected={!i} tabIndex={i ? -1 : 0} key={i}>{x.tab ?? x.name}</button>)}
            </div>
            <div className="faq-p">
              {fit.map((x, i) => (
                <div className={`${i ? 'no' : 'yes on'}`} id={`faq-f${i}`} key={i}>
                  <p className="faq-n">{x.name}</p>
                  <ul>{x.list.map((t, k) => <li key={k}>{t}</li>)}</ul>
                  {x.end && <p><More {...x.end} /></p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {after}
      {rest > 0 && (
        <div className="rk-pop faq-d" aria-hidden="true">
          <div className="rk-pop-s" />
          <div className="rk-pop-p" role="dialog" aria-modal="true" aria-label={title}>
            <div className="rk-pop-h"><p>{title}</p><button type="button" className="rk-pop-x" aria-label={fold.close} /></div>
            <div className="rk-pop-b"><div className="faq-l" /></div>
          </div>
        </div>
      )}
    </section>
  );
}
