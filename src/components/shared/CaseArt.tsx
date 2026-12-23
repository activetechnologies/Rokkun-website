/** Cover artwork for the shared case study section: one picture per industry group. */
function Health() {
  return (
    <svg className="rkc-svg" viewBox="0 0 560 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <defs>
                    <linearGradient id="rkc-health-cg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#E9876A" />
                      <stop offset=".55" stopColor="#A93C72" />
                      <stop offset="1" stopColor="#5E2A6E" />
                    </linearGradient>
                    <pattern id="rkc-health-cd" width="16" height="16" patternUnits="userSpaceOnUse">
                      <circle cx="1" cy="1" r="1" fill="#fff" fillOpacity=".14" />
                    </pattern>
                    <radialGradient id="rkc-health-cr" cx=".2" cy=".05" r=".8">
                      <stop offset="0" stopColor="#fff" stopOpacity=".22" />
                      <stop offset="1" stopColor="#fff" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="560" height="420" fill="url(#rkc-health-cg)" />
                  <rect width="560" height="420" fill="url(#rkc-health-cd)" />
                  <rect width="560" height="420" fill="url(#rkc-health-cr)" />
                  <g className="rkc-art">
                    <g fill="none" stroke="#fff" strokeLinecap="round">
                      <circle cx="430" cy="150" r="70" strokeOpacity=".22" />
                      <circle cx="430" cy="150" r="110" strokeOpacity=".16" />
                      <circle cx="430" cy="150" r="150" strokeOpacity=".1" />
                      <path d="M430 80a70 70 0 0 1 66 93" strokeWidth="2.5" strokeOpacity=".9" />
                      <path d="M0 300h150l18-30 22 56 24-92 22 66h324" strokeWidth="1.5" strokeOpacity=".45" />
                    </g>
                    <circle cx="214" cy="234" r="5" fill="#F7C65A" />
                  </g>
                </svg>
  );
}

function Fintech() {
  return (
    <svg className="rkc-svg" viewBox="0 0 560 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <defs>
                    <linearGradient id="rkc-fintech-cg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#1C9C93" />
                      <stop offset=".55" stopColor="#2349B8" />
                      <stop offset="1" stopColor="#1B2E7A" />
                    </linearGradient>
                    <pattern id="rkc-fintech-cd" width="16" height="16" patternUnits="userSpaceOnUse">
                      <circle cx="1" cy="1" r="1" fill="#fff" fillOpacity=".14" />
                    </pattern>
                    <radialGradient id="rkc-fintech-cr" cx=".2" cy=".05" r=".8">
                      <stop offset="0" stopColor="#fff" stopOpacity=".22" />
                      <stop offset="1" stopColor="#fff" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="560" height="420" fill="url(#rkc-fintech-cg)" />
                  <rect width="560" height="420" fill="url(#rkc-fintech-cd)" />
                  <rect width="560" height="420" fill="url(#rkc-fintech-cr)" />
                  <g className="rkc-art">
                    <g fill="none" stroke="#fff" strokeLinecap="round">
                      <path d="M40 330h480" strokeOpacity=".18" />
                      <path d="M40 270h480M40 210h480M40 150h480" strokeOpacity=".08" />
                      <path d="M40 300C120 296 150 250 210 250s100 -40 150 -70 110 -70 160 -90" strokeWidth="2.5" strokeOpacity=".9" />
                      <path d="M40 318C120 314 170 290 230 286s110 -22 170 -40 90 -30 120 -38" strokeWidth="1.5" strokeOpacity=".3" />
                    </g>
                    <circle cx="520" cy="90" r="5" fill="#F7C65A" />
                  </g>
                </svg>
  );
}

function Logistics() {
  return (
    <svg className="rkc-svg" viewBox="0 0 560 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <defs>
                    <linearGradient id="rkc-logistics-cg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#6C4AD6" />
                      <stop offset=".55" stopColor="#2C5FD8" />
                      <stop offset="1" stopColor="#1A2F7E" />
                    </linearGradient>
                    <pattern id="rkc-logistics-cd" width="16" height="16" patternUnits="userSpaceOnUse">
                      <circle cx="1" cy="1" r="1" fill="#fff" fillOpacity=".14" />
                    </pattern>
                    <radialGradient id="rkc-logistics-cr" cx=".2" cy=".05" r=".8">
                      <stop offset="0" stopColor="#fff" stopOpacity=".22" />
                      <stop offset="1" stopColor="#fff" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="560" height="420" fill="url(#rkc-logistics-cg)" />
                  <rect width="560" height="420" fill="url(#rkc-logistics-cd)" />
                  <rect width="560" height="420" fill="url(#rkc-logistics-cr)" />
                  <g className="rkc-art">
                    <g fill="none" stroke="#fff" strokeLinecap="round">
                      <path d="M30 340C140 330 160 240 260 230S420 120 530 100" strokeWidth="2" strokeOpacity=".85" strokeDasharray="1 9" />
                      <path d="M30 380C170 360 200 300 300 290S460 210 540 200" strokeWidth="1.5" strokeOpacity=".25" />
                      <circle cx="30" cy="340" r="6" strokeOpacity=".9" />
                      <circle cx="260" cy="230" r="6" strokeOpacity=".9" />
                    </g>
                    <circle cx="530" cy="100" r="6" fill="#F7C65A" />
                  </g>
                </svg>
  );
}

const ART = { health: Health, fintech: Fintech, logistics: Logistics };

export type CaseArtName = keyof typeof ART;

export default function CaseArt({ name }: { name: CaseArtName }) {
  const Art = ART[name];
  return <Art />;
}
