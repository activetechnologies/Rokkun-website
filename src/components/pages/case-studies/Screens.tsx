/* More product screens, as in Shot.tsx: sample data, words in `shots`. */
import { shots } from '@/content/pages/case-studies';
import { List, Tick, Win } from './screen-parts';

const Toast = ({ a, b }: { a: string; b: string }) => <div className="shot-toast"><Tick /><p><b>{a}</b><span>{b}</span></p></div>;
const n = (k: number) => Array.from({ length: k }, (_, i) => i);

function Email() {
  const s = shots.email;
  return <Win t={s.title} m={<><i className="shot-dot" />{s.tag}</>} k="shot-email"><div className="shot-gifts">{[12, 20, 34, 40, 38, 46, 58, 72, 100, 84, 52, 30].map((h, i) => <i key={i} style={{ height: `${h}%` }} className={i === 8 ? 'on' : undefined} />)}</div><List rows={s.rows} /><Toast a={s.note} b={s.sub} /></Win>;
}
function Cash() {
  const s = shots.cash;
  return (
    <Win t={s.title} m={s.tag} k="shot-cash">
      <p className="shot-key"><span>{s.inn}</span><span>{s.out}</span></p>
      <div className="shot-flow">{s.bars.map(([a, b], i) => <p key={i}><i style={{ height: `${a}%` }} /><i style={{ height: `${b}%` }} className={b > a ? 'hot' : undefined} /></p>)}</div>
      <List rows={s.rows} />
    </Win>
  );
}
function Leads() {
  const s = shots.leads, wave = [10, 22, 34, 18, 40, 28, 14, 36, 24, 42, 20, 32, 12, 26, 38, 16, 30, 22, 10, 28, 36, 14];
  return (
    <Win t={s.title} m={s.tag} k="shot-leads">
      <p className="shot-kit">{s.kit.map((k) => <span key={k}>{k}</span>)}</p>
      <p className="shot-you">{s.say}</p>
      <div className="shot-call"><b>{s.call}</b><svg viewBox="0 0 176 48">{wave.map((h, i) => <path key={i} d={`M${i * 8 + 4} ${24 - h / 2}v${h}`} />)}</svg><span>{s.time}</span></div>
      <ol className="shot-run">{s.rows.map(([a, b]) => <li key={a}><Tick /><span>{a}</span><b>{b}</b></li>)}</ol>
    </Win>
  );
}
function Demand() {
  const s = shots.demand;
  return (
    <Win t={s.title} m={s.tag} k="shot-demand">
      <div className="shot-map"><svg viewBox="0 0 420 220" preserveAspectRatio="none"><path d="M0 55H420M0 110H420M0 165H420" stroke="#E3EAF6" /><path d="M170 128C250 104 330 50 420 18V196C330 176 250 148 170 128Z" fill="#DAE5FF" /><path d="M170 128C250 112 330 76 420 58V146C330 142 250 136 170 128Z" fill="#A9C4FF" /><path d="M0 150L44 132L88 146L130 118L170 128" fill="none" stroke="#143DB2" strokeWidth="4" /><path d="M170 128C250 120 330 106 420 96" fill="none" stroke="#143DB2" strokeWidth="4" strokeDasharray="8 8" /></svg><em>{s.now}</em></div>
      <List rows={s.rows} />
    </Win>
  );
}
function Audit() {
  const s = shots.audit, look = [19, 38, 52];
  return (
    <Win t={s.title} m={s.tag} k="shot-audit">
      <svg className="shot-ledger" viewBox="0 0 400 166">{n(70).map((i) => <path key={i} d={`M${(i % 14) * 29} ${Math.floor(i / 14) * 34}h23v28h-23Z`} fill={look.includes(i) ? '#FFC44D' : i > 60 ? '#EAF0FF' : '#B7CCFF'} />)}</svg>
      <List rows={s.rows} hot={1} />
    </Win>
  );
}
function Astro() {
  const s = shots.astro, at = (a: number, r: number) => `${(200 + Math.cos(a) * r).toFixed(1)} ${(104 + Math.sin(a) * r).toFixed(1)}`;
  const planets = [[0.3, 58, 9], [1.4, 44, 6], [2.5, 60, 7], [3.9, 50, 11], [4.4, 60, 6]];
  return (
    <Win t={s.title} m={s.tag} k="shot-astro">
      <svg className="shot-sky" viewBox="0 0 400 208"><circle cx="200" cy="104" r="92" fill="#DAE5FF" /><circle cx="200" cy="104" r="74" fill="#fff" />{n(12).map((i) => <path key={i} d={`M${at((i * Math.PI) / 6, 28)}L${at((i * Math.PI) / 6, 92)}`} stroke="#8FB4FF" strokeWidth="2" />)}<circle cx="200" cy="104" r="28" fill="#2456DE" />{planets.map(([a, r, d], i) => { const [x, y] = at(a, r).split(' '); return <circle key={a} cx={x} cy={y} r={d} fill={i === 3 ? '#FFC44D' : '#143DB2'} />; })}</svg>
      <p className="shot-me">{s.ask}</p>
      <p className="shot-you">{s.reply}</p>
    </Win>
  );
}
function Ride() {
  const s = shots.ride, heat = [[2, 1, 1], [3, 1, 2], [2, 2, 3], [3, 2, 4], [4, 2, 2], [3, 3, 2], [1, 2, 1], [5, 1, 1], [4, 3, 1]], c = ['', '#DAE5FF', '#B7CCFF', '#8FB4FF', '#2456DE'];
  return (
    <Win t={s.title} m={s.tag} k="shot-ride">
      <div className="shot-map"><svg viewBox="0 0 420 250" preserveAspectRatio="xMidYMid slice"><path d="M0 0H420V250H0Z" fill="#F1F5FF" />{heat.map(([x, y, k]) => <path key={`${x}${y}`} d={`M${x * 60 + 4} ${y * 60 - 26}h52v52h-52Z`} fill={c[k]} />)}<path d="M0 30H420M0 90H420M0 150H420M0 210H420M60 0V250M120 0V250M180 0V250M240 0V250M300 0V250M360 0V250" stroke="#fff" strokeWidth="8" /><path d="M60 210H180V150H206" fill="none" stroke="#143DB2" strokeWidth="4" /><path d="M48 198h24v24H48Z" fill="#143DB2" /></svg><em>{s.hot}</em></div>
      <List rows={s.rows} />
    </Win>
  );
}
function Cloud() {
  const s = shots.cloud;
  return <Win t={s.title} k="shot-cloud"><p className="shot-me">{s.ask}</p><p className="shot-k">{s.plan}</p><ul className="shot-l">{s.rows.map(([a, b]) => <li key={a}><span>{a}</span><b>+ {b}</b></li>)}</ul><p className="shot-act">{s.act}</p></Win>;
}
function Rent() {
  const s = shots.rent;
  return <Win t={s.title} m={s.tag} k="shot-rent"><div className="shot-months">{s.months.map((m, i) => <p key={m} className={i < 4 ? 'ok' : i === 4 ? 'now' : undefined}><b>{m}</b><span>{i < 4 ? s.paid : i === 4 ? s.due : ''}</span></p>)}</div><List rows={s.rows} /></Win>;
}
function Property() {
  const s = shots.property;
  return <Win t={s.title} m={s.tag} k="shot-prop"><p className="shot-you">{s.say}</p><p className="shot-me">{s.reply}</p><ol className="shot-run">{s.rows.map(([a, b]) => <li key={a}><Tick /><span>{a}</span><b>{b}</b></li>)}</ol><p className="shot-act">{s.act}</p></Win>;
}
/** A made-up pattern with the three corner marks of a QR code. It is not a code and scans to nothing. */
function Code() {
  const eye = (x: number, y: number) => <path key={`${x}-${y}`} d={`M${x} ${y}h7v7h-7ZM${x + 1} ${y + 1}v5h5v-5ZM${x + 2} ${y + 2}h3v3h-3Z`} fillRule="evenodd" />;
  const dots = n(441).filter((i) => { const x = i % 21, y = Math.floor(i / 21); return !(x < 8 && y < 8) && !(x > 12 && y < 8) && !(x < 8 && y > 12) && (x * 7 + y * 11 + x * y * 3) % 5 < 2; });
  return <svg className="shot-code" viewBox="0 0 21 21">{eye(0, 0)}{eye(14, 0)}{eye(0, 14)}<path d={dots.map((i) => `M${i % 21} ${Math.floor(i / 21)}h1v1h-1Z`).join('')} /></svg>;
}
function Medical() {
  const s = shots.medical;
  return <div className="shot-phone shot-med"><div className="shot-photo"><Code /></div><div className="shot-alert"><span>{s.red}</span><b>{s.what}</b></div><List rows={s.rows} /></div>;
}
function Checks() {
  const s = shots.checks;
  return <Win t={s.title} m={s.tag} k="shot-checks"><ol className="shot-run">{s.rows.map(([a, b], i) => <li key={a} className={i === 3 ? 'hot' : undefined}>{i === 3 ? <i className="shot-flag">!</i> : <Tick />}<span>{a}</span><b>{b}</b></li>)}</ol></Win>;
}
function Parking() {
  const s = shots.parking, free = [3, 9, 11];
  return (
    <Win t={s.title} m={s.tag} k="shot-park">
      <svg viewBox="0 0 420 270"><path d="M0 0H420V270H0Z" fill="#F1F5FF" />{n(12).map((i) => { const x = 18 + (i % 6) * 65, y = i < 6 ? 14 : 164, on = i === 9; return <g key={i}><path d={`M${x} ${y}h60v92h-60Z`} fill={on ? '#FFC44D' : '#fff'} stroke="#C9D9FF" strokeWidth="2" />{!free.includes(i) && <><rect x={x + 13} y={y + 14} width="34" height="64" rx="10" fill={i % 4 === 1 ? '#8FB4FF' : '#2456DE'} /><path d={`M${x + 18} ${y + 30}h24v10h-24ZM${x + 18} ${y + 60}h24v7h-24Z`} fill="#DCE9FF" /></>}</g>; })}<path d="M0 135H243V158" fill="none" stroke="#143DB2" strokeWidth="4" strokeDasharray="10 8" /></svg>
      <div className="shot-bar"><b>{s.free}</b><p className="shot-act">{s.act}</p></div>
    </Win>
  );
}
function Uni() {
  const s = shots.uni;
  return (
    <Win t={s.title} m={s.tag} k="shot-uni">
      <div className="shot-map"><svg viewBox="0 0 420 220" preserveAspectRatio="none"><path d="M0 55H420M0 110H420M0 165H420" stroke="#E3EAF6" /><path d="M280 0H420V220H280Z" fill="#F1F5FF" /><path d="M0 170L70 150L140 158L210 120L280 100" fill="none" stroke="#2456DE" strokeWidth="4" /><path d="M280 100L350 70L420 42" fill="none" stroke="#2456DE" strokeWidth="4" strokeDasharray="8 8" /><path d="M0 190L70 184L140 172L210 170L280 160L420 140" fill="none" stroke="#A9C4FF" strokeWidth="3" /></svg><em>{s.now}</em></div>
      <List rows={s.rows} hot={2} />
    </Win>
  );
}
function Care() {
  const s = shots.care;
  return <Win t={s.title} k="shot-care"><ul>{s.rows.map(([a, b, c], i) => <li key={a} className={i ? undefined : 'on'}><i>{a[0]}</i><p><b>{a}</b><span>{b}</span></p><p>{c}</p></li>)}</ul></Win>;
}
function Billboard() {
  const s = shots.billboard;
  return (
    <Win t={s.title} m={<><i className="shot-dot" />{s.tag}</>} k="shot-bill">
      <div className="shot-map"><svg viewBox="0 0 420 240" preserveAspectRatio="xMidYMid slice"><path d="M0 0H420V240H0Z" fill="#DCE9FF" /><path d="M0 200H420V240H0Z" fill="#8FB4FF" /><path d="M20 200V120H70V200M330 200V90H400V200" fill="#C3D5FF" /><path d="M196 130h12v70h-12ZM222 130h12v70h-12Z" fill="#143DB2" /><path d="M90 30H340V136H90Z" fill="#143DB2" /><path d="M98 38H332V128H98Z" fill="#2456DE" />{[40, 150, 290].map((x, i) => <g key={x}><path d={`M${x} 206h58v18h-58ZM${x + 12} 194h32v12h-32Z`} fill={i === 1 ? '#fff' : '#2456DE'} />{i === 1 && <path d={`M${x - 8} 186h74v44h-74Z`} fill="none" stroke="#FFC44D" strokeWidth="4" />}</g>)}</svg><b className="shot-ad">{s.ad}</b></div>
      <List rows={s.rows} />
    </Win>
  );
}
function Invoice() {
  const s = shots.invoice;
  return (
    <div className="shot-inv">
      <div className="shot-paper"><b>{s.doc}</b><svg viewBox="0 0 180 300"><path d="M0 20H90M0 34H60M0 96H180M0 122H150M0 148H164M0 174H132" stroke="#C9D9FF" strokeWidth="6" /><path d="M104 14h72v28h-72ZM84 214h92v36H84Z" fill="#FFF1CF" stroke="#FFC44D" strokeWidth="2" /><path d="M112 32c6-10 8-10 9 0s7-8 10-2 6-10 9 0 8-6 12 0 8-10 14-2M94 238c5-14 10-14 10 0s8-12 13-4 8-10 13 2 8-14 14-4 8 6 18-2" fill="none" stroke="#143DB2" strokeWidth="2.5" /></svg></div>
      <Win t={s.title}><List rows={s.rows} hot={3} /></Win>
    </div>
  );
}
function Hotel() {
  const s = shots.hotel;
  return <Win t={s.title} m={s.tag} k="shot-hotel"><div className="shot-rooms">{n(12).map((i) => <b key={i} className={i === 6 ? 'hot' : i === 2 || i === 9 ? 'mid' : undefined}>{301 + i}</b>)}</div><p className="shot-note">{s.hot}</p><List rows={s.rows} /></Win>;
}
function Debt() {
  const s = shots.debt;
  return <Win t={s.title} k="shot-debt"><div className="shot-you"><svg viewBox="0 0 160 84"><path d="M0 0H160V84H0Z" fill="#C9D9FF" /><path d="M36 10H124V84H36Z" fill="#fff" /><path d="M46 24H90M46 38H114M46 50H106M46 62H98" stroke="#8FB4FF" strokeWidth="5" /></svg>{s.say}</div><Toast a={s.note} b={s.sub} /><List rows={s.rows} /></Win>;
}
function Cv() {
  const s = shots.cv;
  return (
    <div className="shot-inv">
      <div className="shot-paper"><b>{s.cv}</b><svg viewBox="0 0 180 300"><path d="M0 0H44V44H0Z" fill="#B7CCFF" /><path d="M58 12H150M58 30H120" stroke="#C9D9FF" strokeWidth="8" /><path d="M0 76H180M0 120H150M0 142H168M0 190H140M0 212H172M0 256H120" stroke="#DAE5FF" strokeWidth="6" /><path d="M0 98H132M0 168H160M0 234H110" stroke="#FFC44D" strokeWidth="14" /></svg></div>
      <Win t={s.title} m={s.tag}><ol className="shot-run">{s.rows.map(([a, b]) => <li key={a}><Tick /><p><span>{a}</span><b>{b}</b></p></li>)}</ol></Win>
    </div>
  );
}
function Music() {
  const s = shots.music;
  return <Win t={s.title} m={s.tag} k="shot-music"><div className="shot-wave">{n(44).map((i) => <i key={i} className={i < 17 ? 'on' : undefined} style={{ height: `${22 + Math.abs(Math.sin(i * 0.9) * 48 + Math.sin(i * 0.37) * 28)}%` }} />)}</div><List rows={s.rows} hot={1} /><p className="shot-act">{s.act}</p></Win>;
}
function Nurse() {
  const s = shots.nurse;
  return <Win t={s.title} m={s.tag} k="shot-nurse"><List rows={s.rows} /><Toast a={s.note} b={s.sub} /></Win>;
}
function Wash() {
  const s = shots.wash, jobs = [[[1, 3], [4, 6]], [[1, 2], [2, 4], [5, 7]], [[2, 4], [5, 7]], [[1, 4], [5, 6]]];
  return (
    <Win t={s.title} m={s.next} k="shot-wash">
      <div className="shot-day"><p><b />{s.hours.map((h) => <span key={h}>{h}</span>)}</p>{s.bays.map((b, i) => <p key={b}><b>{b}</b>{jobs[i].map(([a, z], k) => <i key={a} style={{ gridColumn: `${a + 1}/${z + 1}` }} className={k % 2 ? 'b' : undefined}>{i === 0 && k === 0 ? s.job : ''}</i>)}{i === 2 && <i className="now" style={{ gridColumn: '5/6' }} />}</p>)}</div>
    </Win>
  );
}

