/* The product of each project, shown as the screen people use. Sample data; words in `shots`. Decorative: the card beside it says the same in text. */
import { shots, type ArtId } from '@/content/pages/case-studies';
import PressWheel from '@/components/graphics/SvgGraphicd7f46cf6';
import { Arch } from './Arch';
import { MORE } from './Screens';
import { List, Tick, Win } from './screen-parts';

function Press() {
  const s = shots.press;
  return <Win t={s.title} m={<><i className="shot-dot" />{s.live}</>} k="shot-press"><div className="shot-cam"><PressWheel /><em>{s.hit}</em></div><List rows={s.rows} hot={2} /></Win>;
}
function Dental() {
  const s = shots.dental;
  return (
    <div className="shot-phone">
      <div className="shot-photo"><svg viewBox="-190 -80 380 330"><path d="M-170 372V900H-88V372ZM88 372V900H170V372Z" fill="#A9C4FF" opacity=".55" /><Arch /></svg></div>
      <p className="shot-score"><span>{s.title}</span><b>{s.score}</b></p>
      <div className="ks-gauge"><i /><i /><i /><i /><i /></div>
      <List rows={s.rows} hot={0} />
    </div>
  );
}
function Ats() {
  const s = shots.ats;
  return <Win t={s.title} m={s.tag} k="shot-crm"><div className="shot-cols">{s.cols.map(([h, a, b], i) => <div key={h}><p>{h}</p><div className={i === 2 ? 'on' : undefined}><b>{a}</b><span>{b}</span></div>{s.more[i].map((m) => <div key={m}><b>{m}</b></div>)}</div>)}</div></Win>;
}
function Market() {
  const s = shots.market;
  const goods = ['M30 62V34l20-12 20 12v28L50 74Z M30 34l20 12 20-12 M50 46v28', 'M34 30h32l-4 44H38Z M40 30v-8h20v8', 'M26 68V44a24 24 0 0 1 48 0v24Z M26 56h48', 'M28 28h44v44H28Z M28 42h44 M42 42v30', 'M50 22a26 26 0 1 0 .1 0 M50 36a12 12 0 1 0 .1 0', 'M24 40l26-16 26 16-26 16Z M24 52l26 16 26-16'];
  return (
    <Win t={s.title} m={<svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" /></svg>} k="shot-market">
      <div className="shot-goods">{goods.map((d, i) => <svg key={d} viewBox="0 0 100 96" className={i === 1 ? 'on' : undefined}><path d={d} /></svg>)}</div>
      <p className="shot-say a">{s.ask}</p><p className="shot-say b">{s.answer}</p>
    </Win>
  );
}
function Payers() {
  const s = shots.payers;
  return <Win t={s.title} m={s.time} k="shot-payers"><ol className="shot-run">{s.rows.map(([a, b]) => <li key={a}><Tick /><span>{a}</span><b>{b}</b></li>)}</ol></Win>;
}
function Clinical() {
  const s = shots.clinical;
  return (
    <Win t={s.title} k="shot-clinical">
      <div className="shot-pair"><p><svg viewBox="0 0 72 32"><rect x="1" y="1" width="70" height="30" rx="15" fill="#fff" stroke="#8FB4FF" /><path d="M36 1h20a15 15 0 0 1 0 30H36Z" fill="#2456DE" /></svg><span>{s.a}</span><b>{s.an}</b></p><p><svg viewBox="0 0 72 32"><circle cx="36" cy="16" r="15" fill="#B7CCFF" /><path d="M36 4v24" stroke="#fff" strokeWidth="2" /></svg><span>{s.b}</span><b>{s.bn}</b></p></div>
      <div className="shot-alert"><b>{s.alert}</b><span>{s.why}</span></div>
      <p className="shot-act">{s.act}</p>
    </Win>
  );
}
function Fit() {
  const s = shots.fit, d = 'M-78 -150C-60 -128 -30 -120 0 -120S60 -128 78 -150L132 -128C120 -80 118 -50 134 -20L128 160H-128L-134 -20C-118 -50 -120 -80 -132 -128Z';
  return (
    <Win t={s.title} k="shot-fit">
      <svg viewBox="-190 -190 380 400" fill="none">{[1.3, 1.15].map((k) => <path key={k} d={d} transform={`scale(${k})`} stroke="#A9C4FF" strokeWidth="2" />)}<path d={d} fill="#2456DE" /><path d="M0 -120V160" stroke="#fff" strokeOpacity=".6" strokeWidth="2" strokeDasharray="7 7" /><path d="M-134 -20H134M-134 -36v32M134 -36v32" stroke="#FFC44D" strokeWidth="6" /></svg>
      <div><List rows={s.rows} hot={0} /><p className="shot-act">{s.act}</p></div>
    </Win>
  );
}
function Orders() {
  const s = shots.orders;
  return (
    <Win t={s.title} k="shot-orders">
      <div className="shot-cal">{s.days.map((d, i) => <b key={i}>{d}</b>)}{Array.from({ length: 28 }, (_, i) => <span key={i} className={i % 7 === 2 ? (i === 16 ? 'on now' : 'on') : undefined}>{i + 1}</span>)}</div>
      <div className="shot-toast"><Tick /><p><b>{s.note}</b><span>{s.sub}</span></p></div>
    </Win>
  );
}
function Portal() {
  const s = shots.portal;
  return (
    <Win t={s.title} k="shot-portal">
      <div className="shot-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" stroke="#DAE5FF" /><circle cx="60" cy="60" r="52" stroke="#2456DE" pathLength="100" strokeDasharray="92 100" transform="rotate(-90 60 60)" /></svg><p><b>{s.score}%</b><span>{s.of}</span></p></div>
      <List rows={s.rows} hot={3} />
    </Win>
  );
}
function Donors() {
  const s = shots.donors;
  return (
    <Win t={s.title} m={s.since} k="shot-donors">
      <div className="shot-gifts">{[24, 30, 28, 38, 44, 40, 54, 62, 58, 74, 86, 100].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      <ol className="shot-time">{s.rows.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ol>
    </Win>
  );
}

const SHOT = { press: Press, dental: Dental, ats: Ats, market: Market, payers: Payers, clinical: Clinical, fit: Fit, orders: Orders, portal: Portal, donors: Donors, ...MORE };
export default function Shot({ id }: { id: ArtId }) { const S = SHOT[id]; return <div className="shot" aria-hidden="true"><S /></div>; }
