/* The Industries overview page. It writes itself from the list of industries: cards, shared problems and closing pattern. */
import type { CSSProperties } from 'react';
import { industryContent, caseAnchor } from '@/content/industries';
import type { UseCase } from '@/content/industries/types';
import { content as c } from '@/content/pages/industries';
import { industries, industryRoute, type IndustryId } from '@/content/site/industries';
import { industryGraphics } from '@/components/graphics/industries';
import { Closing, Hero } from '@/components/pages/industry/HeroAndClosing';
import Why from '@/components/pages/industry/Why';
import { Arrow, Head, MoreLink, Sep } from '@/components/pages/industry/parts';
import { href } from '@/lib/href';

function caseOf(id: IndustryId, name: string): UseCase {
  const u = industryContent[id].useCases.teams.flatMap((t) => t.items).find((x) => x.name === name);
  if (!u) throw new Error(`${id}: the overview names a use case that is not on the page: ${name}`);
  return u;
}

function Cover({ id, n }: { id: IndustryId; n: number }) {
  const { colours, art } = industryGraphics[id].cover;
  return (
    <svg viewBox="0 0 560 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id={`ig${n}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={colours[0]} /><stop offset=".55" stopColor={colours[1]} /><stop offset="1" stopColor={colours[2]} /></linearGradient></defs>
      <rect width="560" height="300" fill={`url(#ig${n})`} /><g className="ic-a">{art}</g>
    </svg>
  );
}

/** The last tile fills the rest of its row, for any number of industries. */
const rest = (columns: number) => columns - (industries.length % columns);

function Cards() {
  return (
    <section className="sec grey" id="industries">
      <div className="wrap">
        <Head {...c.cards} />
        <ul className="ig">
          {industries.map(({ id, name }, n) => (
            <li key={id} id={id}>
              <a className="ic" href={href(industryRoute(id))}>
                <span className="ic-p"><Cover id={id} n={n} /></span>
                <div className="ic-b">
                  <h3>{name}</h3>
                  <span className="ic-w">{industryContent[id].overview.who}</span>
                  <span className="ic-t">{industryContent[id].overview.top.map((t) => <span key={t}>{caseOf(id, t).name}</span>)}</span>
                  <span className="ic-l"><span>{c.cards.more}</span> <Arrow /></span>
                </div>
              </a>
            </li>
          ))}
          <li className="ic-n" style={{ '--c3': rest(3), '--c2': rest(2) } as CSSProperties}>
            <div><h3>{c.cards.other.title}</h3><p>{c.cards.other.text}</p><MoreLink to={href('contact')}>{c.cards.other.link}</MoreLink></div>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Problems() {
  const p = c.problems;
  return (
    <section className="sec sky" id="problems">
      <Sep />
      <div className="wrap">
        <Head {...p} />
        <div className="ucx sp">
          <div className="sp-t rk-jt" role="tablist" aria-label={p.tabs}>
            {p.items.map((x, k) => <button key={x.key} type="button" role="tab" id={`spt${k}`} aria-controls={`spp${k}`} aria-selected={k === 0} tabIndex={k === 0 ? 0 : -1}><span>{x.tab}</span></button>)}
          </div>
          <div className="sp-g">
            {p.items.map((x, k) => (
              <div key={x.key} className={k === 0 ? 'sp-p on' : 'sp-p'} id={`spp${k}`} role="tabpanel" aria-labelledby={`spt${k}`}>
                <div className="sp-h"><h3>{x.title}</h3><p>{x.text}</p></div>
                <ul>
                  {industries.map(({ id, name }) => {
                    const u = industryContent[id].overview.same[x.key];
                    return u && <li key={id}><a href={href(industryRoute(id), caseAnchor(u))}><small>{name}</small><span>{caseOf(id, u).headline}</span></a></li>;
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="sw-f"><p>{p.founders.text}</p><div><MoreLink to={href('ai-engineering')}>{p.founders.ai}</MoreLink><MoreLink to={href('product-engineering')}>{p.founders.product}</MoreLink></div></div>
      </div>
    </section>
  );
}

/** Closing pattern: the industries' icons, lighting up one after another. */
function Pattern() {
  const rows = 4, columns = 16;
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        {industries.map(({ id }, n) => <symbol key={id} id={`ci${n}`} viewBox="0 0 44 44">{industryGraphics[id].problem[0]}</symbol>)}
      </svg>
      <div className="ci" aria-hidden="true">
        {Array.from({ length: rows * columns }, (_, i) => {
          const r = Math.floor(i / columns), k = i % columns;
          return <i key={i} style={{ '--d': `${((k * 5 + r * 7) % 16) / 2}s` } as CSSProperties}><svg><use href={`#ci${(k + r * 3) % industries.length}`} /></svg></i>;
        })}
      </div>
    </>
  );
}

export default function Overview() {
  return (
    <main id="main">
      <Hero name={c.name} {...c.hero} />
      <Cards />
      <Problems />
      <Why {...c.why} />
      <Closing {...c.closing} pattern={<Pattern />} />
    </main>
  );
}
