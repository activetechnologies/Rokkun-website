/* our-story · single · section "why". Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';

const c = content.sections;

export default function Why() {
  return (
    <section className="ab-band os-band" id="why">{" "}
      <div className="ab-w">{" "}
        <div className="aw-g">{" "}
          <div className="aw-hd" data-rv="">
            <span className="ab-k">{c.why.whyWeExist}
            </span>
            <h2 className="ab-h2">{c.why.bigEnoughToCarry}
            </h2>{" "}
            <p className="ab-intro">{c.why.growingCompaniesAndTech}
            </p>
          </div>{" "}
          <div className="aw-ch">
            <svg className="aw-svg" viewBox="0 0 560 316" role="img" aria-labelledby="awT">
              <title id="awT">{"Two lines across partner size: the ability to carry business-critical risk rises with size, senior attention on your work falls. They cross in the middle, where Rokkun sits."}
              </title>
              <defs>
                <linearGradient id="awG" x1="0" x2="1">
                  <stop offset="0" stopColor="#F2C894" />
                  <stop offset=".5" stopColor="#7FD0D8" />
                  <stop offset="1" stopColor="#386AF8" />
                </linearGradient>
              </defs>
              <g className="aw-grid">
                <path d="M40 40H540M40 110H540M40 180H540M40 250H540" />
              </g>
              <path className="aw-ax" d="M40 282H540" />
              <rect className="aw-zone" x="236" y="28" width="108" height="242" rx="10" />
              <path className="aw-a" d="M40 250 C180 240 240 190 290 150 S430 60 540 50" pathLength="1" />
              <path className="aw-b" d="M40 50 C180 60 240 110 290 150 S430 240 540 250" pathLength="1" />
              <g className="aw-pin">
                <circle cx="290" cy="150" r="16" className="aw-ring" />
                <circle cx="290" cy="150" r="6" className="aw-dot" />
              </g>
              <text className="aw-la" x="540" y="38" textAnchor="end">{"Can carry business-critical risk"}
              </text>
              <text className="aw-lb" x="540" y="274" textAnchor="end">{"Senior attention on your work"}
              </text>
              <text className="aw-x" x="40" y="306">{"Smaller partner"}
              </text>
              <text className="aw-x" x="540" y="306" textAnchor="end">{"Larger partner"}
              </text>
              <text className="aw-r" x="290" y="20" textAnchor="middle">{"Rokkun"}
              </text>
            </svg>
            <div className="aw-lg" aria-hidden="true">
              <span className="lg-a">
                <i />{c.why.canCarryBusinessCritical}
              </span>
              <span className="lg-b">
                <i />{c.why.seniorAttentionOnYour}
              </span>
              <span className="lg-r">
                <i />{c.why.rokkunSitsWhereBoth}
              </span>
              <span className="lg-x">
                <em>{c.why.smallerPartner}
                </em>
                <em>{c.why.largerPartner}
                </em>
              </span>
            </div>
          </div>{" "}
        </div>{" "}
        <ol className="aw-pts" data-st="">
          <li className="">
            <b>{c.why.freelancersAndSmallShops}
            </b>
            <span>{c.why.closeToYourWork}
            </span>
          </li>
          <li className="me">
            <b>{c.why.rokkun}
            </b>
            <span>{c.why.complexSystemsBuiltAnd}
            </span>
          </li>
          <li className="">
            <b>{c.why.globalConsultancies}
            </b>
            <span>{c.why.builtForFortune500}
            </span>
          </li>
        </ol>{" "}
      </div>{" "}
    </section>
  );
}
