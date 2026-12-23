/* build-ai-first-software · desktop · section "hdr". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';
import SvgRokkuneea4281f from '@/components/graphics/SvgRokkuneea4281f';

const c = content.sections;

export default function Hdr() {
  return (
    <header id="hdr">{" "}
      <a href="/" className="logo" aria-label={c.hdr.rokkunHome}>
        <SvgRokkuneea4281f />
      </a>{" "}
      <nav className="nav" aria-label={c.hdr.main}>
        <a href="/" className="ul">{c.hdr.forEnterprises}
        </a>
        <a href="/#startups" className="ul">{c.hdr.forTechStartups}
        </a>
        <a href="/#insights" className="ul">{c.hdr.insights}
        </a>
        <a href="/about/our-story" className="ul">{c.hdr.about}
        </a>
        <a href="/contact" className="btn sm">
          <span className="btn-lb">{c.hdr.getInTouch}
          </span>
          <i aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </i>
        </a>
      </nav>{" "}
      <button className="mbtn" id="mbtn" aria-label={c.hdr.menu} aria-expanded="false" aria-controls="menu">
        <span />
        <span />
        <span />
      </button>{" "}
    </header>
  );
}
