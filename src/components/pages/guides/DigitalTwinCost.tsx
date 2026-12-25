/* The guide "How much does a digital twin cost?". Section order is the page order. Words: src/content/pages/guide-digital-twin-cost.ts. */
import { content as c, questions } from '@/content/pages/guide-digital-twin-cost';
import FaqList from '@/components/shared/FaqList';
import Arrow from '@/components/pages/contact/single/Arrow';
import Enquiry from './Enquiry';
import Payback from './Payback';
import { Head, Src } from './parts';

const at = (n: number) => `${(n / c.price.max) * 100}%`;

function Hero() {
  return (
    <section className="gd-hero" id="top">
      <div className="st-drift" />
      <div className="ab-w">
        <p className="eb">{c.hero.eyebrow}</p>
        <h1>{c.hero.title}</h1>
        <p className="rk-lead st-lead">{c.hero.lead}<Src n={1} /></p>
        <a href="#enquiry" className="btn"><span className="btn-lb">{c.hero.button}</span><Arrow /></a>
        <ul>{c.hero.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
    </section>
  );
}

function Price() {
  return (
    <section className="sec" id="price">
      <div className="ab-w">
        <Head c={c.price} />
        <ul className="gd-sizes">
          {c.price.rows.map((r) => (
            <li key={r.name} className="st-cell">
              <div><h3>{r.name}</h3><p>{r.text}</p></div>
              <div className="gd-rng">
                <p><b>{r.price}</b><Src n={r.source} /><span>{r.time}</span></p>
                <div className="gd-bar" aria-hidden="true"><i style={{ left: at(r.from), width: at(r.to - r.from) }} /></div>
              </div>
            </li>
          ))}
          <li className="gd-axis" aria-hidden="true"><div>{c.price.ticks.map((t) => <span key={t} style={{ left: at(t) }}>{t}</span>)}<small>{c.price.unit}</small></div></li>
        </ul>
        <div className="gd-two">{c.price.notes.map((n) => <div key={n.title}><h3>{n.title}</h3><p>{n.text}{n.source && <Src n={n.source} />}</p></div>)}</div>
      </div>
    </section>
  );
}

function Parts() {
  const p = c.parts, f = p.five;
  return (
    <section className="sec" id="parts">
      <div className="sep" />
      <div className="ab-w">
        <Head c={p} />
        <table className="gd-t gd-t3">
          <thead><tr>{p.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {p.rows.map((r) => (
              <tr key={r.name}><th scope="row">{r.name}</th><td>{r.text}</td><td data-h={p.head[2]}><strong>{r.price}</strong>{r.sources.map((n) => <Src key={n} n={n} />)}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="gd-five">
          <div><h3>{f.title}</h3><p>{f.text}</p><p className="gd-n">{f.example}</p></div>
          <div className="gd-years" aria-hidden="true">
            {f.years.map((y, i) => <div key={y}><span>{i === 0 && <i className="b"><em>{f.build}</em></i>}<i>{i === 0 && <em>{f.upkeep}</em>}</i></span><small>{y}</small></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Drivers() {
  const d = c.drivers;
  return (
    <section className="sec" id="drivers">
      <div className="sep" />
      <div className="ab-w">
        <Head c={d} />
        <table className="gd-t gd-t3 gd-lm">
          <thead><tr>{d.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{d.rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th><td data-h={d.head[1]}>{r.less}</td><td data-h={d.head[2]}>{r.more}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}

function Need() {
  const n = c.need;
  return (
    <section className="sec" id="need">
      <div className="sep" />
      <div className="ab-w">
        <Head c={n} />
        <table className="gd-t gd-t2">
          <thead><tr>{n.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{n.rows.map((r) => <tr key={r.q}><th scope="row">{r.q}</th><td className={r.twin ? 'tw' : undefined}><strong>{r.a}</strong><p>{r.text}</p></td></tr>)}</tbody>
        </table>
        <p className="gd-note">{n.note}</p>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="sec" id="quote">
      <div className="ab-w">
        <Head c={c.quote} />
        <ol className="gd-ask">{c.quote.items.map((x) => <li key={x.q} className="st-cell"><h3>{x.q}</h3><p>{x.why}</p></li>)}</ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="sec rk-faq" id="faq">
      <div className="sep" />
      <div className="ab-w fq-grid">
        <div className="fq-left"><p className="eb">{c.faq.eyebrow}</p><h2 className="h2">{c.faq.title}</h2><p className="fq-intro st-lead">{c.faq.lead}</p></div>
        <FaqList items={questions} />
      </div>
    </section>
  );
}

function Sources() {
  const s = c.sources;
  return (
    <section className="sec gd-sources" id="sources">
      <div className="sep" />
      <div className="ab-w">
        <Head c={s} />
        <ol>{s.items.map((x, i) => <li key={x.by} id={`source-${i + 1}`}>{x.url ? <a className="rk-il" href={x.url} target="_blank" rel="noopener">{x.by}</a> : <b>{x.by}</b>}<p>{x.what}</p></li>)}</ol>
      </div>
    </section>
  );
}

export default function DigitalTwinCost() {
  return <main id="main"><Hero /><Price /><Parts /><Drivers /><Need /><Payback c={c.payback} /><Quote /><Faq /><Sources /><Enquiry c={c.enquiry} guide={c.hero.title} need="Digital twin" /></main>;
}
