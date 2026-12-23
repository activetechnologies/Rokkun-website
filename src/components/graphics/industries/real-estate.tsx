/* Real estate: the drawings of the industry page (problem icons, system icons, sample drawings) and the picture on its overview card. */
import type { IndustryGraphics } from './types';

export const graphics: IndustryGraphics = {
  problem: [
    <><path d="M6 20L22 7l16 13v18H6z" className="f"/><path d="M17 38V26h10v12z" className="k"/><path d="M34 8a6 6 0 0 1 5 5M34 3a11 11 0 0 1 10 10" className="kk"/></>,
    <><path d="M8 8h28v22H20l-7 7v-7H8z" className="f"/><path d="M17 23l8-8M23 13a4 4 0 0 1 6 5l-4 1-1-1z" className="kk"/><circle cx="16" cy="24" r="3" className="k"/></>,
    <><path d="M8 38V16h16v22z" className="f"/><path d="M12 38V8h24M30 8v9M12 14l8-6"/><path d="M26 17h8v7h-8z" className="k"/><path d="M12 23h8M12 29h8" className="kk"/></>,
    <><path d="M10 6h18l7 7v25H10z" className="f"/><path d="M28 6v7h7"/><path d="M15 18h14v7H15z" className="k"/><path d="M15 30h8M27 31l2 2 4-5" className="kk"/></>,
  ],
  systems: [
    <><circle className="k" cx="12" cy="11" r="5"/><path d="M4 27c1-8 15-8 16 0M21 7a5 5 0 0 1 0 9M23 20c4 1 5 4 5 7"/></>,
    <><path d="M4 6h24v20H4zM4 12h24"/><path className="k" d="M8 16h7v6H8z"/><path d="M19 17h5M19 21h5"/></>,
    <><path d="M6 28V6h12v22M18 13h8v15M3 28h26"/><path className="k" d="M10 10h4v4h-4z"/><path d="M10 18h4M10 23h4"/></>,
    <><rect x="3" y="7" width="26" height="18" rx="2"/><path d="M3 12h26"/><path className="k" d="M7 17h8v4H7z"/></>,
    <><circle cx="16" cy="16" r="12"/><path className="k" d="M16 16l6-6a8 8 0 1 0 0 12z"/><path d="M16 16h8"/></>,
    <><path d="M7 4h13l6 6v18H7z"/><path d="M20 4v6h6"/><path className="k" d="M11 15h11v8H11z"/></>,
  ],
  cover: {
    colours: ['#2AA7B8', '#2C6FD8', '#1D3A8A'],
    art: <><g fill="#fff"><rect x="50" y="130" width="84" height="150" fillOpacity=".18"/><rect x="146" y="70" width="96" height="210" fillOpacity=".34"/><rect x="254" y="30" width="110" height="250" fillOpacity=".9"/><rect x="376" y="100" width="88" height="180" fillOpacity=".3"/><rect x="476" y="160" width="60" height="120" fillOpacity=".18"/></g><g fill="#2C6FD8"><path d="M270 50h20v20h-20zM300 50h20v20h-20zM330 50h20v20h-20zM270 84h20v20h-20zM330 84h20v20h-20zM270 118h20v20h-20zM300 118h20v20h-20zM330 118h20v20h-20zM270 152h20v20h-20zM300 152h20v20h-20zM330 152h20v20h-20zM270 186h20v20h-20zM300 186h20v20h-20zM330 186h20v20h-20z" fillOpacity=".45"/></g><rect x="300" y="84" width="20" height="20" fill="#F7C65A"/></>,
  },
  drawings: {
    'moving-in-and-out': (
      <svg viewBox="0 0 400 150" role="img" aria-label="Floor plan of an apartment with two marked spots" style={{ marginTop: '10px' }}><rect width="400" height="150" rx="8" fill="#F2F5FB"/><path d="M40 18h320v114H40zM170 18v46M170 92v40M170 78h-60M40 78h40M270 18v64h90M270 108v24" fill="none" stroke="#8FA6D8" strokeWidth="4"/><circle className="dr" pathLength="1" cx="108" cy="48" r="13" fill="none" stroke="#E8B04B" strokeWidth="3"/><circle cx="108" cy="48" r="4" fill="#8A5A12"/><circle className="dr" pathLength="1" cx="316" cy="110" r="13" fill="none" stroke="#E8B04B" strokeWidth="3"/><circle cx="316" cy="110" r="4" fill="#8A5A12"/></svg>
    ),
    'digital-twin-of-a-building': (
      <svg viewBox="0 0 400 132" role="img" aria-label="A model of two floors with the temperature of six areas. One is too warm at 27 degrees." style={{ marginTop: '10px' }}><rect x="70" y="16" width="80" height="48" rx="6" fill="#E9EFFE" stroke="#A9BFFB" strokeWidth="1.5"/><text x="110" y="48" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#172C50">22°</text><rect x="158" y="16" width="80" height="48" rx="6" fill="#E9EFFE" stroke="#A9BFFB" strokeWidth="1.5"/><text x="198" y="48" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#172C50">23°</text><rect x="246" y="16" width="80" height="48" rx="6" fill="#E9EFFE" stroke="#A9BFFB" strokeWidth="1.5"/><text x="286" y="48" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#172C50">22°</text><rect x="70" y="72" width="80" height="48" rx="6" fill="#FFF3E2" stroke="#E8B04B" strokeWidth="1.5"/><text x="110" y="104" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#172C50">27°</text><rect x="158" y="72" width="80" height="48" rx="6" fill="#E9EFFE" stroke="#A9BFFB" strokeWidth="1.5"/><text x="198" y="104" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#172C50">22°</text><rect x="246" y="72" width="80" height="48" rx="6" fill="#E9EFFE" stroke="#A9BFFB" strokeWidth="1.5"/><text x="286" y="104" textAnchor="middle" fontFamily="Inter" fontSize="21" fontWeight="500" fill="#172C50">21°</text></svg>
    ),
  },
};
