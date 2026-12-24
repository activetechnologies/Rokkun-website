/* Hospitality: the drawings of the industry page (system icons, sample drawings) and the picture on its overview card. */
import type { IndustryGraphics } from './types';

export const graphics: IndustryGraphics = {
  systems: [
    <><path d="M5 28V6h14v22M19 13h8v15M3 28h26"/><path className="k" d="M9 10h6v5H9z"/><path d="M9 19h6M9 23h6"/></>,
    <><path d="M4 8h24v20H4zM4 14h24M10 4v6M22 4v6"/><path className="k" d="M17 18h6v6h-6z"/></>,
    <><path d="M7 3h18v26l-3-2-3 2-3-2-3 2-3-2-3 2z"/><path className="k" d="M11 8h10v6H11z"/><path d="M11 18h10M11 22h6"/></>,
    <><circle cx="16" cy="16" r="12"/><circle className="k" cx="16" cy="16" r="5"/><path d="M16 4v4M28 16h-4M4 16h4"/></>,
    <><path d="M6 5h20v24H6zM12 3h8v5h-8z"/><path className="k" d="M10 13h5v5h-5z"/><path d="M18 15h5M10 23h13"/></>,
    <><rect x="8" y="3" width="16" height="26" rx="3"/><path className="k" d="M11 8h10v13H11z"/><path d="M15 25h2"/></>,
  ],
  cover: <><path d="M44 290V130a45 45 0 0 1 90 0v160z" fill="#386AF8" fillOpacity="0.18"/><path d="M166 290V130a45 45 0 0 1 90 0v160z" fill="#386AF8" fillOpacity="0.26"/><path d="M288 290V130a45 45 0 0 1 90 0v160z" fill="#fff"/><path d="M410 290V130a45 45 0 0 1 90 0v160z" fill="#386AF8" fillOpacity="0.2"/><path d="M0 290H560" stroke="#386AF8" strokeOpacity=".5"/><circle cx="355" cy="206" r="5" fill="#143DB2"/><path d="M333 0v34" stroke="#386AF8" strokeOpacity=".7" strokeWidth="2"/><path d="M309 62a24 24 0 0 1 48 0z" fill="#FFC44D"/><path d="M309 62h48l34 100H275z" fill="#FFC44D" fillOpacity=".14"/></>,
};
