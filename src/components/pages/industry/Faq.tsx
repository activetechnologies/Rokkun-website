/* The site FAQ (assets/ds): the questions stand in the page, RK.faq opens and closes them. */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { href } from '@/lib/href';
import FaqList from '@/components/shared/FaqList';
import { linkHref, MoreLink, Sep } from './parts';

export default function Faq({ c }: { c: IndustryContent['faq'] }) {
  const s = shared.faq;
  return (
    <section className="sec grey rk-faq" id="faq">
      <Sep />
      <div className="wrap fq-grid">
        <div className="fq-left">
          <p className="eb">{s.eyebrow}</p><h2 className="h2">{s.heading}</h2><p className="fq-intro st-lead">{s.intro}</p>
          <MoreLink to={href('contact')} className="lk fq-ask">{s.ask}</MoreLink>
        </div>
        <FaqList items={c.questions.map(({ link, ...f }) => (link ? { ...f, link: { label: link.label, to: linkHref(link) } } : f))} />
      </div>
      <div className="wrap">
        <div className="fq-card">
          <div><p className="fq-lbl">{s.fit}</p><ul className="fq-ul">{c.fit.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="fq-n"><p className="fq-lbl">{s.notFit}</p><ul className="fq-ul n"><li>{c.notFit}</li><li>{s.noTask}<a className="fq-il" href={href('ai-strategy')}>{s.noTaskLink}</a>)</li></ul></div>
        </div>
      </div>
      <div className="wrap"><div className="sw-f"><p>{s.others}</p><div><MoreLink to={href('industries')}>{s.othersLink}</MoreLink></div></div></div>
    </section>
  );
}
