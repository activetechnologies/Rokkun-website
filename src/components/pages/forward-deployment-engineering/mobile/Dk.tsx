/* forward-deployment-engineering · mobile · section "dk". Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';

const c = content.sections;

export default function Dk() {
  return (
    <div className="dk il" id="dk" aria-hidden="true">
      <button className="dk-c" type="button" id="dkc" aria-label={c.dk.openChapters} tabIndex={-1}>
        <span className="rg">
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <defs>
              <linearGradient id="dkg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F2C894" />
                <stop offset=".5" stopColor="#7FD0D8" />
                <stop offset="1" stopColor="#386AF8" />
              </linearGradient>
            </defs>
            <circle className="tr" cx="20" cy="20" r="18" />
            <circle className="pr" cx="20" cy="20" r="18" />
          </svg>
          <b id="dkn">{"1"}
          </b>
        </span>
        <span className="dk-t">
          <small>{c.dk.chapter}
          </small>
          <span id="dkl">{c.problem.whereStartupsGetStuck}
          </span>
        </span>
      </button>
      <a className="btn sm" href="/contact" tabIndex={-1}>
        <span className="btn-lb">{c.dk.getInTouch}
        </span>
        <i aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </i>
      </a>
    </div>
  );
}
