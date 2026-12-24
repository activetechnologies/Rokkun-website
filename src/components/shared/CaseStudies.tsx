/**
 * The one case study section, used on every page (23 Dec 2026). Takes one to three stories.
 * Desktop: one story card, with tabs under it when there is more than one.
 * Phone and tablet: the first story open, the others as rows that open. One story has no rows and no controls.
 * Styles and behaviour: assets/ds/rk-cases.css and rk-cases.js. A page passes its own words from its content file.
 */
import type { ComponentType } from 'react';
import LinkedText from './LinkedText';
import CaseArt, { type CaseArtName } from './CaseArt';
import Shot from '@/components/pages/case-studies/Shot';
import type { ArtId } from '@/content/pages/case-studies';
import SvgCRED from '@/components/graphics/SvgCRED9f18e5b9';
import SvgOverjet from '@/components/graphics/SvgOverjetd14f9aea';
import SvgNoodleAi from '@/components/graphics/SvgNoodleAi1d261993';
import SvgSmiloAi from '@/components/graphics/SvgSmiloAid3ff93e0';
import SvgParkLens from '@/components/graphics/SvgParkLens11324652';
import SvgMoneyAdvisor from '@/components/graphics/SvgMoneyAdvisor79d74c32';
import SvgCabstart from '@/components/graphics/SvgCabstart729808db';
import SvgHelius from '@/components/graphics/SvgHelius0d6b18b1';

export interface CaseStory {
  /** The picture: artwork, or the product screen of a case study (see caseStories.ts). */
  art?: CaseArtName;
  shot?: ArtId;
  /** Short name: the tab on desktop, the row on a phone. */
  name: string;
  /** Industry or client, on the cover and under the tab name. */
  client: string;
  /** Text for the empty logo slot, until there is a logo. */
  logo?: string;
  /** One or two results on the cover. */
  metrics?: { value: string; label: string }[];
  /** Shown beside the name while the story is not final. */
  status?: string;
  title: string;
  text: string;
  quote?: { text: string; by: string };
  /** What we engineered for this offering, the result, and the way to the full story. */
  did?: { label: string; rows: { name: string; how: string }[] };
  result?: { value: string; label: string };
  more?: { label: string; href: string };
  change?: { before: string; after: string; from: string[]; to: string[] };
}

export interface CaseStudiesProps {
  id: string;
  eyebrow: string;
  title: string;
  /** May hold links: see LinkedText. */
  intro?: string;
  /** One to three. */
  cases: CaseStory[];
  /** Label over the client logos; without it the logos are left out. */
  logosLabel?: string;
  /** Set on a page in the studio theme (docs/STYLE.md): the headline and lead line take the shared st-head and st-lead styles. */
  studio?: boolean;
}

const LOGOS: ComponentType[] = [SvgCRED, SvgOverjet, SvgNoodleAi, SvgSmiloAi, SvgParkLens, SvgMoneyAdvisor, SvgCabstart, SvgHelius];

