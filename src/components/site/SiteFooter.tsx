/* The one site footer (GeekyAnts style, approved). Words and links live in src/content/site/footer.ts. */
import FooterPattern from '@/components/graphics/FooterPattern';
import RokkunLogoMark from '@/components/graphics/RokkunLogoMark';
import { footer, type FooterLink } from '@/content/site/footer';
import { href } from '@/lib/href';

const linkHref = (l: FooterLink) => l.href ?? href(l.route, l.hash);

/** No email address is shown anywhere on the site (Akshay, 23 Dec 2026). `contactPage`: no WhatsApp link there. */
export default function SiteFooter({ contactPage = false }: { contactPage?: boolean }) {
  const s = footer.social;
  return (
    <footer className="fz ga">
      <div className="fz-guides" aria-hidden="true" />
      <div className="fz-pat" aria-hidden="true"><FooterPattern /></div>
      <div className="wrap">
        <div className="rf-top">
          <div className="rf-brand">
            <a className="ga-logo" href={href('home', 'hx')} aria-label="Rokkun home"><RokkunLogoMark /></a>
            <p className="ga-tag">{footer.tagline}</p>
          </div>
          <div className="rf-side">
            <div className="ga-social">
              <a href={s.linkedin.href} target="_blank" rel="noopener" aria-label={s.linkedin.label}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z" /></svg>
              </a>
              {!contactPage && <>
              <a href={s.whatsapp.href} target="_blank" rel="noopener" aria-label={s.whatsapp.label}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" d="M4.5 19.5l1.1-3.6A7.9 7.9 0 1 1 8.4 18.6z" /></svg>
              </a>
              </>}
            </div>
            <form className="ga-sub" data-rk-nosubmit="">
              <label className="vh" htmlFor="gaSub">{footer.subscribe.label}</label>
              <input id="gaSub" type="email" placeholder={footer.subscribe.placeholder} />
              <button type="submit" aria-label={footer.subscribe.button}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </form>
          </div>
        </div>
        <nav className="rf-map" aria-label="All pages">
          {footer.groups.map((g) => (
            <section key={g.heading} className={g.wide ? 'rf-g wide' : 'rf-g'}>
              <h2 className="rf-h">{g.heading}<button type="button" className="rf-b" aria-expanded="false" aria-label={`${g.heading} pages`} /></h2>
              <div className="rf-ls">
                {g.lists.map((list) => (
                  <div key={list.label} className="rf-l">
                    <h3>{list.label}</h3>
                    <ul>{list.links.map((l) => <li key={l.label}><a href={linkHref(l)}>{l.label}</a></li>)}</ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </nav>
        <div className="ga-bottom">
          <div className="ga-copy"><span>{footer.copyright}</span></div>
          <div>
            <span className="ga-k">{footer.legal.label}</span>
            <span className="ga-legal">{footer.legal.links.map((l) => <a key={l.label} href={href(l.route)}>{l.label}</a>)}</span>
          </div>
          <div><span className="ga-k">{footer.office.label}</span><span>{footer.office.value}</span></div>
        </div>
      </div>
    </footer>
  );
}
