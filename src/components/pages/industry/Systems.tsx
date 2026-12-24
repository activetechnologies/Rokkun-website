/* The systems we connect to, with lines drawn to the assistant by industry.js, and the data laws by country. */
import type { CSSProperties } from 'react';
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import type { IndustryGraphics } from '@/components/graphics/industries/types';
import { href } from '@/lib/href';
import { Head, MoreLink, Sep } from './parts';

export default function Systems({ c, data, icons }: { c: IndustryContent['systems']; data: IndustryContent['data']; icons: IndustryGraphics['systems'] }) {
  const s = shared.systems;
  const side = (from: number) => (
    <ul>{c.items.slice(from, from + 3).map((x, i) => <li key={x.name}><svg viewBox="0 0 32 32" aria-hidden="true">{icons[from + i]}</svg><div><h3>{x.name}</h3><p>{x.text}</p></div></li>)}</ul>
  );
  return (
    <section className="sec grey" id="systems">
      <Sep />
      <div className="wrap">
        <Head eyebrow={c.eyebrow} heading={s.heading} intro={c.intro} />
        <div className="sg" id="sg">
          <svg className="sg-l" aria-hidden="true" />
          {side(0)}
          <div className="sg-c"><div><p className="sg-t">{s.assistant}</p><ol>{s.steps.map((x) => <li key={x}>{x}</li>)}</ol></div></div>
          {side(3)}
        </div>
        <div className="sy-l" id="data"><h3 className="h2">{data.heading}</h3><p className="st-lead">{data.intro}</p></div>
        <ul className="lw" style={{ '--c': data.laws.length } as CSSProperties} data-st="">
          {data.laws.map((l) => <li key={l.region} className="st-cell"><h3>{l.law}</h3><p className="hc-lbl">{l.region}</p><p>{l.text}</p></li>)}
        </ul>
        <div className="sy-f"><p>{s.note}</p><div><MoreLink to={href('private-and-sovereign-ai')}>{s.sovereign}</MoreLink><MoreLink to={href('trust-and-security')}>{s.trust}</MoreLink></div></div>
      </div>
    </section>
  );
}
