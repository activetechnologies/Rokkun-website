/* The questions of an industry page, then the way to the others. How they look and open: components/shared/Faq.tsx. */
import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { href } from '@/lib/href';
import Shared, { FitLink } from '@/components/shared/Faq';
import { linkHref, MoreLink } from './parts';

export default function Faq({ c }: { c: IndustryContent['faq'] }) {
  const s = shared.faq;
  return (
    <Shared
      eyebrow={s.eyebrow} title={s.heading} ask={{ label: s.ask, to: 'contact' }}
      fit={[{ name: s.fit, list: c.fit }, { name: s.notFit, list: [c.notFit, <FitLink key="l" text={s.noTask} label={s.noTaskLink} to="ai-strategy" />] }]}
      items={c.questions.map(({ link, ...f }) => (link ? { ...f, link: { label: link.label, to: linkHref(link) } } : f))}
      after={<div className="wrap"><div className="sw-f"><p>{s.others}</p><div><MoreLink to={href('industries')}>{s.othersLink}</MoreLink></div></div></div>}
    />
  );
}
