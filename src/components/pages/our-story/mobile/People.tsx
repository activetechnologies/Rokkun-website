/* our-story · mobile · section "people": one switch, two groups of four in the same place. Words live in src/content/pages/our-story.ts. */
import { content } from '@/content/pages/our-story';

const p = content.sections.people;

const groups = [
  { name: p.leadership, people: [
    ['akshay-agarwal', p.akshayAgarwal, p.founderAndChiefExecutive], ['satish-chandra', p.satishChandra, p.vPResearchAndSolutioning],
    ['rakesh-n', p.rakeshN, p.vPDigitalPODTeams], ['sreeraj-r', p.sreerajR, p.headOfAIEngineering],
  ] },
  { name: p.partners, people: [
    ['jabir-sola', p.jabirSola, p.directorUnitedKingdom], ['barry-nguyen', p.barryNguyen, p.partnerAustralia], ['ritesh', p.ritesh, p.channelPartnerIndia],
  ] },
];

export default function People() {
  return (
    <section className="ab-band os-band" id="people">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{p.leadership}</span>
            <h2 className="ab-h2 h2">{p.thePeopleBehindRokkun}</h2>
          </div>
          <p className="ab-intro st-lead">{p.seniorPeopleLeadEvery}</p>
        </div>
        <div className="rk-sw sm-sw" role="tablist" aria-label={p.thePeopleBehindRokkun} id="smPt">
          {groups.map((g, i) => (
            <button key={g.name} type="button" role="tab" id={`smPt${i}`} aria-controls={`smPp${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>{g.name}</button>
          ))}
        </div>
        <div className="sm-pp">
          {groups.map((g, i) => (
            <div key={g.name} id={`smPp${i}`} role="tabpanel" aria-labelledby={`smPt${i}`} className={i === 0 ? 'on' : undefined}>
              <ul>
                {g.people.map(([file, name, role]) => (
                  <li key={file}>
                    <span className="ap-ph"><img src={`/images/pages/our-story/people/${file}.jpg`} alt={name} width="480" height="600" loading="lazy" decoding="async" /></span>
                    <b>{name}</b>
                    <span className="r">{role}</span>
                  </li>
                ))}
                {i === 1 && (
                  <li className="cc">
                    <b>{p.catalystCouncil}</b>
                    <span className="r">{p.fiveStrategicMentorsWho}</span>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <p className="os-more">
          <span>{p.wantToWorkWith}</span>
          <a className="ab-lk" href="/careers"><span>{p.seeCareersAtRokkun}</span> <b aria-hidden="true">{'→'}</b></a>
        </p>
      </div>
    </section>
  );
}
