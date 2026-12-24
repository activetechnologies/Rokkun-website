/* Case study for enterprises: result first, then how it works, who decides and how it was rolled out. Words: src/content/pages/case-press-monitoring.ts. */
import { caseById } from '@/content/pages/case-studies';
import { content, tech } from '@/content/pages/case-press-monitoring';
import PressWheel from '@/components/graphics/SvgGraphicd7f46cf6';
import { About, AskPop, Banner, Contact, End, Head, Offers, Tech } from './parts';

const c = content.sections, item = caseById('press');
/** Which of the 100 parts are defective: 15 before, and the first 11 of them after. Spread by hand so no pattern shows. */
const BAD = [7, 23, 38, 41, 55, 62, 76, 84, 90, 99, 14, 3, 29, 36, 68];

function Result() {
  const r = c.result;
  return (
    <section className="sec" id="result">
      <span className="sep" aria-hidden="true" />
      <div className="ks-w ks-two">
        <div>
          <Head eyebrow={r.eyebrow} title={r.title} lead={r.lead} />
          <dl className="ks-kv"><div><dt>{r.f1}</dt><dd>{r.t1}</dd></div><div><dt>{r.f2}</dt><dd>{r.t2}</dd></div></dl>
          <p className="ks-note">{r.note}</p>
        </div>
        <div className="ks-stage" data-parts="" data-s="1">
          <div className="ks-sw" role="group" aria-label={r.eyebrow}>
            <button type="button" aria-pressed="false">{r.before}</button><button type="button" aria-pressed="true">{r.after}</button>
          </div>
          <p className="vh">{r.graphic}</p>
          <div className="ks-100" aria-hidden="true">
            {Array.from({ length: 100 }, (_, i) => { const k = BAD.indexOf(i); return <i key={i} className={k < 0 ? undefined : k < 11 ? 'bad' : 'was'} style={{ transitionDelay: `${(i % 10) * 25 + Math.floor(i / 10) * 25}ms` }} />; })}
          </div>
          <div className="ks-sum" aria-hidden="true">
            <p><b data-a="85" data-b="89">89</b><span>{r.good}</span></p><p className="y"><b data-a="15" data-b="11">11</b><span>{r.bad}</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Screen() {
  const h = c.how, press = [['05', h.clean], ['06', h.clean], ['07', h.dirty], ['08', h.unseen], ['09', h.clean]], zones = [98, 96, 97, 41, 95];
  return (
    <div className="ks-scr">
      <p className="vh">{h.graphic}</p>
      <div aria-hidden="true">
        <p className="ks-scr-h"><b>{h.screen}</b><span>{h.sample}</span></p>
        <div className="ks-scr-m">
          <div className="ks-cam">
            <PressWheel />
            <span className="ks-scan">{h.scan}</span>
            <span className="ks-box"><b>{h.debris}</b></span>
            <span className="ks-stop"><b>{h.stop}</b>{h.stopText}</span>
          </div>
          <ul>{press.map(([n, s], i) => <li key={n} className={i === 2 ? 'on' : undefined}><b>{h.press} {n}</b><span>{s}</span></li>)}</ul>
        </div>
        <div className="ks-zones">{zones.map((z, i) => <p key={z} className={i === 3 ? 'on' : undefined}><span>{h.zone} {i + 1}</span><b>{z}</b></p>)}</div>
      </div>
    </div>
  );
}

function How() {
  const h = c.how;
  return (
    <section className="sec st-core" id="how">
      <div className="ks-w">
        <Head eyebrow={h.eyebrow} title={h.title} lead={h.lead} />
        <div className="ks-play" data-play="" data-s="0">
          <div className="ks-steps" role="tablist" aria-label={h.eyebrow} aria-orientation="vertical">
            {([['n1', 't1'], ['n2', 't2'], ['n3', 't3'], ['n4', 't4']] as const).map(([n, t], i) => (
              <button key={n} type="button" role="tab" id={`ks-t${i}`} aria-selected={i === 0} aria-controls="ks-view" tabIndex={i ? -1 : 0}><small>{`0${i + 1}`}</small><b>{h[n]}</b><span>{h[t]}</span></button>
            ))}
          </div>
          <div id="ks-view" role="tabpanel" aria-labelledby="ks-t0"><Screen /></div>
        </div>
      </div>
    </section>
  );
}

function Control() {
  const k = c.control;
  return (
    <section className="sec" id="control">
      <span className="sep" aria-hidden="true" />
      <div className="ks-w">
        <Head eyebrow={k.eyebrow} title={k.title} lead={k.lead} />
        <table className="ks-tab">
          <thead><tr><th scope="col">{k.hAction}</th><th scope="col">{k.hOwner}</th><th scope="col">{k.hHow}</th></tr></thead>
          <tbody>{([1, 2, 3] as const).map((i) => <tr key={i}><th scope="row">{k[`a${i}`]}</th><td data-l={k.hOwner}><b>{k[`o${i}`]}</b></td><td data-l={k.hHow}>{k[`h${i}`]}</td></tr>)}</tbody>
        </table>
        <p className="ks-say">{k.say} <span>{k.sayText}</span></p>
      </div>
    </section>
  );
}

export default function PressStory() {
  const o = c.rollout;
  return (
    <main id="main" className="ks">
      <Banner t={c.top} f={c.facts} item={item} />
      <About id="press" />
      <Result />
      <How />
      <Control />
      <Offers item={item} />
      <Tech t={tech} />
      <section className="sec" id="rollout">
        <span className="sep" aria-hidden="true" />
        <div className="ks-w">
          <Head eyebrow={o.eyebrow} title={o.title} lead={o.lead} />
          <ol className="ks-3 line">{([1, 2, 3] as const).map((i) => <li key={i} className="st-cell"><small>{`0${i}`}</small><h3>{o[`n${i}`]}</h3><p>{o[`t${i}`]}</p></li>)}</ol>
          <p className="ks-note ks-honest">{o.note}</p>
        </div>
      </section>
      <End t={c.end} item={item} next="dental" />
      <Contact t={c.contact} />
      <AskPop items={[item]} />
    </main>
  );
}
