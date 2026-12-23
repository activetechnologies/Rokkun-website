/* Education: the drawings of the industry page (problem icons, system icons, sample drawings) and the picture on its overview card. */
import type { IndustryGraphics } from './types';

export const graphics: IndustryGraphics = {
  problem: [
    <><rect x="6" y="8" width="32" height="21" rx="2" className="f"/><path d="M12 15h12M12 20h8"/><path d="M14 36l4-7M30 36l-4-7M22 29v7"/><rect x="27" y="13" width="7" height="10" rx="1" className="k"/></>,
    <><path d="M6 13h32v22H6z" className="f"/><path d="M6 13l16 12 16-12" className="k"/><circle cx="34" cy="11" r="5" className="k"/><path d="M34 8.5v3l2 1" className="kk"/></>,
    <><rect x="8" y="7" width="24" height="30" rx="2" className="f"/><path d="M13 14h14M13 20h9M13 26h6"/><circle cx="29" cy="28" r="7" className="k"/><path d="M34 33l5 5" className="kk"/></>,
    <><path d="M8 8h28v30H8z" className="f"/><path d="M8 15h28M15 5v6M29 5v6"/><path d="M16 26l4 4 8-8" className="kk"/><rect x="8" y="8" width="28" height="7" className="k"/></>,
  ],
  systems: [
    <><path d="M7 4h13l6 6v18H7z"/><path d="M20 4v6h6"/><path className="k" d="M11 15h11v8H11z"/></>,
    <><path d="M4 6h24v16H4zM11 28h10M16 22v6"/><path className="k" d="M13 10l7 4-7 4z"/></>,
    <><path d="M5 9h22v18H5zM5 9l4-5h14l4 5"/><path className="k" d="M11 15h10v6H11z"/></>,
    <><path d="M4 8h24v20H4zM4 14h24M10 4v6M22 4v6"/><path className="k" d="M17 18h6v6h-6z"/></>,
    <><rect x="3" y="7" width="26" height="18" rx="2"/><path d="M3 12h26"/><path className="k" d="M7 17h8v4H7z"/></>,
    <><rect x="8" y="3" width="16" height="26" rx="3"/><path className="k" d="M11 8h10v13H11z"/><path d="M15 25h2"/></>,
  ],
  cover: {
    colours: ['#4DB38C', '#1F7F8C', '#1C3F7A'],
    art: <><g fill="#fff"><path d="M280 96C230 66 160 62 84 76v164c76-14 146-10 196 20z" fillOpacity=".34"/><path d="M280 96c50-30 120-34 196-20v164c-76-14-146-10-196 20z" fillOpacity=".92"/></g><g fill="none" stroke="#fff" strokeLinecap="round" strokeOpacity=".6" strokeWidth="3"><path d="M112 112c46-6 92-3 138 12M112 144c46-6 92-3 138 12M112 176c46-6 92-3 138 12"/></g><g fill="none" stroke="#1F7F8C" strokeLinecap="round" strokeOpacity=".4" strokeWidth="3"><path d="M448 112c-46-6-92-3-138 12M448 144c-46-6-92-3-138 12M410 172c-34 0-66 4-100 16"/></g><path d="M280 20l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#F7C65A"/></>,
  },
};