function Cover({ story }: { story: CaseStory }) {
  if (story.shot) return <div className="rkc-cv rkc-sh"><Shot id={story.shot} /></div>;
  return (
    <div className="rkc-cv">
      {story.art && <CaseArt name={story.art} />}
      <p className="rkc-in">{story.client}</p>
      {story.logo && <span className="rkc-lg">{story.logo}</span>}
      {story.metrics && (
        <div className="rkc-ms">
          {story.metrics.map((m) => (
            <p key={m.label}>
              <b>{m.value}</b> <span>{m.label}</span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

function Body({ story }: { story: CaseStory }) {
  return (
    <div className="rkc-b">
      <p className="rkc-mt">
        <b>{story.name}</b>
        {story.status && <span>{story.status}</span>}
      </p>
      <h3>{story.title}</h3>
      <p className="rkc-t">{story.text}</p>
      {story.did && (
        <div className="rkc-d">
          <p>{story.did.label}</p>
          <ul>{story.did.rows.map((x) => <li key={x.name}><b>{x.name}</b> <span>{x.how}</span></li>)}</ul>
        </div>
      )}
      {story.result && (
        <div className="rkc-r">
          <p><b>{story.result.value}</b> <span>{story.result.label}</span></p>
          {story.more && <a href={story.more.href} aria-label={`${story.more.label}: ${story.title}`}><span>{story.more.label}</span> <b aria-hidden="true">→</b></a>}
        </div>
      )}
      {story.change && (
        <div className="rkc-ch">
          <div>
            <p>{story.change.before}</p>
            <ul>{story.change.from.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="now">
            <p>{story.change.after}</p>
            <ul>{story.change.to.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      )}
      {story.quote && (
        <blockquote>
          <p>{story.quote.text}</p>
          <cite>{story.quote.by}</cite>
        </blockquote>
      )}
    </div>
  );
}

function Logos({ label }: { label: string }) {
  return (
    <div className="rkc-ls">
      <p>{label}</p>
      <ul>{LOGOS.map((Logo, i) => <li key={i}><Logo /></li>)}</ul>
    </div>
  );
}

export function CaseStudiesDesktop(p: CaseStudiesProps) {
  const many = p.cases.length > 1;
  return (
    <section className="sec grey rkc" id={p.id}>
      <span className="sep" aria-hidden="true" />
      <div className="wrap">
        <div className={p.studio ? 'qhead st-head' : 'qhead'}>
          <div>
            <p className="eb" data-rv="">{p.eyebrow}</p>
            <h2 className="h2" data-rv="">{p.title}</h2>
          </div>
          {p.intro && <p className={p.studio ? 'st-lead' : undefined} data-rv=""><LinkedText text={p.intro} /></p>}
        </div>
        <div className="rkc-w" data-rkc="">
          <div className="rkc-st">
            {p.cases.map((story, i) => (
              <article
                key={story.name} className={i === 0 ? 'rkc-p on' : 'rkc-p'} id={`rkc-p${i}`}
                {...(many && { role: 'tabpanel', 'aria-labelledby': `rkc-t${i}`, 'aria-hidden': i > 0 })}
              >
                <Cover story={story} />
                <Body story={story} />
              </article>
            ))}
          </div>
          {many && (
            <div className="rkc-tb" role="tablist" aria-label={p.eyebrow}>
              {p.cases.map((story, i) => (
                <button
                  key={story.name} type="button" role="tab" id={`rkc-t${i}`} aria-controls={`rkc-p${i}`}
                  aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}
                >
                  <small>{`0${i + 1}`}</small>
                  <b>{story.name}</b>
                  <span>{story.client}</span>
                  <i aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>
        {p.logosLabel && <Logos label={p.logosLabel} />}
      </div>
    </section>
  );
}

export function CaseStudiesMobile(p: CaseStudiesProps) {
  const many = p.cases.length > 1;
  return (
    <section className="s gy rkc" id={p.id} data-ch={p.eyebrow}>
      <div className="w">
        <div className="hd">
          <span className="eb rv">{p.eyebrow}</span>
          <h2 className="h2 kt">{p.title}</h2>
          {p.intro && <p className={p.studio ? 'ld rv st-lead' : 'ld rv'}><LinkedText text={p.intro} /></p>}
        </div>
        <div className="rkc-a">
          {p.cases.map((story, i) => (
            <article key={story.name} className={i === 0 ? 'rkc-i on' : 'rkc-i'}>
              {many && (
                <button type="button" className={story.art ? undefined : 'plain'} aria-expanded={i === 0} aria-controls={`rkc-m${i}`}>
                  {story.art && <span className="rkc-th" aria-hidden="true"><CaseArt name={story.art} /></span>}
                  <span className="rkc-nm"><b>{story.name}</b> <span>{story.client}</span></span>
                  <i className="rkc-pm" aria-hidden="true" />
                </button>
              )}
              <div className="rkc-x" id={`rkc-m${i}`}>
                <div>
                  <Cover story={story} />
                  <Body story={story} />
                </div>
              </div>
            </article>
          ))}
        </div>
        {p.logosLabel && <Logos label={p.logosLabel} />}
      </div>
    </section>
  );
}
