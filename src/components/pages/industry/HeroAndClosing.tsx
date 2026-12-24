/* The first screen and the closing band of an industry page and of the overview page. */
import { shared } from '@/content/industries/shared';
import { Button } from './parts';

export function Hero({ name, line1, line2, lead }: { name: string; line1: string; line2: string; lead: string }) {
  return (
    <section className="hero" id="top">
      <div className="st-drift" />
      <div className="wrap"><div>
        <p className="eb">{name}</p>
        <h1 className="rk-hl"><i className="hl">{line1}</i><i className="hl">{line2}</i></h1>
        <p className="lead st-lead">{lead}</p>
        <Button />
      </div></div>
    </section>
  );
}

/** The shared next step: a white card over the data mosaic (ds/st-mosaic.js). */
export function Closing({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="cl close" id="contact">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <div className="wrap">
        <div className="card nxc" data-rv="">
          <div><p className="eb">{shared.closing.eyebrow}</p><h2>{heading}</h2></div>
          <div><p className="nxc-t st-lead">{text}</p><Button /><p className="nxc-n">{shared.closing.note}</p></div>
        </div>
      </div>
    </section>
  );
}
