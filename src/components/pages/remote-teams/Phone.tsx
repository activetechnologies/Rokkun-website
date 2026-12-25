/* remote-teams: the layout for phones and upright tablets (980px and below). Section order is the page order. Words live in src/content/pages/remote-teams.ts. */
import { cities, content, offer, teams } from '@/content/pages/remote-teams';
import { Deck, Dock, Faq, Go, Head, Hero, Paragraph, Section, Swap, Why } from '@/components/phone/kit';
import { Cases } from '@/components/phone/more';
import { Build, How, Lanes, Situations, StartupOffer } from '@/components/phone/startup';
import LinkedText from '@/components/shared/LinkedText';
import { href } from '@/lib/href';
import { howWeWork } from './howWeWork';

const c = content.sections;

function Problem() {
  return (
    <Situations eyebrow={c.problem.whereStartupsGetStuck} title={c.problem.theRoadmapIsReady} lead={c.problem.foundersAndEngineeringLeads} start={c.problem.whereWeStart} end={c.problem.addSeniorEngineersWho} items={[
      [c.problem.everySeniorHireTakes, c.problem.sourcingInterviewsNoticePeriods, c.problem.extendYourTeam, '#offer-1'],
      [c.problem.outsourcingCameBackAs, c.problem.aSpecGoesOut, c.problem.aDedicatedProductTeam, '#offer-2'],
      [c.problem.aIToolsSameOld, c.problem.everyoneHasAnAI, c.problem.howWeWork, '#feature'],
      [c.problem.headcountFixedBeforeThe, c.problem.plansChangeAfterA, c.problem.buildOperateTransfer, '#offer-3'],
    ]} />
  );
}

/** Four goals, four sample teams: the first weeks on one line, and who joins. */
function Team() {
  const t = c.team;
  return (
    <Section id="team">
      <Head eyebrow={t.shapeYourTeam} title={t.aTeamShapedAround} lead={t.pickWhatIsOn} />
      <Deck look="scroll" className="ps-tm" label={t.whatIsOnYour} items={teams.map((x) => ({
        name: x.n, tab: x.n,
        body: (
          <>
            <h3 className="in">{x.q}</h3>
            <p className="pk-lb ps-dl in">{t.theFirstWeeks}</p>
            <ol className="ps-wk in">{x.m.map(([when, what]) => <li key={when}><b>{when}</b><span>{what}</span></li>)}</ol>
            <p className="pk-lb ps-dl in">{t.whoJoinsYourTeam}</p>
            <ul className="ps-ro">{x.r.map(([role, level, work]) => <li className="in" key={role}><b>{role}</b><em>{level}</em><span>{work}</span></li>)}</ul>
          </>
        ),
      }))}>
        <Lanes items={[[t.youLead, t.prioritiesSprintsCodeReviews], [t.weHandle, t.hiringPayrollLaptopsSecurity]]} />
      </Deck>
      <p className="pk-tx">{t.everyEngineerWorksWith}</p>
      <ul className="ps-wy ps-wh"><li><span>{t.rebuildingAWholePlatform}</span> <Go to={href('product-engineering')}>{c.offer.productAndSoftwareEngineering}</Go></li></ul>
    </Section>
  );
}

/** Both working days on one 24-hour clock: our day turns to meet the chosen city, and the hours together light up. */
function Hours() {
  const h = c.hours;
  const at = (hour: number, r: number) => { const a = (hour / 24) * 2 * Math.PI; return [120 + r * Math.sin(a), 120 - r * Math.cos(a)]; };
  const wedge = (from: number, to: number) => { const [a, b] = at(from, 104), [d, e] = at(to, 104); return `M120 120L${a.toFixed(1)} ${b.toFixed(1)}A104 104 0 0 1 ${d.toFixed(1)} ${e.toFixed(1)}Z`; };
  const turn = (hour: number[]) => Object.fromEntries(hour.map((x, i) => [`--r${i}`, `${x * 15}deg`]));
  return (
    <Section id="hours" tone="pale">
      <Head eyebrow={h.timeZones} title={h.yourHoursOverlapped} lead={h.ourEngineersInBengaluru} />
      <Deck look="scroll" className="ps-hr" label={h.cities}
        top={(
          <figure className="ps-ck">
            <svg viewBox="0 0 240 240" role="img" aria-label={h.illustrationYourWorkingDay}>
              {cities.map((x, i) => <path key={x.n} className="tg" data-on={i} d={wedge(Math.max(x.c[0], x.u[0]), Math.min(x.c[1], x.u[1]))} />)}
              {Array.from({ length: 24 }, (_, i) => { const [a, b] = at(i, 116), [d, e] = at(i, i % 6 ? 112 : 108); return <path key={i} className="tk" d={`M${a.toFixed(1)} ${b.toFixed(1)}L${d.toFixed(1)} ${e.toFixed(1)}`} />; })}
              <circle className="bg" cx="120" cy="120" r="96" /><circle className="bg" cx="120" cy="120" r="78" />
              <circle className="yo" cx="120" cy="120" r="96" pathLength="24" style={turn(cities.map((x) => x.c[0]))} />
              <circle className="ro" cx="120" cy="120" r="78" pathLength="24" style={turn(cities.map((x) => x.u[0]))} />
              <circle className="in0" cx="120" cy="120" r="66" />
            </svg>
            <p className="mid"><small>{h.together}</small><b><Swap of={cities.map((x) => x.t)} /></b></p>
            <span className="n">{h.midnight}</span><span className="e">{h.s6Am}</span><span className="s">{h.noon}</span><span className="w">{h.s6Pm}</span>
            <figcaption><span><i className="yo" />{h.yourTeam}</span><span><i className="ro" />{h.rokkunEngineers}</span></figcaption>
          </figure>
        )}
        items={cities.map((x) => ({
          name: x.n, tab: x.n,
          body: (
            <>
              <p className="pk-lb in">{h.rokkunEngineersIn} {x.b}</p>
              <ol className="ps-ev">{x.e.map(([when, what, text]) => <li className="in" key={when}><small>{when}</small><h3>{what}</h3><p>{text}</p></li>)}</ol>
            </>
          ),
        }))} />
      <p className="pk-tx">{h.hoursAreAgreedWith}</p>
      <ul className="ps-wy ps-wh"><li><span>{h.wantEngineersAtYour}</span> <Go to="#faq">{h.readAboutVisitsTo}</Go></li></ul>
    </Section>
  );
}

