/* Hospitality: the drawings of the industry page (problem icons, system icons, sample drawings) and the picture on its overview card. */
import type { IndustryGraphics } from './types';

export const graphics: IndustryGraphics = {
  problem: [
    <><path d="M6 34V14M38 34v-8H6v8" /><path d="M6 26h32v-3a4 4 0 0 0-4-4H18v7z" className="f"/><rect x="9" y="19" width="8" height="6" rx="2" className="k"/><path d="M27 10l2.5 2.5L35 7" className="kk"/></>,
    <><path d="M8 30a14 14 0 0 1 28 0z" className="f"/><path d="M5 30h34v5H5z" className="k"/><path d="M22 16v-4M18 11h8"/><path d="M14 27a8 8 0 0 1 5-6" className="kk"/></>,
    <><path d="M8 20h7l17-10v26L15 27H8z" className="f"/><path d="M8 20h7v7H8z" className="k"/><path d="M12 27l3 10h4l-2-9"/><path d="M36 18c2 2 2 8 0 10" className="kk"/></>,
    <><path d="M6 8h32v22H20l-7 7v-7H6z" className="f"/><path d="M22 12.5l2 4.2 4.6.6-3.4 3.1.9 4.6-4.1-2.3-4.1 2.3.9-4.6-3.4-3.1 4.6-.6z" className="k"/></>,
  ],
  systems: [
    <><path d="M5 28V6h14v22M19 13h8v15M3 28h26"/><path className="k" d="M9 10h6v5H9z"/><path d="M9 19h6M9 23h6"/></>,
    <><path d="M4 8h24v20H4zM4 14h24M10 4v6M22 4v6"/><path className="k" d="M17 18h6v6h-6z"/></>,
    <><path d="M7 3h18v26l-3-2-3 2-3-2-3 2-3-2-3 2z"/><path className="k" d="M11 8h10v6H11z"/><path d="M11 18h10M11 22h6"/></>,
    <><circle cx="16" cy="16" r="12"/><circle className="k" cx="16" cy="16" r="5"/><path d="M16 4v4M28 16h-4M4 16h4"/></>,
    <><path d="M6 5h20v24H6zM12 3h8v5h-8z"/><path className="k" d="M10 13h5v5h-5z"/><path d="M18 15h5M10 23h13"/></>,
    <><rect x="8" y="3" width="16" height="26" rx="3"/><path className="k" d="M11 8h10v13H11z"/><path d="M15 25h2"/></>,
  ],
  cover: {
    colours: ['#E0608C', '#7C3FB0', '#2C3A9A'],
    art: <><path d="M44 290V130a45 45 0 0 1 90 0v160z" fill="#fff" fillOpacity="0.18"/><path d="M166 290V130a45 45 0 0 1 90 0v160z" fill="#fff" fillOpacity="0.26"/><path d="M288 290V130a45 45 0 0 1 90 0v160z" fill="#fff" fillOpacity="0.92"/><path d="M410 290V130a45 45 0 0 1 90 0v160z" fill="#fff" fillOpacity="0.2"/><path d="M0 290H560" stroke="#fff" strokeOpacity=".5"/><circle cx="355" cy="206" r="5" fill="#7C3FB0"/><path d="M333 0v34" stroke="#fff" strokeOpacity=".7" strokeWidth="2"/><path d="M309 62a24 24 0 0 1 48 0z" fill="#F7C65A"/><path d="M309 62h48l34 100H275z" fill="#F7C65A" fillOpacity=".14"/></>,
  },
};
