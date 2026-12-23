/* Manufacturing: the drawings of the industry page (problem icons, system icons, sample drawings) and the picture on its overview card. */
import type { IndustryGraphics } from './types';

export const graphics: IndustryGraphics = {
  problem: [
    <><rect x="9" y="6" width="26" height="32" rx="2" className="f"/><path d="M15 6h14v6H15z" className="k"/><path d="M14 19h16M14 25h16M14 31h9"/></>,
    <><rect x="6" y="14" width="22" height="22" rx="2" className="f"/><circle cx="17" cy="25" r="5"/><circle cx="29" cy="15" r="8" className="k"/><path d="M35 21l5 5" className="kk"/></>,
    <><circle cx="19" cy="25" r="11" className="f"/><circle cx="19" cy="25" r="4" className="k"/><path d="M19 10v4M19 36v4M4 25h4M30 25h4"/><path d="M36 6l-4 7h6l-4 7" className="kk"/></>,
    <><path d="M6 12h20v24H6z" className="f"/><path d="M11 19h10M11 25h10M11 31h6"/><path d="M24 22h15v11H28l-4 4z" className="k"/><path d="M29 27h6" className="kk"/></>,
  ],
  systems: [
    <><path d="M4 5h24v22H4zM4 11h24"/><path className="k" d="M8 15h7v8H8z"/><path d="M19 16h5M19 21h5"/></>,
    <><circle cx="16" cy="16" r="5" className="k"/><path d="M16 4v5M16 23v5M4 16h5M23 16h5M7.5 7.5l3.5 3.5M21 21l3.5 3.5M24.5 7.5L21 11M11 21l-3.5 3.5"/></>,
    <><path d="M6 4h20v24H6z"/><path className="k" d="M10 9h6v6h-6z"/><path d="M10 20h12M10 24h8"/></>,
    <><path d="M4 26L26 4l2 6L10 28z"/><path className="k" d="M4 26l6 2-6 1z"/><path d="M14 16l3 3M19 11l3 3"/></>,
    <><path d="M3 12L16 4l13 8v16H3z"/><path className="k" d="M10 18h12v10H10z"/><path d="M10 23h12"/></>,
    <><path d="M4 9h6l3-4h6l3 4h6v17H4z"/><circle className="k" cx="16" cy="17" r="5"/></>,
  ],
  cover: {
    colours: ['#E79A3C', '#C4533F', '#5B2A5E'],
    art: <><g fill="none" stroke="#fff"><path d="M0 236H560" strokeWidth="2.5" strokeOpacity=".9"/><path d="M0 262H560" strokeOpacity=".3"/><g strokeOpacity=".5"><circle cx="60" cy="249" r="8"/><circle cx="170" cy="249" r="8"/><circle cx="280" cy="249" r="8"/><circle cx="390" cy="249" r="8"/><circle cx="500" cy="249" r="8"/></g><path d="M280 20V70M240 70h80l-14 26h-52z" strokeWidth="2" strokeOpacity=".8"/></g><g fill="#fff"><rect x="30" y="172" width="64" height="64" rx="6" fillOpacity=".22"/><rect x="140" y="172" width="64" height="64" rx="6" fillOpacity=".3"/><rect x="248" y="172" width="64" height="64" rx="6" fillOpacity=".92"/><rect x="358" y="172" width="64" height="64" rx="6" fillOpacity=".3"/><rect x="468" y="172" width="64" height="64" rx="6" fillOpacity=".22"/><path d="M256 96h48l44 140H212z" fillOpacity=".12"/></g><path d="M268 205l9 9 17-20" fill="none" stroke="#C4533F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><circle cx="280" cy="84" r="6" fill="#F7C65A"/></>,
  },
  drawings: {
    'visual-inspection': (
      <svg viewBox="0 0 400 136" role="img" aria-label="Five metal parts on a belt, one with a marked crack" style={{ marginTop: '10px' }}><rect width="400" height="136" rx="8" fill="#F2F5FB"/><path d="M0 108H400" stroke="#BCC8E0" strokeWidth="6"/><rect x="20" y="36" width="58" height="58" rx="8" fill="#DCE4F6" stroke="#9DB2DC"/><circle cx="49" cy="65" r="13" fill="#F7F9FD" stroke="#9DB2DC"/><rect x="96" y="36" width="58" height="58" rx="8" fill="#DCE4F6" stroke="#9DB2DC"/><circle cx="125" cy="65" r="13" fill="#F7F9FD" stroke="#9DB2DC"/><rect x="172" y="36" width="58" height="58" rx="8" fill="#DCE4F6" stroke="#9DB2DC"/><circle cx="201" cy="65" r="13" fill="#F7F9FD" stroke="#9DB2DC"/><rect x="248" y="36" width="58" height="58" rx="8" fill="#DCE4F6" stroke="#9DB2DC"/><circle cx="277" cy="65" r="13" fill="#F7F9FD" stroke="#9DB2DC"/><rect x="324" y="36" width="58" height="58" rx="8" fill="#DCE4F6" stroke="#9DB2DC"/><circle cx="353" cy="65" r="13" fill="#F7F9FD" stroke="#9DB2DC"/><path d="M290 40l7 8-5 6 8 8" fill="none" stroke="#8A5A12" strokeWidth="2"/><rect className="dr" pathLength="1" x="240" y="28" width="74" height="74" rx="10" fill="none" stroke="#E8B04B" strokeWidth="2.5"/></svg>
    ),
    'digital-twin-of-a-line': (
      <svg viewBox="0 0 400 122" role="img" aria-label="A model of a line with five stations. Welding is the busiest." style={{ marginTop: '10px' }}><path d="M72 53h16" stroke="#7FA6FB" strokeWidth="2"/><path d="M152 53h16" stroke="#7FA6FB" strokeWidth="2"/><path d="M232 53h16" stroke="#7FA6FB" strokeWidth="2"/><path d="M312 53h16" stroke="#7FA6FB" strokeWidth="2"/><rect x="8" y="20" width="64" height="66" rx="8" fill="#fff" stroke="#A9BFFB" strokeWidth="1.5"/><rect x="18" y="49" width="44" height="27" rx="3" fill="#9DB7FB"/><text x="40" y="114" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#56627A">Cut</text><rect x="88" y="20" width="64" height="66" rx="8" fill="#fff" stroke="#A9BFFB" strokeWidth="1.5"/><rect x="98" y="37" width="44" height="39" rx="3" fill="#9DB7FB"/><text x="120" y="114" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#56627A">Bend</text><rect x="168" y="20" width="64" height="66" rx="8" fill="#fff" stroke="#E8B04B" strokeWidth="1.5"/><rect x="178" y="34" width="44" height="42" rx="3" fill="#172C50"/><text x="200" y="114" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#56627A">Weld</text><rect x="248" y="20" width="64" height="66" rx="8" fill="#fff" stroke="#A9BFFB" strokeWidth="1.5"/><rect x="258" y="46" width="44" height="30" rx="3" fill="#9DB7FB"/><text x="280" y="114" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#56627A">Paint</text><rect x="328" y="20" width="64" height="66" rx="8" fill="#fff" stroke="#A9BFFB" strokeWidth="1.5"/><rect x="338" y="52" width="44" height="24" rx="3" fill="#9DB7FB"/><text x="360" y="114" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#56627A">Pack</text></svg>
    ),
  },
};
