/* The locked Why Rokkun block (skill rokkun-why-rokkun-block): only the heading and the four points belong to the page. */
import { shared } from '@/content/industries/shared';
import { Sep, Tick } from './parts';

const FIGURES = [
  { to: 19, after: ' yrs', unit: 'yrs', label: 'software and data engineering' },
  { to: 100, after: '+', unit: '+', label: 'engineers, 40+ in AI' },
  { to: 37, after: ' mo', unit: 'mo', label: 'average engagement' },
];
const RATING = { value: '9.2', out: '10', label: 'rated by our clients' };

export default function Why({ heading, points }: { heading: string; points: { title: string; text: string }[] }) {
  const s = shared.why;
  return (
    <section className="sec rkw" id="rokkun">
      <Sep />
      <div className="wrap">
        <div className="rkw-head"><p className="eb">{s.eyebrow}</p><h2 className="h2">{heading}</h2></div>
        <ol className="rkw-cols">{points.map((p, i) => <li key={p.title}><span className="rkw-n">0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></li>)}</ol>
        <div className="rkw-proof">
          {FIGURES.map((f) => <div key={f.to} className="rkw-c"><b><i data-to={f.to} style={{ fontStyle: 'normal' }}>{f.to}</i>{f.after}</b><span>{f.label}</span></div>)}
          <div className="rkw-c"><b>{`${RATING.value} / ${RATING.out}`}</b><span>{RATING.label}</span></div>
          <div className="rkw-c"><b>ISO</b><span>9001 and 27001</span></div>
        </div>
        <div className="rcp"><div className="rcp-p">
          <div className="rcp-h">{s.receipt}</div>
          <ul className="rcp-i">{points.map((p) => <li key={p.title}><Tick /><div><b>{p.title}</b><span>{p.text}</span></div></li>)}</ul>
          <div className="trk">
            <p className="trk-h"><span>{s.record}</span><b>{s.recordTitle}</b></p>
            <div className="trk-g">
              {FIGURES.map((f) => <div key={f.to}><b>{f.to}<em>{f.unit}</em></b><span>{f.label}</span></div>)}
              <div><b>{RATING.value}<em>{`/${RATING.out}`}</em></b><span>{RATING.label}</span></div>
            </div>
            <div className="trk-iso"><b>{s.iso}</b><span>{s.isoText}</span></div>
          </div>
          <div className="rcp-t"><span>{s.accountable}</span><b>{s.accountableAnswer}</b></div>
        </div></div>
      </div>
    </section>
  );
}