function Desk() {
  const s = shots.desk, icons = ['M8 4h11l5 5v19H8Z M19 4v5h5', 'M6 25c5-12 9-16 11-14s-7 11-3 11 5-7 8-7 0 6 4 6', 'M6 8h20v18H6Z M6 13h20 M11 5v5 M21 5v5', 'M16 6a5 5 0 1 0 .1 0 M6 26c1-7 5-9 10-9s9 2 10 9', 'M5 8h22v16H5Z M5 9l11 9 11-9', 'M11 8a4 4 0 1 0 .1 0 M21 8a4 4 0 1 0 .1 0 M4 25c0-5 3-7 7-7s7 2 7 7 M18 19c5-2 10 0 10 6'];
  return (
    <Win t={s.title} k="shot-desk">
      <div className="shot-apps">{s.apps.map((a, i) => <p key={a}><svg viewBox="0 0 32 32"><path d={icons[i]} /></svg><span>{a}</span></p>)}</div>
      <p className="shot-me">{s.ask}</p>
      <ol className="shot-run">{s.rows.map(([a, b]) => <li key={a}><Tick /><span>{a}</span><b>{b}</b></li>)}</ol>
      <div className="shot-bar"><span>{s.left}</span><p className="shot-act">{s.act}</p></div>
    </Win>
  );
}
function Pay() {
  const s = shots.pay;
  return <Win t={s.title} m={<b className="shot-paid">{s.tag}</b>} k="shot-pay"><p className="shot-sum">{s.sum}</p><div className="shot-ways">{s.ways.map((x, i) => <span key={x} className={i ? undefined : 'on'}>{x}</span>)}</div><ol className="shot-run">{s.rows.map(([a, b]) => <li key={a}><Tick /><span>{a}</span><b>{b}</b></li>)}</ol></Win>;
}
function Coal() {
  const s = shots.coal, bids = [22, 30, 36, 44, 50, 58, 64, 76, 88, 100];
  return <Win t={s.title} m={<><i className="shot-dot" />{s.tag}</>} k="shot-coal"><p className="shot-lot">{s.lot}</p><div className="shot-gifts">{bids.map((h, i) => <i key={h} style={{ height: `${h}%` }} className={i === 9 ? 'on' : undefined} />)}</div><List rows={s.rows} hot={0} /></Win>;
}
function Coach() {
  const s = shots.coach;
  return <div className="shot-phone shot-coach"><p className="shot-score"><b>{s.title}</b><span>{s.tag}</span></p><div className="shot-kit">{s.kit.map((x) => <span key={x}>{x}</span>)}</div><List rows={s.rows} hot={1} /><p className="shot-you">{s.say}</p><p className="shot-me">{s.reply}</p></div>;
}
function Supply() {
  const s = shots.supply;
  return (
    <Win t={s.title} m={s.tag} k="shot-supply">
      <div className="shot-map"><svg viewBox="0 0 420 220" preserveAspectRatio="none"><path d="M0 55H420M0 110H420M0 165H420" stroke="#E3EAF6" /><path d="M262 118L420 64V206L262 118Z" fill="#FFDC94" /><path d="M0 160L70 146L140 150L210 126L262 118L420 64" fill="none" stroke="#2456DE" strokeWidth="4" /><path d="M0 90L70 96L140 100L210 108L262 118L420 206" fill="none" stroke="#8FB4FF" strokeWidth="4" /></svg><em>{s.now}</em></div>
      <List rows={s.rows} /><Toast a={s.note} b={s.sub} />
    </Win>
  );
}
function Deals() {
  const s = shots.deals, all = [[60, 40], [120, 150], [40, 170], [200, 40], [210, 180], [290, 150], [380, 170], [300, 30]], face = (x: number, y: number, c: string, r = 26) => <><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x} cy={y - r * 0.2} r={r * 0.32} fill="#fff" /><path d={`M${x - r * 0.6} ${y + r * 0.62}a${r * 0.6} ${r * 0.5} 0 0 1 ${r * 1.2} 0Z`} fill="#fff" /></>;
  return (
    <Win t={s.title} k="shot-deals">
      <div className="shot-map"><svg viewBox="0 0 420 220" preserveAspectRatio="xMidYMid"><path d="M60 40L200 40L300 30M60 40L120 150L40 170M120 150L210 180L290 150L380 170M200 40L290 150M210 180L200 40" fill="none" stroke="#C9D9FF" strokeWidth="2" />{all.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="8" fill="#B7CCFF" />)}<path d="M70 96H350" stroke="#143DB2" strokeWidth="4" />{face(70, 96, '#143DB2')}{face(210, 96, '#2456DE')}{face(350, 96, '#FFC44D', 32)}</svg></div>
      <p className="shot-names"><span>{s.you}</span><span>{s.mate}</span><span>{s.goal}</span></p>
      <List rows={s.rows} />
    </Win>
  );
}
function Super() {
  const s = shots.super, icons = ['M16 5a5 5 0 1 0 .1 0 M6 27c1-7 5-10 10-10s9 3 10 10', 'M12 5h8v7h7v8h-7v7h-8v-7H5v-8h7Z', 'M12 5h8 M14 5v8L7 26h18l-7-13V5 M10 20h12', 'M16 27C4 18 6 8 11 8c3 0 5 3 5 4 0-1 2-4 5-4 5 0 7 10-5 19Z'];
  return <div className="shot-phone shot-super"><p className="shot-score"><b>{s.title}</b></p><div className="shot-apps">{s.tabs.map((a, i) => <p key={a}><svg viewBox="0 0 32 32"><path d={icons[i]} /></svg><span>{a}</span></p>)}</div><List rows={s.rows} hot={1} /></div>;
}

export const MORE = { desk: Desk, pay: Pay, coal: Coal, coach: Coach, supply: Supply, deals: Deals, super: Super, email: Email, ride: Ride, cloud: Cloud, rent: Rent, property: Property, medical: Medical, checks: Checks, parking: Parking, uni: Uni, care: Care, billboard: Billboard, invoice: Invoice, hotel: Hotel, debt: Debt, cv: Cv, music: Music, nurse: Nurse, wash: Wash, cash: Cash, leads: Leads, demand: Demand, audit: Audit, astro: Astro };
