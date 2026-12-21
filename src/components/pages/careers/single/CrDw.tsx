/* careers · single · section "crDw". Words live in src/content/pages/careers.ts. */
import { content } from '@/content/pages/careers';

const c = content.sections;

export default function CrDw() {
  return (
    <div className="cr-dw" id="crDw" aria-hidden="true">{" "}
      <div className="cr-dw-s" />{" "}
      <div className="cr-dw-p" role="dialog" aria-modal="true" aria-labelledby="crDwT">{" "}
        <div className="cr-dw-h">
          <div>
            <span className="cr-tm" id="crDwEb" />
            <h3 id="crDwT" />
          </div>
          <button type="button" className="cr-x" id="crX" aria-label={c.crDw.close} />
        </div>{" "}
        <div className="cr-dw-b" id="crDwB" />{" "}
      </div>{" "}
    </div>
  );
}
