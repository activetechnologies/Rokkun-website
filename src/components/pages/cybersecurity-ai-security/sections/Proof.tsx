/* cybersecurity-ai-security · Independent proof: two partners in one section. On a computer a list you pick from beside the sample that belongs to it, on phones and
   tablets rows that open. Words live in src/content/pages/cybersecurity-ai-security.ts (`proof`). Styles: css/pages/cybersecurity-ai-security/proof.css. */
import type { ReactNode } from 'react';
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';
import type { Layout } from '@/components/shared/StudioSection';
import SvgTwRealeb5676b4 from '@/components/graphics/SvgTwRealeb5676b4';
import SvgTmReal472d4f73 from '@/components/graphics/SvgTmReal472d4f73';
import { content, proof } from '@/content/pages/cybersecurity-ai-security';
import { href } from '@/lib/href';
import { ExposureSample, TrustSample } from './ProofSamples';

const c = content.sections;
const [systems, ai] = proof.parts;
const parts = [
  { ...systems, id: 'exposure', site: 'https://threatworx.io', logo: <SvgTwRealeb5676b4 />, sample: <ExposureSample />, to: '#offer-3' },
  { ...ai, id: 'trust', site: 'https://trustmodel.ai', logo: <SvgTmReal472d4f73 />, sample: <TrustSample />, to: href('run-and-scale') },
];
type Part = (typeof parts)[number];

function Words({ p }: { p: Part }) {
  return (
    <>
      <p className="pf-w">{c.proof.inPartnershipWith}<a className="pf-g" href={p.site} target="_blank" rel="noopener" aria-label={p.partner}>{p.logo}</a></p>
      <p>{p.text}</p>
      <p className="pf-y"><small>{proof.youGet}</small>{p.youGet}</p>
    </>
  );
}
const More = ({ p }: { p: Part }) => <a className="stb-l pf-m" href={p.to}><span>{p.link}</span> <b aria-hidden="true">→</b></a>;
const Picture = ({ p }: { p: Part }) => <>{p.sample}<p className="pf-n">{p.note}</p></>;

function Head({ v, children }: { v: Layout; children?: ReactNode }) {
  if (v === 'm') return <div className="hd"><span className="eb rv">{proof.eyebrow}</span><h2 className="h2 kt">{proof.title}</h2><p className="ld rv st-lead">{proof.lead}</p></div>;
  return <div className="pf-lf"><p className="eb" data-rv="">{proof.eyebrow}</p><h2 className="h2" data-rv="">{proof.title}</h2><p className="st-lead" data-rv="">{proof.lead}</p>{children}</div>;
}

export default function Proof({ v }: { v: Layout }) {
  if (v === 'm') {
    return (
      <section className="s wh" id="partners" data-ch={proof.eyebrow}>
        <div className="w">
          <Head v="m" />
          <OpenRows className="rv pf-rows">
            {parts.map((p, i) => (
              <OpenRow key={p.id} group="proof" n={`0${i + 1}`} title={<span id={p.id}>{p.name}</span>} open={!i}>
                <div className="pf-b"><Words p={p} /><More p={p} /></div>
                <div className="pf-s"><Picture p={p} /></div>
              </OpenRow>
            ))}
          </OpenRows>
        </div>
      </section>
    );
  }
  return (
    <section className="sec" id="partners">
      <span className="sep" aria-hidden="true" />
      <div className="wrap pf">
        <Head v="d">
          <ul className="pf-l" data-rv="">
            {parts.map((p, i) => (
              <li key={p.id} id={p.id} className={i ? undefined : 'on'}>
                <button type="button" aria-expanded={!i} aria-controls={`pf-${p.id}`}><small>{`0${i + 1}`}</small><b>{p.name}</b></button>
                <div className="pf-x" id={`pf-${p.id}`}><div className="pf-b"><Words p={p} /><More p={p} /></div></div>
              </li>
            ))}
          </ul>
        </Head>
        <div className="pf-r" data-rv="">
          {parts.map((p, i) => <div key={p.id} className={i ? 'pf-s' : 'pf-s on'}><Picture p={p} /></div>)}
        </div>
      </div>
    </section>
  );
}
