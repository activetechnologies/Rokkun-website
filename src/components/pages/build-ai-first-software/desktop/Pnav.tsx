/* build-ai-first-software · desktop · section "Pnav". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Pnav() {
  return (
    <div className="pnav">
      <div className="wrap" style={{ "padding": "0 40px", "maxWidth": "1160px" }}>
        <nav aria-label={c.pnav.onThisPage} id="pnav" />
      </div>
      <span className="prog" id="prog" aria-hidden="true" />
    </div>
  );
}
