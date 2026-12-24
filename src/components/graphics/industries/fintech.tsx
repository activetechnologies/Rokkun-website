/* Fintech: the drawings of the industry page (system icons, sample drawings) and the picture on its overview card. */
import type { IndustryGraphics } from './types';

export const graphics: IndustryGraphics = {
  systems: [
    <><path d="M4 13L16 5l12 8zM4 27h24"/><path className="k" d="M7 15h5v10H7z"/><path d="M20 15v10M25 15v10"/></>,
    <><rect x="3" y="7" width="26" height="18" rx="2"/><path d="M3 12h26"/><path className="k" d="M7 17h8v4H7z"/></>,
    <><path d="M7 4h13l6 6v18H7z"/><path d="M20 4v6h6"/><path className="k" d="M11 15h11v8H11z"/></>,
    <><rect x="4" y="6" width="24" height="20" rx="2"/><circle className="k" cx="12" cy="14" r="4"/><path d="M7 22c1-3 9-3 10 0M20 12h5M20 17h5"/></>,
    <><path d="M16 3l11 4v8c0 7-5 11-11 14C10 26 5 22 5 15V7z"/><path className="k" d="M12 12h8v8h-8z"/></>,
    <><rect x="8" y="3" width="16" height="26" rx="3"/><path className="k" d="M11 8h10v13H11z"/><path d="M15 25h2"/></>,
  ],
  cover: <><g fill="none" stroke="#386AF8" strokeLinecap="round"><path d="M30 240H530M30 190H530M30 140H530M30 90H530" strokeOpacity=".12"/><path d="M30 226C110 222 150 184 210 184s96-34 146-60 104-54 164-70" strokeWidth="3" strokeOpacity=".95"/><path d="M30 240C120 236 170 214 230 210s110-18 170-32 90-24 120-30" strokeWidth="1.5" strokeOpacity=".4"/></g><g fill="#386AF8"><rect x="60" y="36" width="150" height="94" fillOpacity=".16"/><rect x="60" y="58" width="150" height="16" fillOpacity=".3"/><rect x="76" y="98" width="46" height="8" fillOpacity=".6"/></g><circle cx="520" cy="54" r="7" fill="#FFC44D"/></>,
  drawings: {
    'aml-alerts': (
      <svg viewBox="0 0 400 132" role="img" aria-label="One account linked to five others. Three of them pass money in a circle." style={{ marginTop: '10px' }}><path d="M200 66L92 32" stroke="#A9BFFB" strokeWidth="2"/><path d="M200 66L92 100" stroke="#A9BFFB" strokeWidth="2"/><path d="M200 66L308 32" stroke="#E8B04B" strokeWidth="2"/><path d="M200 66L308 100" stroke="#E8B04B" strokeWidth="2"/><path d="M308 32L356 66" stroke="#E8B04B" strokeWidth="2"/><path d="M308 100L356 66" stroke="#E8B04B" strokeWidth="2"/><circle cx="200" cy="66" r="18" fill="#172C50" stroke="#7FA6FB" strokeWidth="1.5"/><circle cx="92" cy="32" r="13" fill="#E9EFFE" stroke="#7FA6FB" strokeWidth="1.5"/><circle cx="92" cy="100" r="13" fill="#E9EFFE" stroke="#7FA6FB" strokeWidth="1.5"/><circle cx="308" cy="32" r="13" fill="#FFF3E2" stroke="#E8B04B" strokeWidth="1.5"/><circle cx="308" cy="100" r="13" fill="#FFF3E2" stroke="#E8B04B" strokeWidth="1.5"/><circle cx="356" cy="66" r="13" fill="#FFF3E2" stroke="#E8B04B" strokeWidth="1.5"/></svg>
    ),
  },
};
