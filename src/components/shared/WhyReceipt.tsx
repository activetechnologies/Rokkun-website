/* Why Rokkun on phones and tablets for the About pages: the receipt and track record used on the For enterprises pages.
   A page passes its four points and the closing line; the track record is the same everywhere.
   Load ds/rk-receipt.css and ds/rk-receipt.js with it. */
import { whyReceipt as w } from '@/content/site/why-receipt';

type Props = {
  points: readonly (readonly [title: string, text: string])[];
  total: readonly [lead: string, answer: string];
};

export default function WhyReceipt({ points, total }: Props) {
  return (
    <div className="rcp" id="rcp">
      <div className="rcp-p">
        <p className="rcp-h">{w.title}</p>
        <ul className="rcp-i">
          {points.map(([title, text]) => (
            <li key={title}>
              <i className="abm-tk" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></i>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ul>
        <div className="trk">
          <p className="trk-h"><span>{w.record}</span><b>{w.recordTitle}</b></p>
          <div className="trk-g">
            {w.figures.map(([figure, unit, label]) => (
              <div key={label}><b><span data-od="">{figure}</span><em>{unit}</em></b><span>{label}</span></div>
            ))}
          </div>
          <p className="trk-iso"><b>{w.iso}</b><span>{w.isoText}</span></p>
        </div>
        <p className="rcp-t"><span>{total[0]}</span><b>{total[1]}</b></p>
      </div>
    </div>
  );
}
