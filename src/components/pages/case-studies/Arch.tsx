/* The dental arch of the startup story and of its card. */
const r = (n: number) => Math.round(n * 10) / 10;
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);

/** A dental arch seen from below: teeth along a curve, widest at the back. Also used on the phone in the dental story. */
const WIDTHS = [30, 25, 27, 30, 32, 44, 46];
function tooth(side: 1 | -1, i: number) {
  // equal steps along a parabola, by arc length
  let d = 2 + WIDTHS[0] / 2;
  for (let k = 1; k <= i; k++) d += WIDTHS[k - 1] / 2 + WIDTHS[k] / 2 + 3;
  let t = 0, s = 0;
  const f = (x: number) => 0.0125 * x * x;
  while (s < d) { const n = t + 0.5; s += Math.hypot(n - t, f(n) - f(t)); t = n; }
  const a = Math.atan(0.025 * t);
  return { x: side * t, y: f(t), a: side * a * 180 / Math.PI, w: WIDTHS[i], h: [34, 33, 36, 38, 40, 48, 48][i] };
}
export function Arch({ found }: { found?: boolean }) {
  return (
    <>
      <path d={`M-170 372C-160 180 -95 -46 0 -46S160 180 170 372L88 372C84 230 52 78 0 78S-84 230 -88 372Z`} fill="#A9C4FF" opacity=".55" />
      {seq(7).flatMap((i) => ([1, -1] as const).map((side) => {
        const t = tooth(side, i), hit = side === 1 && i === 4;
        return (
          <g key={`${side}${i}`} transform={`translate(${r(t.x)} ${r(t.y)}) rotate(${r(t.a)})`}>
            <rect x={r(-t.w / 2)} y={r(-t.h / 2)} width={t.w} height={t.h} rx={i > 4 ? 13 : 11} fill="#fff" stroke="#8FB4FF" strokeWidth="1.5" />
            {i > 2 && <path d={`M${r(-t.w * 0.22)} 0Q0 ${r(t.h * 0.14)} ${r(t.w * 0.22)} 0M0 ${r(-t.h * 0.2)}V${r(t.h * 0.2)}`} fill="none" stroke="#B7CCFF" strokeWidth="2" strokeLinecap="round" />}
            {hit && <circle className="ks-hit" cx="3" cy="-3" r="7" fill="#FFC44D" />}
          </g>
        );
      }))}
      {found !== false && (() => { const t = tooth(1, 4); return <path className="ks-hit" d={`M${r(t.x - 34)} ${r(t.y - 18)}v-16h16M${r(t.x + 18)} ${r(t.y - 34)}h16v16M${r(t.x + 34)} ${r(t.y + 18)}v16h-16M${r(t.x - 18)} ${r(t.y + 34)}h-16v-16`} fill="none" stroke="#2456DE" strokeWidth="3" />; })()}
    </>
  );
}
