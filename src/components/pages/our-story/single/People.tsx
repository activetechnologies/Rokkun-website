/* our-story · single · section "people". Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';

const c = content.sections;

export default function People() {
  return (
    <section className="ab-band os-band" id="people">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head" data-rv="">
          <div>
            <span className="ab-k">{c.people.leadership}
            </span>
            <h2 className="ab-h2">{c.people.thePeopleBehindRokkun}
            </h2>
          </div>
          <p className="ab-intro">{c.people.seniorPeopleLeadEvery}
          </p>
        </div>{" "}
        <div className="ap-gr">
          <p className="ap-k">{c.people.leadership}
          </p>
          <ul className="ap-l" data-st="">
            <li className="ap-c">
              <span className="ap-ph">
                <img src="/images/pages/our-story/people/akshay-agarwal.jpg" alt={c.people.akshayAgarwal} width="480" height="600" loading="lazy" decoding="async" />
              </span>
              <span className="ap-tx">
                <b>{c.people.akshayAgarwal}
                </b>
                <span>{c.people.founderAndChiefExecutive}
                </span>
              </span>
            </li>
            <li className="ap-c">
              <span className="ap-ph">
                <img src="/images/pages/our-story/people/satish-chandra.jpg" alt={c.people.satishChandra} width="480" height="600" loading="lazy" decoding="async" />
              </span>
              <span className="ap-tx">
                <b>{c.people.satishChandra}
                </b>
                <span>{c.people.vPResearchAndSolutioning}
                </span>
              </span>
            </li>
            <li className="ap-c">
              <span className="ap-ph">
                <img src="/images/pages/our-story/people/rakesh-n.jpg" alt={c.people.rakeshN} width="480" height="600" loading="lazy" decoding="async" />
              </span>
              <span className="ap-tx">
                <b>{c.people.rakeshN}
                </b>
                <span>{c.people.vPDigitalPODTeams}
                </span>
              </span>
            </li>
            <li className="ap-c">
              <span className="ap-ph">
                <img src="/images/pages/our-story/people/sreeraj-r.jpg" alt={c.people.sreerajR} width="480" height="600" loading="lazy" decoding="async" />
              </span>
              <span className="ap-tx">
                <b>{c.people.sreerajR}
                </b>
                <span>{c.people.technicalLead}
                </span>
              </span>
            </li>
          </ul>
        </div>{" "}
        <div className="ap-gr">
          <p className="ap-k">{c.people.partners}
          </p>
          <ul className="ap-l" data-st="">
            <li className="ap-c">
              <span className="ap-ph">
                <img src="/images/pages/our-story/people/jabir-sola.jpg" alt={c.people.jabirSola} width="480" height="600" loading="lazy" decoding="async" />
              </span>
              <span className="ap-tx">
                <b>{c.people.jabirSola}
                </b>
                <span>{c.people.directorUnitedKingdom}
                </span>
              </span>
            </li>
            <li className="ap-c">
              <span className="ap-ph">
                <img src="/images/pages/our-story/people/barry-nguyen.jpg" alt={c.people.barryNguyen} width="480" height="600" loading="lazy" decoding="async" />
              </span>
              <span className="ap-tx">
                <b>{c.people.barryNguyen}
                </b>
                <span>{c.people.partnerAustralia}
                </span>
              </span>
            </li>
            <li className="ap-c">
              <span className="ap-ph">
                <img src="/images/pages/our-story/people/ritesh.jpg" alt={c.people.ritesh} width="480" height="600" loading="lazy" decoding="async" />
              </span>
              <span className="ap-tx">
                <b>{c.people.ritesh}
                </b>
                <span>{c.people.channelPartnerIndia}
                </span>
              </span>
            </li>
            <li className="ap-c ap-cc">
              <span className="ap-cn">
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <circle cx="32" cy="16" r="7" className="k" />
                  <circle cx="12" cy="32" r="6" />
                  <circle cx="52" cy="32" r="6" />
                  <circle cx="20" cy="50" r="6" />
                  <circle cx="44" cy="50" r="6" />
                  <path d="M32 23v9M18 32h28M24 46l8-14 8 14" />
                </svg>
                <b>{c.people.catalystCouncil}
                </b>
                <span>{c.people.fiveStrategicMentorsWho}
                </span>
              </span>
            </li>
          </ul>
        </div>{" "}
        <p className="os-more">
          <span>{c.people.wantToWorkWith}
          </span>
          <a className="ab-lk" href="/careers">
            <span>{c.people.seeCareersAtRokkun}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
