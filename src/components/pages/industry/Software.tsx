/* The software itself: the shared What we build bento, drawn by assets/ds/st-bento.js; assets/js/pages/industries/bento.js brings its boxes and samples. */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { href } from '@/lib/href';
import { Head, MoreLink, Sep } from './parts';

export default function Software({ c }: { c: IndustryContent['software'] }) {
  const s = shared.software;
  return (
    <section className="sec grey" id="software">
      <Sep />
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={c.heading ?? s.heading} intro={c.intro} />
        <div id="rk-bento" data-pre="software" />
        <div className="sw-f"><p>{s.note}</p><div><MoreLink to={href('build-ai-first-software')}>{s.build}</MoreLink><MoreLink to={href('modernise-existing-systems')}>{s.modernise}</MoreLink></div></div>
      </div>
    </section>
  );
}
