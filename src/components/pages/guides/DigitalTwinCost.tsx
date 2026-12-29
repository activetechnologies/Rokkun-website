/* The guide "How much does a digital twin cost?". Section order is the page order. Words: src/content/pages/guide-digital-twin-cost.ts. */
import { content as c, questions } from '@/content/pages/guide-digital-twin-cost';
import { authorOf } from '@/content/guides/authors';
import Enquiry from './Enquiry';
import { Ask, Bars, Faq, Hero, Sources } from './Guide';
import Payback from './Payback';
import { Head, Src, Words } from './parts';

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
              <tr key={r.name}><th scope="row">{r.name}</th><td>{r.text}</td><td data-h={p.head[2]}><div><strong>{r.price}</strong>{r.sources.map((n) => <Src key={n} n={n} />)}</div></td></tr>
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
          <tbody>{d.rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th><td data-h={d.head[1]}><div>{r.less}</div></td><td data-h={d.head[2]}><div>{r.more}</div></td></tr>)}</tbody>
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
        <p className="gd-note"><Words t={n.note} /></p>
      </div>
    </section>
  );
}

export default function DigitalTwinCost() {
  return (
    <main id="main">
      <Hero c={{ ...c.hero, leadSource: 1 }} author={authorOf['guide-digital-twin-cost']} />
      <Bars c={{ ...c.price, id: 'price' }} />
      <Parts /><Drivers /><Need />
      <Payback c={c.payback} />
      <Ask c={{ ...c.quote, id: 'quote' }} />
      <Faq c={c.faq} items={questions} />
      <Sources c={c.sources} author={authorOf['guide-digital-twin-cost']} />
      <Enquiry c={c.enquiry} guide={c.hero.title} need="Digital twin" />
    </main>
  );
}
