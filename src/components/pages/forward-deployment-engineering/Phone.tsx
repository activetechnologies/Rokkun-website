/* forward-deployment-engineering: the layout for phones and upright tablets (980px and below). Section order is the page order. Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content, offer } from '@/content/pages/forward-deployment-engineering';
import { Deck, Dock, Faq, Go, Head, Hero, Paragraph, Section, Swap, Why } from '@/components/phone/kit';
import { Build, How, Situations, StartupOffer, Steps } from '@/components/phone/startup';
import { href } from '@/lib/href';
import { howWeWork } from './howWeWork';

const c = content.sections;

function Problem() {
  return (
    <Situations eyebrow={c.problem.whereStartupsGetStuck} title={c.problem.theDealIsSigned} lead={c.problem.sellingToLargerCustomers} start={c.problem.whereWeStart} end={c.problem.getEachCustomerLive} items={[
      [c.problem.signedButNotLive, c.problem.goLiveWaitsFor, c.problem.deployAtYourCustomers, '#offer-1'],
      [c.problem.yourBestEngineersAre, c.problem.thePeopleWhoShould, c.problem.runTheRollout, '#offer-3'],
      [c.problem.theAIWorkedIn, c.problem.theirDocumentsPermissionsAnd, c.problem.connectTheirSystemsAnd, '#offer-2'],
      [c.problem.customVersionsYouCant, c.problem.eachCustomerWantsIt, c.problem.customiseAndConnect, '#offer-2'],
    ]} />
  );
}

/** One product, five customers: everything around the product changes with the choice, the product itself never does. */
function Fit() {
  const f = c.fit;
  const sides = [[f.theirPeople, f.setting], [f.theirRules, f.setting], [f.theirWorkflows, f.extension], [f.theirSystems, f.connector], [f.theirAINeeds, f.tested], [f.theirCloud, f.installKit]] as const;
  const customers = [
    [f.aHospitalNetwork, f.healthAndFitness, f.theirOwnAzureSubscription2, [f.staffSignInWith, f.patientDataStaysIn, f.aDischargeChecklistFor, f.patientRecordsThroughA, f.answersOnlyFromFiles, f.theirOwnAzureSubscription]],
    [f.aRegionalBank, f.fintech, f.theirAWSAccountPrivate, [f.oktaWithASecond, f.noCustomerDataLeaves, f.twoApprovalsOnPayments, f.paymentEventsFromTheir, f.aPrivateModelInside, f.theirAWSAccountPrivate2]],
    [f.aFreightForwarder, f.logisticsAndSupplyChain, f.aDedicatedInstanceIn, [f.googleSignInFor, f.monthlyUsageReportsFor, f.customsFieldsOnEvery, f.ordersAndShipmentsFrom, f.shippingDocumentsReadBy, f.aDedicatedInstanceIn2]],
    [f.aHotelGroup, f.hospitality, f.theirGoogleCloudProject, [f.entraIDWithRoles, f.cardDetailsNeverStored, f.loyaltyTiersInThe, f.bookingsFromTheirProperty, f.guestMessagesAnsweredIn, f.theirGoogleCloudProject2]],
    [f.aPropertyManager, f.realEstate, f.theirOwnServersOn, [f.oktaWithLimitedAccess, f.leasesKeptForSeven, f.aRenewalFlowWith, f.leasesAndPaymentsFrom, f.leaseQuestionsAnsweredFrom, f.theirOwnServersOn2]],
  ] as const;
  const row = (i: number) => <li key={i} style={{ '--i': i }}><small>{sides[i][0]}</small><b><Swap of={customers.map((x) => x[3][i])} /></b><em>{sides[i][1]}</em></li>;
  return (
    <Section id="fit">
      <Head eyebrow={f.everyCustomerIsDifferent} title={f.oneProductEveryCustomers} lead={f.pickACustomerEverything} />
      <Deck look="scroll" className="ps-ft" label={f.sampleCustomers}
        top={(
          <figure className="ps-mp">
            <figcaption className="pk-cap"><b>{f.deploymentMap}</b><span>{c.offer.sample}</span></figcaption>
            <ul>{[0, 1, 2].map(row)}</ul>
            <p><b>{f.yourProduct} {f.v42}</b><span>{f.unchanged}</span></p>
            <ul>{[3, 4, 5].map(row)}</ul>
          </figure>
        )}
        items={customers.map(([name, field, text]) => ({ name, tab: name, body: <><p className="pk-lb in">{field}</p><h3 className="in">{name}</h3><p className="in">{text}</p></> }))} />
      <p className="pk-tx">{f.connectorsExtensionsAndInstall}</p>
      <ul className="ps-wy ps-wh"><li><span>{f.sellingToEnterprisesSee}</span> <Go to={href('data-and-systems')}>{f.howEnterprisesPrepareTheir}</Go></li></ul>
    </Section>
  );
}

