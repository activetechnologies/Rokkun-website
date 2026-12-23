/* how-we-work · mobile · section "rokkun": the shared Why Rokkun receipt with this page's four points.
   Words live in src/content/pages/how-we-work.ts; the track record in src/content/site/why-receipt.ts. */
import WhyReceipt from '@/components/shared/WhyReceipt';
import { content } from '@/content/pages/how-we-work';
import { aboutPhone as u } from '@/content/site/about-phone';
import { Head } from './Kit';

const r = content.sections.rokkun;

const points = [
  [r.seniorEngineersLeadIt, r.notHandedDownFrom],
  [r.measuredAgainstYourBaseline, r.everyUseCaseHas],
  [r.onePartnerForThe, r.whenSomethingGoesWrong],
  [r.hereForTheLong, r.weStayLongEnough],
] as const;

export default function Rokkun() {
  return (
    <section className="ab-band ab-paper soft" id="rokkun">
      <div className="ab-w">
        <Head label={r.whyRokkun} title={r.accountableForTheOutcome} intro={r.fourThingsYouCan} />
        <WhyReceipt points={points} total={[u.accountableFor, u.theOutcome]} />
      </div>
    </section>
  );
}
