/* careers · single · section "crDw": the job pop-up (a drawer on phones and tablets). Words live in src/content/pages/careers.ts; 03-careers.js fills it. */
import { content } from '@/content/pages/careers';

const c = content.sections;

export default function CrDw() {
  return (
    <div className="rk-pop cr-dw" id="crDw" aria-hidden="true">
      <div className="rk-pop-s cr-dw-s" />
      <div className="rk-pop-p cr-dw-p" role="dialog" aria-modal="true" aria-labelledby="crDwT">
        <div className="rk-pop-h cr-dw-h">
          <button type="button" className="cr-bk" id="crBk" hidden>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" /></svg>{c.crDw.backToTheRole}
          </button>
          <span className="cr-dw-n" id="crDwN" hidden />
          <button type="button" className="rk-pop-x cr-x" id="crX" aria-label={c.crDw.close} />
        </div>
        <div className="rk-pop-b cr-dw-b" id="crDwB" />
        <div className="rk-pop-f cr-dw-f" id="crDwF" />
      </div>
    </div>
  );
}
