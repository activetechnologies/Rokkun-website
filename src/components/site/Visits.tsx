/** Counting visits and the visit note (docs/ANALYTICS.md): the cookie question waits in a <template>, and js/site/visits.js shows it only to visitors who must be asked. */
import { visits as t } from '@/content/site/visits';
import { asset } from '@/lib/assets';
import { href } from '@/lib/href';
import { IS_PRODUCTION } from '@/lib/env';

export default function Visits() {
  return (
    <>
      <template id="ck-t">
        <section className="ckq" aria-labelledby="ck-h" tabIndex={-1}>
          <div className="ck-w">
            <p className="ck-h" id="ck-h">{t.title}</p>
            <p>{t.text}</p>
            <a href={href('privacy', 'cookies')}>{t.policy}</a>
            <button type="button" className="ck-more" data-ck="choose" aria-expanded="false" aria-controls="ck-c">{t.choose}</button>
            <div className="ck-c" id="ck-c" hidden>
              <label><input type="checkbox" name="ok" />{t.choices.count}</label>
              <label><input type="checkbox" name="note" />{t.choices.note}</label>
            </div>
          </div>
          <div className="ck-b">
            <button type="button" data-ck="no">{t.no}</button>
            <button type="button" data-ck="yes" data-save={t.save}>{t.yes}</button>
          </div>
        </section>
      </template>
      <script src={asset('js/site/visits.js')} id="ck-js" data-id={IS_PRODUCTION ? t.measurementId : undefined} data-css={asset('ds/st-visits.css')} defer />
    </>
  );
}
