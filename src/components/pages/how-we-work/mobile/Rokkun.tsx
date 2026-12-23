/* how-we-work · mobile · section "rokkun": each thing you can hold us to, beside the figure that stands behind it.
   Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';
import { Head } from './Kit';

const r = content.sections.rokkun;

const holds = [
  [r.s100, r.engineers40InAI, r.seniorEngineersLeadIt, r.notHandedDownFrom],
  [r.s9210, r.fromOurClients, r.measuredAgainstYourBaseline, r.everyUseCaseHas],
  [r.s19Yrs, r.ofEngineering, r.onePartnerForThe, r.whenSomethingGoesWrong],
  [r.s37Mo, r.averageEngagement, r.hereForTheLong, r.weStayLongEnough],
];

export default function Rokkun() {
  return (
    <section className="ab-band ab-paper soft" id="rokkun">
      <div className="ab-w">
        <Head label={r.whyRokkun} title={r.accountableForTheOutcome} intro={r.fourThingsYouCan} />
        <ul className="hm-wy" aria-label={r.whatYouCanHold}>
          {holds.map(([figure, label, name, text]) => (
            <li key={name} data-rv="">
              <p className="f"><b>{figure}</b><span>{label}</span></p>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
          <li className="w" data-rv=""><p className="f"><b>{r.iSO}</b><span>{r.s9001And27001}</span></p></li>
        </ul>
      </div>
    </section>
  );
}
