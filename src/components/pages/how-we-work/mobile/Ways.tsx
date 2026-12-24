/* how-we-work · mobile · section "ways": four ways as cards in a wallet; a tap pulls one out. Outcome-based pricing opens in a drawer (#obp).
   Words live in src/content/pages/how-we-work.ts. */
import { Drawer } from '@/components/shared/AboutDock';
import { content } from '@/content/pages/how-we-work';
import { href } from '@/lib/href';
import { Head, More, Onward } from './Kit';

const w = content.sections.ways;

const ways = [
  { id: 'a', name: w.outcomeBased, who: w.forAITransformation, text: w.youPayForAgents, bill: w.perAgentAndONICX, best: w.youAreTransformingThe, end: w.agentsInProductionEach, href: '#obp', link: w.howOutcomeBasedPricing },
  { id: 'b', name: w.fixedScopeProject, who: w.aDefinedScope, text: w.scopeTimelineAndPrice, bill: w.fixedFeeByMilestone, best: w.youKnowWhatYou, end: w.softwareInProductionAll, href: href('product-engineering'), link: w.productAndSoftwareEngineering },
  { id: 'c', name: w.timeAndMaterials, who: w.aMovingRoadmap, text: w.sprintBySprintWith, bill: w.actualEffortPerSprint, best: w.theRoadmapIsMoving, end: w.whateverEachSprintShips, href: '#faq-3', link: w.howWePriceThe },
  { id: 'd', name: w.dedicatedTeam, who: w.yourTeamMoreEngineers, text: w.seniorEngineersInsideYour, bill: w.monthlyPerEngineer, best: w.youWantToLead, end: w.aTeamThatShips, href: href('remote-teams'), link: w.remoteTeams },
];

export default function Ways() {
  return (
    <section className="ab-band st-core" id="ways">
      <div className="ab-w">
        <Head label={w.waysToWorkWith} title={w.fourWaysToWork} intro={w.fourWaysToWork2} />
        <div className="hm-wl" id="hmL" data-st="">
          {ways.map((x, i) => (
            <article key={x.id} className={i === 0 ? `${x.id} on` : x.id}>
              <h3>
                <button type="button" aria-expanded={i === 0} aria-controls={`hmL${i}`}>
                  <span><small>{x.who}</small>{x.name}</span>
                  <i aria-hidden="true" />
                </button>
              </h3>
              <div className="b" id={`hmL${i}`}>
                <div>
                  <p>{x.text}</p>
                  <dl>
                    <div><dt>{w.howItsBilled}</dt><dd>{x.bill}</dd></div>
                    <div><dt>{w.bestWhen}</dt><dd>{x.best}</dd></div>
                    <div><dt>{w.youEndWith}</dt><dd>{x.end}</dd></div>
                  </dl>
                  <More href={x.href}>{x.link}</More>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="hm-nt" data-rv="">{w.rangesAreConfirmedFor}</p>
        <Onward lead={w.notSureWhichFits} href="/contact">{w.talkItThroughWith}</Onward>
      </div>
    </section>
  );
}

const how = [[w.pricedLayerByLayer, w.eachLayerOfRokkun], [w.spreadOver24Months, w.theCostOfEach], [w.checkedAtMonthThree, w.ifAnAgentHasnt]];

export function PricingDrawer() {
  return (
    <Drawer id="obp" title={w.howOutcomeBasedPricing}>
      <div className="hm-ob" id="hmO" data-s="y">
        <p className="s">{w.forGrowingEnterprisesOn}</p>
        <p>{w.whenWeTakeYou}</p>
        <div className="bx">
          <div className="rk-sw" role="group" aria-label={w.showWhatHappens}>
            <button type="button" aria-pressed="true" data-s="y">{w.deliversValue}</button>
            <button type="button" aria-pressed="false" data-s="n">{w.noValueByMonth}</button>
          </div>
          <p className="k"><b>{w.oneAgent}</b> {w.costSpreadOver24}</p>
          <div className="br" aria-hidden="true">
            <em>{w.valueCheck}</em>
            <span>{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ transitionDelay: `${i * 24}ms` }} />)}</span>
            <small>{w.month1}</small><small>{w.month24}</small>
          </div>
          <div className="cs" aria-live="polite">
            <div className="y"><p>{w.itDeliversValueIn}</p><p className="w"><span>{w.yourWallet}</span><b>{w.noCreditNeeded}</b></p></div>
            <div className="n"><p>{w.noValueByMonth2}</p><p className="w"><span>{w.yourWallet}</span><b>{w.months1To3}</b></p></div>
          </div>
        </div>
        <dl>{how.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </div>
    </Drawer>
  );
}
