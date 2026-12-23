/* how-we-work · mobile · section "rhythm": four working weeks as a dial. Each ring is a meeting, each step around it a working day.
   Tap a ring, or use the arrows, to light its days. Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';
import { aboutPhone as t } from '@/content/site/about-phone';
import { Head, Onward, Round } from './Kit';

const r = content.sections.rhythm;

/* days: 0 to 19, Monday of week 1 to Friday of week 4 */
const meetings = [
  { name: r.demoAndWeeklyReport, often: r.everyWeek, text: r.workingSoftwareOnYour, who: r.yourSponsorOrProduct, take: r.theWeeklyReport, days: [3, 8, 13, 18] },
  { name: r.standup, often: r.everyDay, text: r.fifteenMinutesInYour, who: r.theTeamAndYour, take: r.blockersRaisedTheSame, days: Array.from({ length: 20 }, (_, i) => i) },
  { name: r.sprintPlanning, often: r.everyTwoWeeks, text: r.prioritiesAgreedForThe, who: r.yourProductOwnerOur, take: r.anAgreedSprintPlan, days: [0, 10] },
  { name: r.release, often: r.everyTwoWeeksOr, text: r.changesThatPassedEvery, who: r.ourEngineersWithYour, take: r.releaseNotesYourTeam, days: [9, 19] },
  { name: r.steeringCheckIn, often: r.everyMonth, text: r.scopeBudgetRisksAnd, who: r.yourSponsorOurEngagement, take: r.decisionsLogged, days: [17] },
];
const letters = [r.mon, r.tue, r.wed, r.thu, r.fri].map((d) => d.charAt(0));

/* the dial: 170 is the centre; a day is 17 degrees and a week 90, so a 5 degree gap closes each week */
const at = (deg: number, rad: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(170 + rad * Math.cos(a)).toFixed(1)} ${(170 + rad * Math.sin(a)).toFixed(1)}`;
};
const start = (day: number) => Math.floor(day / 5) * 90 + 2.5 + (day % 5) * 17;
const arc = (day: number, rad: number) => `M${at(start(day) + 1.5, rad)}A${rad} ${rad} 0 0 1 ${at(start(day) + 15.5, rad)}`;
const RADII = [132, 114, 96, 78, 60];

export default function Rhythm() {
  return (
    <section className="ab-band ab-paper soft" id="rhythm">
      <div className="ab-w">
        <Head label={r.theRhythm} title={r.youSeeWorkingSoftware} intro={r.aSteadyRhythmSet} />
        <div className="hm-dl" id="hmD" data-rv="">
          <p className="cp">{r.fourWorkingWeeks}<span>{r.sample}</span></p>
          <div className="dl">
            <svg viewBox="0 0 340 340" role="img" aria-label={r.illustrationFourWorkingWeeks2}>
              {Array.from({ length: 20 }, (_, d) => {
                const [x, y] = at(start(d) + 8.5, 155).split(' ');
                return <text key={d} data-d={d} x={x} y={Number(y) + 5} textAnchor="middle">{letters[d % 5]}</text>;
              })}
              {meetings.map((m, i) => (
                <g key={m.name} data-k={i} className={i === 0 ? 'on' : undefined}>
                  <circle cx="170" cy="170" r={RADII[i]} />
                  {Array.from({ length: 20 }, (_, d) => (
                    <path key={d} d={arc(d, RADII[i])} className={m.days.includes(d) ? 'h' : undefined} style={m.days.includes(d) ? { transitionDelay: `${d * 20}ms` } : undefined} />
                  ))}
                </g>
              ))}
            </svg>
            <p className="ct" aria-hidden="true">{meetings.map((m, i) => <span key={m.name} className={i === 0 ? 'on' : undefined}>{m.often}</span>)}</p>
          </div>
          <div className="nv">
            <Round id="hmD0" label={t.previous} back />
            <div className="nm" aria-hidden="true">{meetings.map((m, i) => <b key={m.name} className={i === 0 ? 'on' : undefined}>{m.name}</b>)}</div>
            <Round id="hmD1" label={t.next} />
          </div>
          <div className="tx" aria-live="polite">
            {meetings.map((m, i) => (
              <div key={m.name} className={i === 0 ? 'on' : undefined}>
                <h3 className="vh">{m.name}, {m.often}</h3>
                <p>{m.text}</p>
                <dl>
                  <div><dt>{r.whosInIt}</dt><dd>{m.who}</dd></div>
                  <div><dt>{r.youTakeAway}</dt><dd>{m.take}</dd></div>
                </dl>
              </div>
            ))}
          </div>
        </div>
        <div className="hm-qt" data-rv="">
          <p><b>{r.outcomeReview}</b><span>{r.everyQuarter}</span></p>
          <p>{r.theOutcomeCardReviewed}</p>
        </div>
        <p className="hm-nt" data-rv="">{r.cantMakeAMeeting}</p>
        <Onward lead={r.whoIsInEach} href="#people">{r.seeWhoIsIn}</Onward>
      </div>
    </section>
  );
}
