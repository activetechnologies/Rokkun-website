/* put-ai-to-work · mobile · section "sh". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Sh() {
  return (
    <div className="sh" id="sh">
      <div className="sh-bd" data-x="" />
      <div className="sh-p" role="dialog" aria-modal="true" aria-labelledby="sht" tabIndex={-1}>
        <span className="sh-g" aria-hidden="true" />
        <div className="sh-h">
          <p className="sh-t" id="sht" />
          <button type="button" className="sh-x" aria-label={c.sh.close} data-x="" />
        </div>
        <div className="sh-c" id="shc" />
      </div>
    </div>
  );
}
