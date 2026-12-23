/* how-we-work · mobile · section "faq": the site's question list. Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';
import { href } from '@/lib/href';
import { Head, More } from './Kit';

const c = content.sections;
const f = c.faq;

const questions = [
  [f.whatHappensAfterThe, f.aSpecialistListensTo, '#ways', c.move.seeTheWaysTo],
  [f.howSoonCanWork, f.aDiscoveryOrProject, '#ways', c.move.seeTheWaysTo],
  [f.howDoYouPrice, f.aFixedFeeFor, '#obp', f.seeHowOutcomeBased],
  [f.whatIfTheScope, f.newIdeasGoOn, '#rhythm', f.seeTheRhythm],
  [f.willThePeopleWho, f.notAlwaysScopingNeeds, '#people', f.seeWhoYouWork],
  [f.doYouWorkOn, f.mostWorkRunsFrom, '#rhythm', f.seeTheRhythm],
  [f.howDoYourEngineers, f.aIDraftsCodeTests, '#checks', f.seeEveryCheck],
  [f.whatIfTheAI, f.weDontStopAt, '#move', f.seeRokkunMOVE],
  [f.whoOwnsTheCode, f.youDoByContract, '#own', f.seeWhatYouOwn],
  [f.howDoYouKeep, f.rokkunIsISO27001, href('trust-and-security'), c.checks.trustAndSecurity],
  [f.whatSupportIsThere, f.supportIsOptionalAnd, '#own', f.seeTheHandover],
  [f.canWeTakeThe, f.yesHandoverIsPlanned, href('remote-teams'), c.ways.remoteTeams],
];

export default function Faq() {
  return (
    <section className="sec rk-faq ab-faq" id="faq">
      <div className="ab-w">
        <Head label={f.questionsLeadersAsk} title={f.beforeWeStartWorking} intro={f.straightAnswersToWhat} />
        <div className="fq-list" id="hmF">
          {questions.map(([q, a, to, link], i) => (
            <div key={q} className="fq-i" id={`faq-${i + 1}`}>
              <button type="button" className="fq-b" aria-expanded="false" aria-controls={`hmF${i}`}>
                <span className="fq-q">{q}</span><span className="fq-c" aria-hidden="true" />
              </button>
              <div className="fq-a" id={`hmF${i}`}><div><p>{a}</p><a className="lk" href={to}><span>{link}</span> <b aria-hidden="true">{'→'}</b></a></div></div>
            </div>
          ))}
        </div>
        <p className="hm-on"><More href="/contact">{f.stillHaveAQuestion2}</More></p>
      </div>
    </section>
  );
}
