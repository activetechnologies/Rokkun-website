/* Case study for startups: the product first, then the numbers, the build in layers, the decisions and what runs today. Words: src/content/pages/case-dental-screening.ts. */
import { caseById } from '@/content/pages/case-studies';
import { content, tech } from '@/content/pages/case-dental-screening';
import { Arch } from './Arch';
import { About, AskPop, Banner, Contact, End, Head, Offers, Tech } from './parts';

const c = content.sections, item = caseById('dental');

function Phone() {
  const p = c.product, signs = [[p.s1, p.look], [p.s2, p.low], [p.s3, p.low], [p.s4, p.low]];
  return (
    <div className="ks-ph-w">
      <p className="vh">{p.graphic}</p>
      <div className="ks-ph" aria-hidden="true">
        <div className="ks-ph-v">
          <svg viewBox="-190 -80 380 470"><path d="M-170 372V900H-88V372ZM88 372V900H170V372Z" fill="#A9C4FF" opacity=".55" /><Arch /></svg>
          <span className="ks-ph-l" /><span className="ks-ph-c">{p.camera}</span><span className="ks-ph-k">{p.checking}</span>
        </div>
        <div className="ks-ph-r">
          <p><span>{p.report}</span><b>{p.score}</b></p>
          <div className="ks-gauge"><i /><i /><i /><i /><i /></div>
          <ul>{signs.map(([s, v], i) => <li key={s} className={i ? undefined : 'on'}><span>{s}</span><b>{v}</b></li>)}</ul>
          <small>{p.footer}</small>
        </div>
        <i className="ks-ph-b" />
      </div>
    </div>
  );
}

export default function DentalStory() {
  const p = c.product, n = c.numbers, b = c.build, d = c.calls, v = c.live, L = [b.l1, b.l2, b.l3, b.l4, b.l5];
  return (
    <main id="main" className="ks">
      <Banner t={c.top} f={c.facts} item={item} />
      <About id="dental" />
      <section className="sec st-core" id="product">
        <div className="ks-w">
          <Head eyebrow={p.eyebrow} title={p.title} />
          <div className="ks-play ks-app" data-play="" data-s="0">
            <div className="ks-steps" role="tablist" aria-label={p.eyebrow} aria-orientation="vertical">
              {([1, 2, 3] as const).map((i) => (
                <button key={i} type="button" role="tab" id={`ks-t${i - 1}`} aria-selected={i === 1} aria-controls="ks-view" tabIndex={i === 1 ? 0 : -1}><small>{`0${i}`}</small><b>{p[`n${i}`]}</b><span>{p[`t${i}`]}</span></button>
              ))}
            </div>
            <div id="ks-view" role="tabpanel" aria-labelledby="ks-t0"><Phone /></div>
          </div>
        </div>
      </section>
      <section className="sec" id="build">
        <div className="ks-w">
          <dl className="ks-nums">{([1, 2, 3] as const).map((i) => <div key={i} className="st-cell"><dt>{n[`f${i}`]}</dt><dd>{n[`t${i}`]}</dd></div>)}</dl>
          <Head eyebrow={b.eyebrow} title={b.title} lead={b.lead} />
          <p className="vh">{b.graphic}</p>
          <ol className="ks-lay">
            {([1, 2, 3, 4, 5] as const).map((i) => (
              <li key={i}>
                <div className="ks-lay-g" aria-hidden="true">{L.slice(0, i).reverse().map((l, k) => <i key={l} className={k ? undefined : 'new'}>{l}</i>)}</div>
                <small>{`0${i}`}</small><h3>{b[`n${i}`]}</h3><p>{b[`t${i}`]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Offers item={item} />
      <Tech t={tech} />
      <section className="sec" id="decisions">
        <span className="sep" aria-hidden="true" />
        <div className="ks-w">
          <Head eyebrow={d.eyebrow} title={d.title} />
          <ol className="ks-calls">
            {([1, 2, 3] as const).map((i) => (
              <li key={i}>
                <div className="yes"><small>{d.we}</small><h3>{d[`a${i}`]}</h3></div>
                <div className="no"><small>{d.not}</small><p>{d[`b${i}`]}</p></div>
                <div className="so"><small>{d.why}</small><p>{d[`c${i}`]}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sec" id="today">
        <span className="sep" aria-hidden="true" />
        <div className="ks-w">
          <Head eyebrow={v.eyebrow} title={v.title} lead={v.lead} />
          <div className="ks-3 ks-live">{(['a', 'b', 'c'] as const).map((k) => <div key={k} className="st-cell"><h3>{v[k]}</h3><ul>{([1, 2, 3] as const).map((i) => <li key={i}>{v[`${k}${i}`]}</li>)}</ul></div>)}</div>
        </div>
      </section>
      <End t={c.end} item={item} next="press" />
      <Contact t={c.contact} />
      <AskPop items={[item]} />
    </main>
  );
}
