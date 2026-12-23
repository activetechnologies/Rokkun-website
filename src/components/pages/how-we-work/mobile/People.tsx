/* how-we-work · mobile · section "people". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';

const c = content.sections;

export default function People() {
  return (
    <section className="s gy" id="people" data-ch="Who you work with">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.people.whoYouWorkWith}
          </span>
          <h2 className="h2 kt">{c.people.seniorPeopleOnBoth}
          </h2>
          <p className="ld rv">{c.people.eachPersonOnYour}
          </p>
        </div>{" "}
        <div className="ppm-aud rv" role="radiogroup" aria-label={c.people.showThePairsFor}>
          <button type="button" role="radio" aria-checked="true" data-a="ent">{c.ways.growingEnterprises}
          </button>
          <button type="button" role="radio" aria-checked="false" data-a="st">{c.people.techStartups}
          </button>
        </div>{" "}
        <div className="ppm-set" data-a="ent">
          <OpenRows>
<OpenRow group="people-1" n="01" title={c.people.businessSponsor} tag={c.people.yourSide} open>
<p className="rk-ct-d">{c.people.agreeTheOutcomeApprove}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.engagementLead}
                    </li>
                  </ul>
</OpenRow>
<OpenRow group="people-1" n="02" title={c.people.processOwner} tag={c.people.yourSide}>
<p className="rk-ct-d">{c.people.mapHowTheWork}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.businessAnalyst}
                    </li>
                  </ul>
</OpenRow>
<OpenRow group="people-1" n="03" title={c.people.iTAndDataOwners} tag={c.people.yourSide}>
<p className="rk-ct-d">{c.people.grantAccessAgreeDefinitions}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.dataAndIntegrationEngineers}
                    </li>
                  </ul>
</OpenRow>
<OpenRow group="people-1" n="04" title={c.people.riskAndCompliance} tag={c.people.yourSide}>
<p className="rk-ct-d">{c.people.setTheGuardrailsThen}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.securityAndGovernanceLead}
                    </li>
                  </ul>
</OpenRow>
<OpenRow group="people-1" n="05" title={c.people.teamsWhoUseThe} tag={c.people.yourSide}>
<p className="rk-ct-d">{c.people.testEachAgentOn}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.aIEngineers}
                    </li>
                  </ul>
</OpenRow>
</OpenRows>
        </div>{" "}
        <div className="ppm-set" data-a="st" hidden>
          <OpenRows>
<OpenRow group="people-2" n="01" title={c.people.founderOrCTO} tag={c.people.yourSide} open>
<p className="rk-ct-d">{c.people.agreeTheOutcomeSet}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.engagementLead}
                    </li>
                  </ul>
</OpenRow>
<OpenRow group="people-2" n="02" title={c.people.productOwner} tag={c.people.yourSide}>
<p className="rk-ct-d">{c.people.setPrioritiesEverySprint}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.techLead}
                    </li>
                  </ul>
</OpenRow>
<OpenRow group="people-2" n="03" title={c.people.designer} tag={c.people.yourSide}>
<p className="rk-ct-d">{c.people.turnDesignsIntoWorking}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.productEngineers}
                    </li>
                  </ul>
</OpenRow>
<OpenRow group="people-2" n="04" title={c.people.dataAndSystemOwners} tag={c.people.yourSide}>
<p className="rk-ct-d">{c.people.grantAccessAgreeDefinitions}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.dataAndIntegrationEngineers}
                    </li>
                  </ul>
</OpenRow>
<OpenRow group="people-2" n="05" title={c.people.yourEngineers} tag={c.people.yourSide}>
<p className="rk-ct-d">{c.people.reviewEachOthersCode}
                  </p>
                  <p className="rk-ct-ol">{c.people.worksWithAtRokkun}
                  </p>
                  <ul className="rk-ct-o">
                    <li>{c.people.rokkunEngineers}
                    </li>
                  </ul>
</OpenRow>
</OpenRows>
        </div>{" "}
        <ul className="ppm-tl rv">
          <li>
            <b>{c.people.thePeopleWhoScope}
            </b>{" "}{c.people.weNameWhoIs}
          </li>
          <li>
            <b>{c.people.behindEveryTeam}
            </b>{" "}{c.people.ourCatalystCouncilOf}
          </li>
        </ul>{" "}
      </div>{" "}
    </section>
  );
}
