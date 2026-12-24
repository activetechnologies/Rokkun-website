/* Healthcare: the drawings of the industry page (system icons, sample drawings) and the picture on its overview card. */
import type { IndustryGraphics } from './types';

export const graphics: IndustryGraphics = {
  systems: [
    <><path d="M7 4h13l6 6v18H7z"/><path d="M20 4v6h6"/><path className="k" d="M11 15h11v8H11z"/></>,
    <><path d="M4 8h24v20H4zM4 14h24M10 4v6M22 4v6"/><path className="k" d="M17 18h6v6h-6z"/></>,
    <><path d="M12 4h8M13.5 4v9L6 26a2 2 0 0 0 2 3h16a2 2 0 0 0 2-3l-7.5-13V4"/><path className="k" d="M10 21h12l3.5 6H6.5z"/></>,
    <><rect x="3" y="11" width="26" height="11" rx="5.5"/><path className="k" d="M16 11h7.5a5.5 5.5 0 0 1 0 11H16z"/></>,
    <><path d="M16 3l11 4v9c0 7-5 11-11 13C10 27 5 23 5 16V7z"/><path className="k" d="M13 11h6v4h4v4h-4v4h-6v-4H9v-4h4z" transform="translate(3.2 3.4) scale(.8)"/></>,
    <><rect x="8" y="3" width="16" height="26" rx="3"/><path className="k" d="M11 8h10v13H11z"/><path d="M15 25h2"/></>,
  ],
  cover: <><g fill="none" stroke="#386AF8" strokeLinecap="round"><circle cx="400" cy="130" r="62" strokeOpacity=".3"/><circle cx="400" cy="130" r="98" strokeOpacity=".2"/><circle cx="400" cy="130" r="136" strokeOpacity=".12"/><path d="M400 68a62 62 0 0 1 58 82" strokeWidth="3" strokeOpacity=".95"/><path d="M0 210h130l18-32 24 62 26-108 24 78h338" strokeWidth="2.5" strokeOpacity=".85"/></g><circle cx="198" cy="132" r="6" fill="#FFC44D"/></>,
  drawings: {
    'dental-and-x-ray-screening': (
      <svg viewBox="0 0 400 136" role="img" aria-label="Drawn dental X-ray with one area marked" style={{ marginTop: '10px' }}><defs><linearGradient id="hcT" x2="0" y2="1"><stop stopColor="#EAF0FD"/><stop offset="1" stopColor="#7C93C4"/></linearGradient></defs><rect width="400" height="136" rx="8" fill="#172C50"/><path d="M18 40c4-13 14-15 22-11 8-4 18-2 22 11 3 13-3 24-5 36-2 14-3 34-9 34-5 0-4-24-8-24s-3 24-8 24c-6 0-7-20-9-34-2-12-8-23-5-36z" fill="url(#hcT)" opacity="0.72"/><path d="M72 40c4-13 14-15 22-11 8-4 18-2 22 11 3 13-3 24-5 36-2 14-3 34-9 34-5 0-4-24-8-24s-3 24-8 24c-6 0-7-20-9-34-2-12-8-23-5-36z" fill="url(#hcT)" opacity="0.79"/><path d="M126 40c4-13 14-15 22-11 8-4 18-2 22 11 3 13-3 24-5 36-2 14-3 34-9 34-5 0-4-24-8-24s-3 24-8 24c-6 0-7-20-9-34-2-12-8-23-5-36z" fill="url(#hcT)" opacity="0.86"/><path d="M180 40c4-13 14-15 22-11 8-4 18-2 22 11 3 13-3 24-5 36-2 14-3 34-9 34-5 0-4-24-8-24s-3 24-8 24c-6 0-7-20-9-34-2-12-8-23-5-36z" fill="url(#hcT)" opacity="0.9299999999999999"/><path d="M234 40c4-13 14-15 22-11 8-4 18-2 22 11 3 13-3 24-5 36-2 14-3 34-9 34-5 0-4-24-8-24s-3 24-8 24c-6 0-7-20-9-34-2-12-8-23-5-36z" fill="url(#hcT)" opacity="0.72"/><path d="M288 40c4-13 14-15 22-11 8-4 18-2 22 11 3 13-3 24-5 36-2 14-3 34-9 34-5 0-4-24-8-24s-3 24-8 24c-6 0-7-20-9-34-2-12-8-23-5-36z" fill="url(#hcT)" opacity="0.79"/><path d="M342 40c4-13 14-15 22-11 8-4 18-2 22 11 3 13-3 24-5 36-2 14-3 34-9 34-5 0-4-24-8-24s-3 24-8 24c-6 0-7-20-9-34-2-12-8-23-5-36z" fill="url(#hcT)" opacity="0.86"/><path d="M0 92C80 80 130 98 200 88S330 82 400 94V128a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z" fill="#5A72A6" opacity=".45"/><ellipse cx="216" cy="44" rx="8" ry="6" fill="#172C50" opacity=".6"/><rect className="dr" pathLength="1" x="192" y="24" width="48" height="42" rx="6" fill="none" stroke="#FFC44D" strokeWidth="2.5"/></svg>
    ),
  },
};
