/** The card of the next step section on the For enterprises and For tech startups pages, on a computer: the page's words left, the enquiry form right. */
import type { ReactNode } from 'react';
import AskForm, { askData, fromPage } from './AskForm';
import { routeById } from '@/config/routes';
import { askOn } from '@/content/site/ask';

export default function NextStep({ page, eyebrow, title, lead, note, children }: {
  page: string; eyebrow: string; title: string; lead: string; note: string; /** A list under the words. */ children?: ReactNode;
}) {
  const route = routeById(page), ask = askOn(route);
  if (!ask) throw new Error(`No question for ${page} in src/content/site/ask.ts`);
  return (
    <div className="wrap card nxc gd-enq" data-rv="" {...askData(ask.need, fromPage(route.title), page)}>
      <div className="gd-enq-h">
        <p className="eb">{eyebrow}</p>
        <h2 id="gdEnqT">{title}</h2>
        <p className="st-lead">{lead}</p>
        <p className="nxc-n">{note}</p>
        {children}
      </div>
      <AskForm {...ask} />
    </div>
  );
}
