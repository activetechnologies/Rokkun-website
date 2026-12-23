/* build-ai-first-software · desktop · section "menu". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Menu() {
  return (
    <div className="menu" id="menu">
      <div id="menuList" />
      <a href="#contact" className="btn" style={{ "marginTop": "28px" }} data-close="">
        <span className="btn-lb">{c.hdr.getInTouch}
        </span>
        <i aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </i>
      </a>
      <p style={{ "margin": "20px 0 0", "fontSize": "14px", "color": "var(--ink)" }}>{c.menu.helloRokkunIo91}
      </p>
    </div>
  );
}
