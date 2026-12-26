/* The section "Rokkun MOVE™" of the four MOVE pages on computers: the page's place in Rokkun MOVE™. On phones: `MoveCard` in src/components/phone/kit.tsx. */
import MoveSteps from './MoveSteps';
import { moveWords, stepsFor, type MovePlace } from '@/content/site/move-steps';
import { href } from '@/lib/href';

export default function MoveSection({ place }: { place: MovePlace }) {
  return (
    <section className="sec" id="move">
      <span className="sep" aria-hidden="true" />
      <div className="wrap">
        <div className="head st-head" data-short="">
          <div>
            <p className="eb" data-rv="">{moveWords.eyebrow}</p>
            <h2 className="h2" data-rv="">{place.title}</h2>
          </div>
          <p className="st-lead" data-rv="">{place.lead}</p>
        </div>
        <MoveSteps here={place.here} steps={stepsFor(place).map((s) => ({ ...s, href: s.to ?? href(s.route) }))} />
      </div>
    </section>
  );
}
