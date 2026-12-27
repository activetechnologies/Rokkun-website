/**
 * The enquiry form in a drawer, for phones and upright tablets: Get in touch beside Chapters opens it (assets/ds/st-ask.js). It waits in a
 * <template>, so a computer never has the form twice. Without the script the button leads to the contact page.
 */
import AskForm, { askData, fromPage } from './AskForm';
import type { RouteDef } from '@/config/routes';
import { drawer as d, type Ask } from '@/content/site/ask';
import { company } from '@/content/site/company';
import { fold } from '@/content/site/fold';

export default function AskDrawer({ route, ask, from, phone }: { route: RouteDef; ask: Ask; /** The last line of the email, when it is not the page's title. */ from?: string; /** A MOVE page: its drawers have the look of ds/st-phone.css. */ phone: boolean }) {
  return (
    <template id="askD">
      <div className={`rk-pop ask-pop ${phone ? 'pk-pop' : 'sf-pop'}`} aria-hidden="true">
        <div className="rk-pop-s" />
        <div className="rk-pop-p" role="dialog" aria-modal="true" aria-labelledby="gdEnqT">
          <div className="rk-pop-h"><p className="sf-t" id="gdEnqT">{d.title}</p><button type="button" className="rk-pop-x" aria-label={fold.close} /></div>
          <div className="rk-pop-b">
            <div className="gd-enq" data-glide="" {...askData(ask.need, from ?? fromPage(route.title))}>
              <p className="ask-t">{d.text}</p>
              <AskForm {...ask} />
              <a className="ask-w" href={company.whatsapp} target="_blank" rel="noopener"><span>{d.whatsapp}</span></a>
            </div>
          </div>
        </div>
      </div>
    </template>
  );
}
