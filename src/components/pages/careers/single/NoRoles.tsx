/* careers: what stands in place of the openings when no job is open. 03-careers.js shows it. Words live in src/content/pages/careers.ts. */
import { content } from '@/content/pages/careers';

const c = content.sections.roles;

export default function NoRoles() {
  return (
    <div className="cr-none" id="crNone" role="status" hidden>
      <h3>{c.noneTitle}</h3>
      <p>{c.noneText}</p>
      <a href="#apply" className="btn" data-apply="">
        <span className="btn-lb">{c.noneButton}</span>
        <i aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
        </i>
      </a>
    </div>
  );
}
