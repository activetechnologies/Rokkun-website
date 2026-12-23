/* For founders, phone and tablet: one line drawing for each kind of need. Drawn on 280 x 140; colours and motion in industry-m.css
   (no class: outline, f: white, k: pale blue, a: the part that matters and draws itself). */
import type { ReactElement } from 'react';
import type { FounderNeed } from '@/content/industries/types';

const person = (x: number, c: string) => (
  <g className={c}><circle cx={x} cy="52" r="13" /><path d={`M${x - 24} 104c0-17 10-27 24-27s24 10 24 27z`} /></g>
);
const a = { className: 'a', pathLength: 1 } as const;

export const founderArt: Record<FounderNeed, ReactElement> = {
  idea: <><rect x="42" y="30" width="58" height="92" rx="10" strokeDasharray="5 5" /><path d="M54 48h34M54 60h22M54 100h34" strokeDasharray="5 5" /><path d="M114 76h22M129 69l7 7-7 7" /><rect x="152" y="10" width="78" height="122" rx="14" className="f" /><rect x="162" y="38" width="58" height="36" rx="6" className="k" /><path d="M163 26h28M163 86h56M163 96h38" /><path {...a} d="M168 108h46a6 6 0 016 6v2a6 6 0 01-6 6h-46a6 6 0 01-6-6v-2a6 6 0 016-6z" /></>,
  ai: <><rect x="28" y="14" width="184" height="112" rx="12" className="f" /><path d="M28 36h184M40 25h2M50 25h2M60 25h2M44 54h60M44 70h84M44 86h48M44 102h70" /><rect x="142" y="52" width="110" height="68" rx="12" className="k" /><path d="M186 72h50M186 84h34" /><path {...a} d="M165 66l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" /><path d="M156 108h80" /></>,
  demo: <><rect x="28" y="12" width="224" height="116" rx="12" className="f" /><path d="M46 100h188M46 72h188M46 44h188" strokeOpacity=".35" /><path d="M46 88l10-20 9 26 11-38 10 30 11-20 9 34 12-46 10 32 10-22 11 28 10-40 11 34 10-26 10 16 11-32 10 24 13-18" /><path {...a} d="M46 92c40-4 52-18 84-22s60-8 104-24" /><circle cx="234" cy="48" r="7" className="k" /></>,
  data: <><path d="M36 34l44-10 14 60-44 10z" className="f" /><path d="M62 56l46 6-8 58-46-6z" className="f" /><path d="M50 44l24-6M53 56l12-3M72 76l24 3M70 90l24 3M68 104l14 2" /><path d="M122 76h20M135 69l7 7-7 7" /><rect x="156" y="18" width="96" height="106" rx="10" className="f" /><path d="M156 44h96M156 70h96M156 96h96M190 18v106" /><path d="M157 45h94v24h-94z" className="k" /><path {...a} d="M202 57l5 5 10-11" /></>,
  trust: <><path d="M56 10h84l26 26v94H56z" className="f" /><path d="M140 10v26h26M72 42h46M72 58h78M72 74h60M72 90h48M72 106h56" /><path d="M192 52l36 12v24c0 22-16 36-36 44-20-8-36-22-36-44V64z" className="k" /><path {...a} d="M176 90l11 11 21-23" /></>,
  device: <><rect x="34" y="48" width="72" height="56" rx="10" className="f" /><circle cx="70" cy="76" r="15" className="k" /><path d="M48 104v14M92 104v14M44 58h8" /><path {...a} d="M118 62c8 8 8 20 0 28M130 52c14 14 14 34 0 48" /><rect x="164" y="10" width="78" height="122" rx="14" className="f" /><path d="M176 28h30M176 122h54" /><path d="M178 110V84h12v26zM198 110V66h12v44zM218 110V48h12v62z" className="k" /></>,
  team: <>{person(56, 'f')}{person(112, 'f')}{person(168, 'k')}{person(224, 'k')}<path d="M32 122h104" /><path {...a} d="M144 122h104" /></>,
  live: <><path d="M118 70H92M162 70h14V32h16M162 70h30M176 70v38h16" /><path {...a} d="M162 70h14V32h16M162 70h30M176 70v38h16" /><rect x="34" y="40" width="58" height="60" rx="12" className="k" /><path d="M48 60h30M48 72h20" /><rect x="118" y="48" width="44" height="44" rx="22" className="f" /><path d="M132 70l6 6 11-12" /><rect x="192" y="14" width="56" height="32" rx="8" className="f" /><rect x="192" y="54" width="56" height="32" rx="8" className="f" /><rect x="192" y="94" width="56" height="32" rx="8" className="f" /><path d="M204 30h32M204 70h32M204 110h32" /></>,
};
