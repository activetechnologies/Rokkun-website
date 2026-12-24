/* The shared story page: one entry of src/content/pages/case-stories.ts. An enterprise story opens with the result, a startup story with the product. */
import { caseById, cases } from '@/content/pages/case-studies';
import { words as w, type Story as Entry } from '@/content/pages/case-stories';
import Shot from './Shot';
import { About, AskPop, Banner, Contact, End, Head, Offers, Tech } from './parts';

const no = (i: number) => `0${i + 1}`;

function Result({ s }: { s: Entry }) {
  const now = s.state === 'over' ? w.after : w.now;
  return (
    <section className="sec" id="result">
      <span className="sep" aria-hidden="true" />
      <div className="ks-w">
        <p className="eb ks-nums-e">{w.numbers}</p>
        <dl className="ks-nums" data-n={s.nums.length}>{s.nums.map(([f, t]) => <div key={t} className="st-cell"><dt>{f}</dt><dd>{t}</dd></div>)}</dl>
        <Head eyebrow={w.change} title={s.change.title} />
        <div className="ks-ch">
          <p className="ks-ch-h" aria-hidden="true"><span>{w.before}</span><span>{now}</span></p>
          <ul>{s.change.rows.map(([a, b]) => <li key={a}><p><span className="ks-ch-l">{w.before}</span>{a}</p><p><span className="ks-ch-l">{now}</span>{b}</p></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function How({ s }: { s: Entry }) {
  return (
    <section className="sec st-core" id="how">
      <div className="ks-w">
        <Head eyebrow={s.state === 'over' ? w.howOver : w.how} title={s.how.title} />
        <div className="ks-how">
          <ol>{s.how.steps.map(([n, t], i) => <li key={n}><small>{no(i)}</small><h3><b>{n}</b>{s.by && <span className={s.by[i]}>{w.by[s.by[i]]}</span>}</h3><p>{t}</p></li>)}</ol>
          <figure className="ks-c"><div className="ks-pic"><Shot id={s.id} /></div><figcaption>{w.screen}</figcaption></figure>
        </div>
      </div>
    </section>
  );
}

export default function Story({ s }: { s: Entry }) {
  const item = caseById(s.id), told = cases.filter((c) => c.route), next = told[(told.indexOf(item) + 1) % told.length];
  const rows = [[w.industry, s.sector], ...(s.region ? [[w.region, s.region]] : []), [w.company, item.client === 'startup' ? w.startup : w.enterprise], [w.built, s.built], ...(s.state && s.state !== 'over' ? [[w.stage, w.state[s.state]]] : [])];
  const facts = Object.fromEntries([['client', w.client], ...rows.flatMap(([n, t], i) => [[`n${i + 1}`, n], [`t${i + 1}`, t]])]);
  const parts = [<Result key="r" s={s} />, <How key="h" s={s} />];
  return (
    <main id="main" className="ks">
      <Banner t={{ eyebrow: `${w.eyebrow} · ${item.industry}`, line1: s.line1, line2: s.line2, lead: s.lead, button: w.button }} f={facts} item={item} />
      <About id={s.id} />
      {item.client === 'startup' ? parts.reverse() : parts}
      <Offers item={item} plain={item.client !== 'startup'} />
      <section className="sec" id="built">
        <span className="sep" aria-hidden="true" />
        <div className="ks-w">
          <Head eyebrow={w.made} title={s.made.title} />
          <ol className="ks-3">{s.made.parts.map(([n, t], i) => <li key={n} className="st-cell"><small>{no(i)}</small><h3>{n}</h3><p>{t}</p></li>)}</ol>
        </div>
      </section>
      <Tech t={{ eyebrow: w.tech, title: w.techTitle, layers: s.tech.map(([name, text, is]) => ({ name, text, is })) }} />
      <End t={w.end} item={item} next={next.id} />
      <Contact t={{ eyebrow: w.next, title: s.ask, text: s.askText, button: w.button }} />
      <AskPop items={[item]} />
    </main>
  );
}