function Rokkun() {
  return (
    <Why c={c.rokkun} title={c.rokkun.engineersWhoWorkLike} end={[c.rokkun.checkedAgainst, c.rokkun.yourNextSprint]}
      reasons={[[c.rokkun.vettedThenChosenBy, c.rokkun.top5OfApplicants], [c.rokkun.aIFirstByHabit, c.rokkun.everyEngineerWorksWith], [c.rokkun.youLeadWeRun, c.rokkun.hiringPayrollLaptopsReplacements], [c.rokkun.readyNextWeekFlexible, c.rokkun.signedContractToFirst]]} />
  );
}

function Questions() {
  return (
    <Faq c={c.faq} title={c.faq.beforeYouAddEngineers}
      fit={[[c.faq.theRightFitWhen, [c.faq.yourRoadmapNeedsMore, c.faq.youWantEngineersInside, c.faq.youWantAIFirst]], [c.faq.notTheRightFit, [<>{c.faq.youWantAFixed} <a className="rk-il" href={href('product-engineering')}>{c.offer.productAndSoftwareEngineering}</a>)</>, <>{c.faq.youNeedEngineersAt} <a className="rk-il" href={href('forward-deployment-engineering')}>{c.offer.forwardDeploymentEngineering}</a>)</>]]]}
      items={([
        [c.faq.howIsARemote, c.faq.withOutsourcingYouHand, c.faq.seeTheThreeWays, '#offer'],
        [c.faq.whoManagesTheEngineers, c.faq.youDoLikeThe, c.feature.seeSampleTeams, '#team'],
        [c.faq.howFastCanEngineers, c.faq.signedContractToFirst, c.faq.seeHowWeWork, '#feature'],
        [c.faq.whereDoTheEngineers, c.faq.fromOurBengaluruOffice, c.faq.seeBuildOperateTransfer, '#offer-3'],
        [c.faq.canTheyWorkFrom, c.faq.yesForAVisit, c.top.discussYourProject, href('contact')],
        [c.faq.whatAboutTimeZones, c.faq.ourEngineersShiftTheir, c.feature.seeASampleDay, '#hours'],
        [c.faq.howDoYourEngineers, c.faq.everyEngineerWorksWith, c.faq.seeWhatOurTeams, '#build'],
        [c.faq.whatIfAnEngineer, c.faq.tellUsAndWe, c.faq.seeWhyFoundersChoose, '#rokkun'],
        [c.faq.whoOwnsTheCode, c.faq.youDoByContract, c.top.discussYourProject, href('contact')],
        [c.faq.howDoYouKeep, c.faq.rokkunIsISO27001, c.faq.cybersecurityAndAISecurity, href('cybersecurity-ai-security')],
        [c.faq.canWeScaleThe, c.faq.yesWithTwoWeeks, c.faq.seeExtendYourTeam, '#offer-1'],
        [c.faq.canWeHireThe, c.faq.yesBuildOperateTransfer, c.faq.seeBuildOperateTransfer, '#offer-3'],
        [c.faq.howDoYouBill, c.faq.monthlyForEachDedicated, c.top.discussYourProject, href('contact')],
        [c.faq.howIsThisDifferent, c.faq.aRemoteTeamBuilds, c.offer.forwardDeploymentEngineering, href('forward-deployment-engineering')],
      ] as const).map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['problem', c.problem.whereStartupsGetStuck], ['offer', offer.eyebrow], ['build', c.build.whatWeBuild], ['team', c.team.shapeYourTeam], ['hours', c.hours.timeZones], ['feature', c.problem.howWeWork], ['cases', c.cases.caseStudies], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  return (
    <main className="pk-m" id="m">
      <Hero eyebrow={c.top.remoteTeams} title={`${c.top.seniorEngineers} ${c.top.inYourStandup}`} lead={c.top.aIFirstEngineersWho} button={c.top.discussYourProject} />
      <Problem />
      <StartupOffer offer={offer} ask={c.top.discussYourProject} />
      <Build page="remote-teams" id="build" eyebrow={c.build.whatWeBuild} title={c.build.theWorkOurTeams} lead={c.build.fromAIFeaturesAnd} />
      <Team />
      <Hours />
      <How of={howWeWork} />
      <Cases page="remote-teams" id="cases" eyebrow={c.cases.caseStudies} title={c.cases.title} lead={<LinkedText text={c.cases.intro} />} />
      <Rokkun />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
