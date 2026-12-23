/* Legal: the drawings of the industry page (problem icons, system icons, sample drawings) and the picture on its overview card. */
import type { IndustryGraphics } from './types';

export const graphics: IndustryGraphics = {
  problem: [
    <><path d="M9 5h20l7 7v27H9z" className="f"/><path d="M29 5v7h7"/><path d="M15 17h12M15 33h8"/><path d="M14 22h17v7H14z" className="k"/><path d="M17 25.5h9" className="kk"/></>,
    <><path d="M6 13h32v22H6z" className="f"/><path d="M6 13l16 12 16-12" className="k"/><circle cx="34" cy="11" r="6" className="k"/><path d="M34 8v3l2 1.5" className="kk"/></>,
    <><path d="M6 8h22v16H16l-6 6v-6H6z" className="f"/><path d="M12 14h10M12 18h6"/><path d="M22 20h17v13h-4v5l-5-5h-8z" className="k"/><path d="M27 26l2 2 5-4" className="kk"/></>,
    <><circle cx="19" cy="21" r="14" className="f"/><path d="M19 12v9l6 4" className="kk"/><rect x="25" y="26" width="14" height="13" rx="2" className="k"/><path d="M29 31h6M29 35h4"/></>,
  ],
  systems: [
    <><path d="M7 4h13l6 6v18H7z"/><path d="M20 4v6h6"/><path className="k" d="M11 15h11v8H11z"/></>,
    <><path d="M4 8h24v17H4z"/><path className="k" d="M4 8l12 9 12-9z"/></>,
    <><path d="M4 8h24v20H4zM4 14h24M10 4v6M22 4v6"/><path className="k" d="M17 18h6v6h-6z"/></>,
    <><path d="M5 6h10v21H5zM17 6h10v21H17z"/><path className="k" d="M7 10h6v5H7z"/><path d="M19 11h6M19 15h6"/></>,
    <><circle cx="16" cy="16" r="12"/><circle className="k" cx="16" cy="16" r="4"/><path d="M16 8v8l5 4"/></>,
    <><rect x="8" y="3" width="16" height="26" rx="3"/><path className="k" d="M11 8h10v13H11z"/><path d="M15 25h2"/></>,
  ],
  cover: {
    colours: ['#5A4BC4', '#2F3FA6', '#172C50'],
    art: <><g fill="#fff"><rect x="120" y="64" width="190" height="240" rx="10" fillOpacity=".14" transform="rotate(-9 215 184)"/><rect x="250" y="64" width="190" height="240" rx="10" fillOpacity=".2" transform="rotate(8 345 184)"/><rect x="185" y="34" width="200" height="260" rx="10" fillOpacity=".94"/></g><g fill="#2F3FA6"><rect x="208" y="62" width="96" height="10" rx="5" fillOpacity=".7"/><g fillOpacity=".25"><rect x="208" y="92" width="154" height="7" rx="3.5"/><rect x="208" y="108" width="140" height="7" rx="3.5"/><rect x="208" y="124" width="150" height="7" rx="3.5"/><rect x="208" y="180" width="154" height="7" rx="3.5"/><rect x="208" y="196" width="120" height="7" rx="3.5"/></g></g><rect x="202" y="142" width="166" height="26" rx="5" fill="#F7C65A"/><rect x="210" y="151" width="128" height="7" rx="3.5" fill="#172C50" fillOpacity=".6"/></>,
  },
  drawings: {
    'contract-review': (
      <svg viewBox="0 0 400 150" role="img" aria-label="A page of a contract with one clause marked" style={{ marginTop: '10px' }}><rect width="400" height="150" rx="8" fill="#F7F9FD"/><rect className="dr" pathLength="1" x="16" y="46" width="368" height="56" rx="8" fill="#FFF3E2" stroke="#E8B04B" strokeWidth="2"/><rect x="28" y="18" width="320" height="6" rx="3" fill="#C5D1EA"/><rect x="28" y="33" width="296" height="6" rx="3" fill="#C5D1EA"/><rect x="28" y="58" width="312" height="6" rx="3" fill="#B98A3E" opacity=".75"/><rect x="28" y="73" width="336" height="6" rx="3" fill="#B98A3E" opacity=".75"/><rect x="28" y="88" width="210" height="6" rx="3" fill="#B98A3E" opacity=".75"/><rect x="28" y="114" width="330" height="6" rx="3" fill="#C5D1EA"/><rect x="28" y="129" width="160" height="6" rx="3" fill="#C5D1EA"/></svg>
    ),
  },
};
