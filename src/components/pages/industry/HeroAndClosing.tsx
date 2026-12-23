/* The first screen and the closing band of an industry page and of the overview page. */
import type { ReactNode } from 'react';
import { shared } from '@/content/industries/shared';
import { Button } from './parts';

export function Hero({ name, line1, line2, lead }: { name: string; line1: string; line2: string; lead: string }) {
  return (
    <section className="hero" id="top">
      <div className="wrap"><div>
        <p className="eb">{name}</p>
        <h1 className="rk-hl"><i className="hl">{line1}</i><i className="hl">{line2}</i></h1>
        <p className="lead">{lead}</p>
        <Button />
      </div></div>
    </section>
  );
}

/** `pattern` is the moving background: every page has its own. */
export function Closing({ heading, text, pattern }: { heading: string; text: string; pattern: ReactNode }) {
  return (
    <section className="cl" id="contact">
      {pattern}
      <div className="wrap">
        <div className="card nxc" data-rv="">
          <div><p className="eb">{shared.closing.eyebrow}</p><h2>{heading}</h2></div>
          <div><p className="nxc-t">{text}</p><Button /><p className="nxc-n">{shared.closing.note}</p></div>
        </div>
      </div>
    </section>
  );
}
