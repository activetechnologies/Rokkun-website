/* how-we-work · mobile · section "people": your person and ours meet in the middle as you scroll, with what they do together under them.
   Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';
import { Head } from './Kit';

const p = content.sections.people;

const sets = [
  { name: content.sections.ways.growingEnterprises, pairs: [
    [p.businessSponsor, p.engagementLead, p.agreeTheOutcomeApprove],
    [p.processOwner, p.businessAnalyst, p.mapHowTheWork],
    [p.iTAndDataOwners, p.dataAndIntegrationEngineers, p.grantAccessAgreeDefinitions],
    [p.riskAndCompliance, p.securityAndGovernanceLead, p.setTheGuardrailsThen],
    [p.teamsWhoUseThe, p.aIEngineers, p.testEachAgentOn],
  ] },
  { name: p.techStartups, pairs: [
    [p.founderOrCTO, p.engagementLead, p.agreeTheOutcomeSet],
    [p.productOwner, p.techLead, p.setPrioritiesEverySprint],
    [p.designer, p.productEngineers, p.turnDesignsIntoWorking],
    [p.dataAndSystemOwners, p.dataAndIntegrationEngineers, p.grantAccessAgreeDefinitions],
    [p.yourEngineers, p.rokkunEngineers, p.reviewEachOthersCode],
  ] },
];

export default function People() {
  return (
    <section className="ab-band" id="people">
      <div className="ab-w">
        <Head label={p.whoYouWorkWith} title={p.seniorPeopleOnBoth} intro={p.eachPersonOnYour} />
        <div className="rk-sw hm-sw" role="group" aria-label={p.showThePairsFor} id="hmA">
          {sets.map((s, i) => <button key={s.name} type="button" aria-pressed={i === 0}>{s.name}</button>)}
        </div>
        <p className="hm-cl" aria-hidden="true"><span>{p.yourSide}</span><span>{p.rokkun}</span></p>
        {sets.map((s, i) => (
          <ul key={s.name} className="hm-pr" hidden={i > 0}>
            {s.pairs.map(([you, us, does]) => (
              <li key={you}>
                <div>
                  <b><span className="vh">{p.yourSide}: </span>{you}</b>
                  <i aria-hidden="true"><svg viewBox="0 0 20 12"><circle cx="7" cy="6" r="5" /><circle cx="13" cy="6" r="5" /></svg></i>
                  <b><span className="vh">{p.rokkun}: </span>{us}</b>
                </div>
                <p>{does}</p>
              </li>
            ))}
          </ul>
        ))}
        <div className="hm-pn" data-rv="">
          <p><b>{p.thePeopleWhoScope}</b> {p.weNameWhoIs}</p>
          <p><b>{p.behindEveryTeam}</b> {p.ourCatalystCouncilOf}</p>
        </div>
      </div>
    </section>
  );
}
