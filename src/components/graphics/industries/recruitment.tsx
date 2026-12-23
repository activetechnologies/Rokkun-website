/* Recruitment: the drawings of the industry page (problem icons, system icons, sample drawings) and the picture on its overview card. */
import type { IndustryGraphics } from './types';

export const graphics: IndustryGraphics = {
  problem: [
    <><circle cx="16" cy="14" r="7" className="f"/><path d="M4 38c1-15 23-15 24 0" className="f"/><path d="M25 8h15v11h-8l-4 4v-4h-3z" className="k"/><path d="M29 12h7M29 15h4" className="kk"/></>,
    <><path d="M8 6h20v32H8z" className="f"/><path d="M13 13h10M13 18h10"/><circle cx="29" cy="28" r="9" className="k"/><path d="M25 28l3 3 5-6" className="kk"/></>,
    <><path d="M6 10h30v28H6zM6 18h30M13 6v7M29 6v7" className="f"/><path d="M11 23h7v5h-7z" className="k"/><path d="M23 23h7v5h-7zM11 31h7" /><path d="M23 33l2 2 5-5" className="kk"/></>,
    <><path d="M7 6h22v32H7z" className="f"/><path d="M12 13h12M12 19h12M12 25h6"/><circle cx="31" cy="29" r="9" className="k"/><path d="M31 24v5l3 2" className="kk"/></>,
  ],
  systems: [
    <><circle className="k" cx="12" cy="11" r="5"/><path d="M4 27c1-8 15-8 16 0M22 8h7M22 13h7M24 18h5"/></>,
    <><path d="M4 6h24v20H4zM4 12h24"/><path className="k" d="M8 16h7v6H8z"/><path d="M19 17h5M19 21h5"/></>,
    <><path d="M4 8h24v20H4zM4 14h24M10 4v6M22 4v6"/><path className="k" d="M17 18h6v6h-6z"/></>,
    <><rect x="3" y="7" width="26" height="18" rx="2"/><path d="M3 12h26"/><path className="k" d="M7 17h8v4H7z"/></>,
    <><path d="M16 3l11 4v9c0 7-5 11-11 13C10 27 5 23 5 16V7z"/><path className="k" d="M11 12h10v8H11z"/></>,
    <><rect x="8" y="3" width="16" height="26" rx="3"/><path className="k" d="M11 8h10v13H11z"/><path d="M15 25h2"/></>,
  ],
  cover: {
    colours: ['#A45BE0', '#5B57E0', '#1F3A9C'],
    art: <><g fill="#fff" fillOpacity="0.34"><circle cx="62" cy="52" r="17"/><path d="M30 112a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.34"><circle cx="150" cy="52" r="17"/><path d="M118 112a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.34"><circle cx="238" cy="52" r="17"/><path d="M206 112a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.34"><circle cx="326" cy="52" r="17"/><path d="M294 112a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.34"><circle cx="414" cy="52" r="17"/><path d="M382 112a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.34"><circle cx="502" cy="52" r="17"/><path d="M470 112a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.34"><circle cx="590" cy="52" r="17"/><path d="M558 112a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.24"><circle cx="32" cy="144" r="17"/><path d="M0 204a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.24"><circle cx="120" cy="144" r="17"/><path d="M88 204a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.24"><circle cx="208" cy="144" r="17"/><path d="M176 204a32 32 0 0 1 64 0z"/></g><g fill="#F7C65A" fillOpacity="1"><circle cx="296" cy="144" r="17"/><path d="M264 204a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.24"><circle cx="384" cy="144" r="17"/><path d="M352 204a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.24"><circle cx="472" cy="144" r="17"/><path d="M440 204a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.24"><circle cx="560" cy="144" r="17"/><path d="M528 204a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.16"><circle cx="62" cy="236" r="17"/><path d="M30 296a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.16"><circle cx="150" cy="236" r="17"/><path d="M118 296a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.16"><circle cx="238" cy="236" r="17"/><path d="M206 296a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.16"><circle cx="326" cy="236" r="17"/><path d="M294 296a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.16"><circle cx="414" cy="236" r="17"/><path d="M382 296a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.16"><circle cx="502" cy="236" r="17"/><path d="M470 296a32 32 0 0 1 64 0z"/></g><g fill="#fff" fillOpacity="0.16"><circle cx="590" cy="236" r="17"/><path d="M558 296a32 32 0 0 1 64 0z"/></g><circle cx="296" cy="164" r="66" fill="none" stroke="#fff" strokeWidth="2.5" strokeOpacity=".9"/></>,
  },
};