/** Six requests, four trays: each request lights the tray it lands in, and none becomes a fork. */
function Loop() {
  const l = c.loop, f = c.fit;
  const trays = [[l.setUpAsA, l.alreadyInYourProduct, '0 3'], [l.builtAsAnExtension, l.customisedOutsideYourCore, '1'], [l.sentToYourRoadmap, l.withEveryCustomerWho, '2 5'], [l.solvedWithoutCode, l.yourProductStaysAs, '4']] as const;
  const asks = [[l.onlyWardManagersShould2, f.healthAndFitness, l.hospitalNetworkWhatWe], [l.sendEveryChangeTo2, f.fintech, l.regionalBankWhatWe], [l.approveRefundsAboveA2, f.hospitality, l.hotelGroupWhatWe], [l.showDeliveryTimesIn2, f.logisticsAndSupplyChain, l.freightForwarderWhatWe], [l.aCustomPDFReport2, f.realEstate, l.propertyManagerWhatWe], [l.aVersionWithOur2, f.fintech, l.regionalBankWhatWe2]] as const;
  return (
    <Section id="loop">
      <Head eyebrow={l.fromCustomersToRoadmap} title={l.whatCustomersAskFor} lead={l.customerRequestsAreWhere} />
      <Deck look="nums" className="ps-lo" label={l.customerRequests}
        top={<ul className="ps-ty">{trays.map(([name, text, on]) => <li key={name} data-on={on}><b>{name}</b><span>{text}</span></li>)}</ul>}
        items={asks.map(([ask, field, did], i) => ({ name: ask, tab: String(i + 1).padStart(2, '0'), body: <><p className="pk-lb in">{field}</p><h3 className="in">{ask}</h3><p className="in">{did}</p></> }))} />
      <Steps items={[[l.aI, l.groupsTheSameAsk], [l.ourEngineer, l.proposesTheAnswer], [l.yourProductLead, l.decidesWhatReachesThe]]} />
    </Section>
  );
}

function Rokkun() {
  return (
    <Why c={c.rokkun} title={c.rokkun.yourDeploymentTeamWithout} end={[c.rokkun.checkedAgainst, c.rokkun.yourNextGoLive]}
      reasons={[[c.rokkun.yourCustomerYourName, c.rokkun.youKeepTheCustomer], [c.rokkun.aIDraftsEngineersOwn, c.rokkun.aIDraftsInstallCode], [c.rokkun.trustedInsideTheirSystems, c.rokkun.rokkunIsISO27001], [c.rokkun.readyWhenTheDeal, c.rokkun.signedContractToFirst]]} />
  );
}

function Questions() {
  return (
    <Faq c={c.faq} title={c.faq.beforeYouBringIn}
      fit={[[c.faq.theRightFitWhen, [c.faq.youSellToLarger, c.faq.yourCoreEngineersSpend, c.faq.yourProductMustRun]], [c.faq.notTheRightFit, [c.faq.yourProductIsSelf, <>{c.faq.youNeedMoreEngineers} <a className="rk-il" href={href('product-engineering')}>{c.offer.productAndSoftwareEngineering}</a>)</>]]]}
      items={([
        [c.faq.whatIsForwardDeployment, c.faq.engineersWhoWorkAt, c.faq.seeTheThreeWays, '#offer'],
        [c.faq.howIsThisDifferent, c.faq.aRemoteTeamBuilds, c.offer.productAndSoftwareEngineering, href('product-engineering')],
        [c.faq.whoDoesMyCustomer, c.faq.youYouKeepThe, c.faq.seeWhyFoundersChoose, '#rokkun'],
        [c.faq.wontThisTurnMy, c.faq.thatIsTheMain, c.faq.seeHowWeSort, '#loop'],
        [c.faq.howDoesAIChange, c.faq.aIDraftsInstallCode, c.faq.seeHowWeWork, '#feature'],
        [c.faq.canYouDeployAn, c.faq.yesWeInstallIn, c.feature.aIEngineering, href('ai-engineering')],
        [c.faq.canYouHandleThe, c.faq.yesWeAnswerQuestionnaires, c.offer.cybersecurityAndAISecurity, href('cybersecurity-ai-security')],
        [c.faq.doYourEngineersGo, c.faq.mostDeploymentWorkRuns, c.top.discussYourProject, href('contact')],
        [c.faq.canYouBuildCustom, c.faq.yesWorkflowsFieldsReports, c.faq.seeCustomiseAndConnect, '#offer-2'],
        [c.faq.whoOwnsTheCode, c.faq.youDoInstallKits, c.faq.seeWhatWeBuild, '#build'],
        [c.faq.howDoYouBill, c.faq.twoWaysDedicatedForward, c.top.discussYourProject, href('contact')],
        [c.faq.howDoWeStart, c.faq.usuallyWithOneCustomer, c.top.discussYourProject, href('contact')],
      ] as const).map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['problem', c.problem.whereStartupsGetStuck], ['offer', offer.eyebrow], ['build', c.build.whatWeBuild], ['fit', c.fit.everyCustomerIsDifferent], ['loop', c.loop.fromCustomersToRoadmap], ['feature', c.feature.howWeWork], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  return (
    <main className="pk-m" id="m">
      <Hero eyebrow={c.top.forwardDeploymentEngineering} title={`${c.top.yourProductLive} ${c.top.atEveryCustomer}`} lead={c.top.ourEngineersDeployYour} button={c.top.discussYourProject} />
      <Problem />
      <StartupOffer offer={offer} ask={c.top.discussYourProject} />
      <Build page="forward-deployment-engineering" id="build" eyebrow={c.build.whatWeBuild} title={c.build.theDeploymentWorkStartups} lead={c.build.fromTheirCloudAnd} />
      <Fit />
      <Loop />
      <How of={howWeWork} />
      <Rokkun />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
