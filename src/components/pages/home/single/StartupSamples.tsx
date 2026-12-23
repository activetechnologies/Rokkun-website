/* home · the three sample product screens in For tech startups. Words live in src/content/pages/home.ts (startupSamples).
   Each part comes in at its own time (--d); enterprise-startups.js plays them in a loop. */
import type { CSSProperties } from 'react';
import { startupSamples } from '@/content/pages/home';

const { product, team, rollout } = startupSamples;
const at = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties;

/* the lines of the two charts, from left to right */
const CUSTOMERS = 'M0.0 68.1C13.3 68.1 13.3 65.1 26.7 65.1C40.0 65.1 40.0 65.9 53.3 65.9C66.7 65.9 66.7 59.2 80.0 59.2C93.3 59.2 93.3 56.2 106.7 56.2C120.0 56.2 120.0 47.4 133.3 47.4C146.7 47.4 146.7 42.9 160.0 42.9C173.3 42.9 173.3 29.6 186.7 29.6C200.0 29.6 200.0 23.7 213.3 23.7C226.7 23.7 226.7 4.4 240.0 4.4';
const USE = [
  'M0.0 123.5C26.6 123.5 26.6 118.3 53.3 118.3C80.0 118.3 80.0 114.4 106.7 114.4C133.3 114.4 133.3 91.0 160.0 91.0C186.7 91.0 186.7 80.6 213.3 80.6C240.0 80.6 240.0 68.9 266.7 68.9C293.4 68.9 293.4 52.0 320.0 52.0C346.6 52.0 346.6 44.2 373.3 44.2C400.0 44.2 400.0 26.0 426.7 26.0C453.4 26.0 453.4 10.4 480.0 10.4',
  'M0.0 130C26.6 130 26.6 130 53.3 130C80.0 130 80.0 127.4 106.7 127.4C133.3 127.4 133.3 123.5 160.0 123.5C186.7 123.5 186.7 104.0 213.3 104.0C240.0 104.0 240.0 93.6 266.7 93.6C293.4 93.6 293.4 81.9 320.0 81.9C346.6 81.9 346.6 78.0 373.3 78.0C400.0 78.0 400.0 62.4 426.7 62.4C453.4 62.4 453.4 52.0 480.0 52.0',
  'M0.0 130C26.6 130 26.6 130 53.3 130C80.0 130 80.0 130 106.7 130C133.3 130 133.3 130 160.0 130C186.7 130 186.7 127.4 213.3 127.4C240.0 127.4 240.0 123.5 266.7 123.5C293.4 123.5 293.4 113.1 320.0 113.1C346.6 113.1 346.6 107.9 373.3 107.9C400.0 107.9 400.0 98.8 426.7 98.8C453.4 98.8 453.4 89.7 480.0 89.7',
];

function Fade({ id, colour }: { id: string; colour: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop stopColor={colour} stopOpacity=".62" /><stop offset="1" stopColor={colour} stopOpacity=".04" />
    </linearGradient>
  );
}

function Area({ line, floor, colour, delay }: { line: string; floor: number; colour: number; delay: number }) {
  return (
    <g className={`es-ar es-x${colour}`} style={at(delay)}>
      <path className="es-f" d={`${line}V${floor}H0Z`} /><path className="es-l" d={line} />
    </g>
  );
}

/** A status that turns from work in progress to done. */
function Status({ before, after, delay }: { before: string; after: string; delay: number }) {
  return <span className="es-ts" style={at(delay)}><i aria-hidden="true">{before}</i><i className="es-g">{after}</i></span>;
}

const tiles = ['es-bl', 'es-tq2', 'es-yw'];

export function ProductSample() {
  return (
    <>
      <div className="es-win es-w1">
        <div className="es-sd"><b>{product.app}</b>{product.menu.map((m, i) => <span key={m} className={i === 0 ? 'on' : undefined}>{m}</span>)}</div>
        <div className="es-mn">
          <div className="es-mt1"><div><h4>{product.title}</h4><p>{product.note}</p></div><em className="es-yl">{product.tag}</em></div>
          <div className="es-doc"><b>{product.clause}</b><p>{product.number} <mark style={at(0.6)}>{product.marked}</mark></p></div>
          <div className="es-ai">
            <p className="es-aq" style={at(1.3)}>{product.question}</p>
            <div className="es-ax" style={at(2.1)}><p><b>{product.answer}</b> {product.reason}</p></div>
          </div>
        </div>
      </div>
      <div className="es-frt es-f1">
        <p>{product.customers}</p>
        <p className="es-big"><b>{product.count}</b><em style={at(4.6)}>{product.growth}</em></p>
        <svg viewBox="0 0 240 78" aria-hidden="true">
          <defs><Fade id="es-g1" colour="#2456DE" /></defs>
          <Area line={CUSTOMERS} floor={74} colour={1} delay={3.6} />
        </svg>
      </div>
    </>
  );
}

export function TeamSample() {
  return (
    <>
      <div className="es-win es-w2">
        <div className="es-tb2"><b>{team.title}</b><span>{team.note}</span></div>
        <div className="es-mn">
          <ul className="es-cus">
            {team.people.map((p, i) => (
              <li key={p.mark}>
                <i className={`es-av ${tiles[i]}`} aria-hidden="true">{p.mark}</i>
                <p><b>{p.role}</b>{p.skills}</p>
                <Status before={team.before} after={team.after} delay={[0.8, 1.6, 2.4][i]} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="es-frt es-f2">
        <p>{team.standup}</p>
        <p className="es-big"><b>{team.day}</b><em className="es-of">{team.time}</em></p>
        <div className="es-dy5" aria-hidden="true">{[0.6, 1.25, 1.9, 2.55, 3.2].map((d) => <i key={d} style={at(d)} />)}</div>
      </div>
    </>
  );
}

export function RolloutSample() {
  return (
    <div className="es-win es-w3">
      <div className="es-tb2"><b>{rollout.app}</b><span>{rollout.version}</span></div>
      <div className="es-mn">
        <div className="es-mt1"><div><h4>{rollout.title}</h4></div><p className="es-num"><b>{rollout.count}</b></p></div>
        <svg className="es-cht" viewBox="0 0 480 134" preserveAspectRatio="none" aria-hidden="true">
          <defs><Fade id="es-g2" colour="#2456DE" /><Fade id="es-g3" colour="#2BB3C9" /><Fade id="es-g4" colour="#FFC21F" /></defs>
          {USE.map((line, i) => <Area key={line} line={line} floor={130} colour={i + 1} delay={[0.3, 1.5, 2.7][i]} />)}
        </svg>
        <ul className="es-cus">
          {rollout.customers.map((r, i) => (
            <li key={r.mark}>
              <i className={`es-lg ${tiles[i]}`} aria-hidden="true">{r.mark}</i>
              <p><b>{r.name}</b>{r.where}</p>
              <span className="es-upb" style={at([0.3, 1.5, 2.7][i])} aria-hidden="true" />
              <Status before={rollout.before} after={rollout.after} delay={[1.1, 2.3, 3.5][i]} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
