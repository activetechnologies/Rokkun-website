/* how-we-work · mobile · section "problem": four habits as a stack of cards. Swipe the front card, or use the arrows; its drawing draws itself.
   Words live in src/content/pages/how-we-work.ts. */
import type { CSSProperties, ReactNode } from 'react';
import { content } from '@/content/pages/how-we-work';
import { aboutPhone as u } from '@/content/site/about-phone';
import { Head, More, Round } from './Kit';

const p = content.sections.problem;

/* .k = the one part of each drawing that carries the point */
const habits: { name: string; text: string; href: string; link: string; art: ReactNode }[] = [
  { name: p.theProblemBeforeThe, text: p.weAgreeTheReal, href: '#move', link: p.seeItInRokkun, art: (
    <><rect x="8" y="28" width="52" height="60" rx="6" /><path d="M18 44h32M18 56h24M18 68h28" /><circle className="k" cx="64" cy="40" r="20" /><path className="d" d="M58.5 34.5a5.8 5.8 0 1 1 8.6 5.2c-2 1.1-3.1 2.2-3.1 4.3M64 49.6v.4M78 54l12 12" /></>
  ) },
  { name: p.noMetricNoBuild, text: p.everyPieceOfAI, href: '#move', link: p.seeItInRokkun, art: (
    <><path d="M10 84h76M10 84V14" /><path className="t" d="M10 34h76" /><rect x="20" y="64" width="14" height="20" rx="2" /><rect x="42" y="50" width="14" height="34" rx="2" /><rect className="k" x="64" y="28" width="14" height="56" rx="2" /><path className="d" d="M66 16l5 5 9-10" /></>
  ) },
  { name: p.aIDraftsEngineersDecide, text: p.aISpeedsUpCode, href: '#checks', link: p.seeItInEvery, art: (
    <><rect x="8" y="14" width="64" height="72" rx="6" /><path d="M20 30h22M26 42h30M26 54h22M20 66h16" /><rect className="k" x="50" y="54" width="38" height="34" rx="6" /><path className="d" d="M60 71l6 6 12-13" /></>
  ) },
  { name: p.yoursFromTheFirst, text: p.codeLivesInYour, href: '#own', link: p.seeItInWhat, art: (
    <><path d="M8 26a6 6 0 0 1 6-6h20l8 10h40a6 6 0 0 1 6 6v44a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" /><circle className="k" cx="40" cy="58" r="11" /><path className="d" d="M51 58h24M68 58v8M75 58v6" /></>
  ) },
];

export default function Habits() {
  return (
    <section className="ab-band" id="problem">
      <div className="ab-w">
        <Head label={p.whatWeHoldTo} title={p.fourHabitsBehindEvery} intro={p.whetherYouAreTransforming} />
        <ul className="hm-dk" id="hmK">
          {habits.map((h, i) => (
            <li key={h.name} style={{ '--r': i, zIndex: habits.length - i } as CSSProperties}>
              <div className="p"><svg viewBox="0 0 96 96" aria-hidden="true">{h.art}</svg></div>
              <div className="t">
                <h3>{h.name}</h3>
                <p>{h.text}</p>
                <More href={h.href}>{h.link}</More>
              </div>
            </li>
          ))}
        </ul>
        <div className="hm-kc">
          <Round id="hmK0" label={u.previous} back />
          <Round id="hmK1" label={u.next} />
          <p aria-live="polite"><span id="hmKn">1</span> {u.ofFour}</p>
          <span className="ds" aria-hidden="true">{habits.map((h, i) => <i key={h.name} className={i === 0 ? 'on' : undefined} />)}</span>
        </div>
        <p className="hm-say" data-rv="">{p.wellTellYouWhat}</p>
      </div>
    </section>
  );
}
