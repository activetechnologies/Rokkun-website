/* our-story · mobile · section "clients": two kinds of client, each with a row of logos that drifts by on its own. Words live in src/content/pages/our-story.ts. */
import type { ComponentType, CSSProperties } from 'react';
import { href } from '@/lib/href';
import { content } from '@/content/pages/our-story';
import SvgPG2d4a3556 from '@/components/graphics/SvgPG2d4a3556';
import SvgITCLimited3fe1b875 from '@/components/graphics/SvgITCLimited3fe1b875';
import SvgAsterDMHealthcarea1ee5a21 from '@/components/graphics/SvgAsterDMHealthcarea1ee5a21';
import SvgHAgenDazs02ec1053 from '@/components/graphics/SvgHAgenDazs02ec1053';
import SvgGovernmentOfOntario4fe8ee8f from '@/components/graphics/SvgGovernmentOfOntario4fe8ee8f';
import SvgBusinessSweden075dd515 from '@/components/graphics/SvgBusinessSweden075dd515';
import SvgWWF30b0c089 from '@/components/graphics/SvgWWF30b0c089';
import SvgDeccanHeraldb0aa0dc6 from '@/components/graphics/SvgDeccanHeraldb0aa0dc6';
import SvgCRED3fae04dd from '@/components/graphics/SvgCRED3fae04dd';
import SvgOverjet6f79680b from '@/components/graphics/SvgOverjet6f79680b';
import SvgNoodleAi25bd25e8 from '@/components/graphics/SvgNoodleAi25bd25e8';
import SvgSmiloAif6adf8ed from '@/components/graphics/SvgSmiloAif6adf8ed';
import SvgParkLensc1cb9a32 from '@/components/graphics/SvgParkLensc1cb9a32';
import SvgMoneyAdvisor52c27674 from '@/components/graphics/SvgMoneyAdvisor52c27674';
import SvgHelius6f2ac6ef from '@/components/graphics/SvgHelius6f2ac6ef';
import SvgCabstart0f48b7a4 from '@/components/graphics/SvgCabstart0f48b7a4';

const c = content.sections.clients;

/** Logo and its height on desktop; phones show it at two thirds. */
type Logo = [ComponentType, number];

const companies: Logo[] = [
  [SvgPG2d4a3556, 40],
  [SvgITCLimited3fe1b875, 58],
  [SvgAsterDMHealthcarea1ee5a21, 34],
  [SvgHAgenDazs02ec1053, 54],
  [SvgGovernmentOfOntario4fe8ee8f, 28],
  [SvgBusinessSweden075dd515, 64],
  [SvgWWF30b0c089, 58],
  [SvgDeccanHeraldb0aa0dc6, 42],
];
const startups: Logo[] = [
  [SvgCRED3fae04dd, 40],
  [SvgOverjet6f79680b, 22],
  [SvgNoodleAi25bd25e8, 30],
  [SvgSmiloAif6adf8ed, 40],
  [SvgParkLensc1cb9a32, 30],
  [SvgMoneyAdvisor52c27674, 22],
  [SvgHelius6f2ac6ef, 30],
  [SvgCabstart0f48b7a4, 26],
];

const groups = [
  { question: c.whereWillAIPay, title: c.growingCompaniesAndEnterprises, text: c.aITransformationInStages, link: href('ai-strategy'), label: c.forEnterprises, logos: companies },
  { question: c.whatWillItTake, title: c.techStartups, text: c.aIAndProductEngineering, link: href('ai-engineering'), label: c.forTechStartups, logos: startups },
];

const industries: [string, string?][] = [
  [c.realEstate, href('industry-real-estate')], [c.fintech, href('industry-fintech')], [c.healthcare, href('industry-healthcare')],
  [c.supplyChain], [c.manufacturing, href('industry-manufacturing')], [c.saaSAndAI],
];

function Row({ logos, copy }: { logos: Logo[]; copy?: boolean }) {
  return (
    <ul aria-label={copy ? undefined : c.amongTheCompaniesWe} aria-hidden={copy}>
      {logos.map(([Logo, h], i) => <li key={i} style={{ '--h': `${Math.round(h * 0.68)}px` } as CSSProperties}><Logo /></li>)}
    </ul>
  );
}

export default function Clients() {
  return (
    <section className="ab-band os-band" id="clients">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{c.whoWeWorkWith}</span>
            <h2 className="ab-h2 h2">{c.techStartupsAndGrowing}</h2>
          </div>
          <p className="ab-intro st-lead">{c.theSameEngineersAnd}</p>
        </div>
        {groups.map((g) => (
          <article className="sm-cl" key={g.title} data-rv="">
            <p className="q">{g.question}</p>
            <h3>{g.title}</h3>
            <p className="d">{g.text}</p>
            <a className="ab-lk" href={g.link}><span>{g.label}</span> <b aria-hidden="true">{'→'}</b></a>
            <div className="sm-mq"><Row logos={g.logos} /><Row logos={g.logos} copy /></div>
          </article>
        ))}
        <div className="cw-in" data-rv="">
          <span className="cw-il">{c.industriesWeKnowBest}</span>
          <ul>{industries.map(([name, link]) => <li key={name}>{link ? <a className="rk-il" href={link}>{name}</a> : name}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
